#!/usr/bin/env python3
"""Compile offline training artifacts. Only reviewed, eligible records leave quarantine.

--clearance-ledger accepts a JSON object keyed by story ID. Each sign-off needs
clearance_evidence_ref, reviewed_by and reviewed_date, all nonempty strings.
The evidence is reviewed by a person. This tool never follows links or grants rights.
"""
import argparse
from collections import Counter, defaultdict
from dataclasses import dataclass
from datetime import date
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import tempfile
from urllib.parse import urlsplit

if __name__ == "__main__":
    sys.dont_write_bytecode = True

from audit_taxonomy import check_structure, inventory, read_json
from validate_content import ROOT, SLUG, canonical, removals, require

FOLDERS = {"cleared-only": "cleared", "dev-quarantined": "QUARANTINED_DEV_ONLY",
           "structure-only-audit": "structure_audit"}
ARTIFACTS = ("tuples", "sft_premortem", "sft_fix_architect", "dpo_antislop")
BANNER = "DO_NOT_TRAIN_ON_PROSE.txt"
QUARANTINE = "Quarantined development data. Do not use these records for training."
RIGHTS = {"licensed", "public-domain", "permission-granted"}
REVIEW_FIELDS = ("clearance_evidence_ref", "reviewed_by", "reviewed_date")
SPLITS = ("train", "val", "test")
KEYS = ("deployment_cluster", "organization_key", "source_scope_key")
NO_OVERLAP = "0 shared clusters, organization keys or source keys across splits."
EXPECTATION = re.compile(r"\b(expected|assumed|believed|thought|hoped|presumed|anticipated|supposed to)\b", re.I)
SENTENCE_BREAK = re.compile(r"(?<=[.!?])\s+")


def check_path(path, root):
    """Check both spellings. A link must not turn a worktree path into an allowed path."""
    absolute = Path(os.path.abspath(path))
    real = path.resolve()
    for candidate in (absolute, real):
        # --root may further restrict a fixture, never grant another checkout a
        # .git exception. Only this script's own repository is a trusted ancestor.
        for boundary in {ROOT, root}:
            if candidate.is_relative_to(boundary):
                allowed = boundary / ".autopilot"
                require(candidate != allowed and candidate.is_relative_to(allowed),
                        "in-tree output must be below .autopilot/")
        parents = [candidate, *candidate.parents]
        if candidate.is_relative_to(ROOT):
            parents = parents[:len(candidate.relative_to(ROOT).parts)]
        for parent in parents:
            require(parent.name.casefold() != ".git" and not os.path.lexists(parent / ".git"),
                    "output may not enter another repository or .git directory")
            if os.name == "nt":
                require(not parent.is_reserved() and not parent.name.endswith((" ", "."))
                        and ":" not in parent.name, "invalid Windows path component")
    require(absolute == real, "symlinks or junctions are not allowed in the output path")
    return real


def destination(root, output, mode, ledger):
    base = check_path(output, root)
    require(not any(p.casefold() in {s.casefold() for s in FOLDERS.values()} for p in base.parts),
            "output may not be nested inside a mode folder")
    target = check_path(base / FOLDERS[mode], root)
    require(not ledger or not ledger.resolve().is_relative_to(target), "ledger is inside the output")
    require(not base.exists() or base.is_dir(), "output must be a directory")
    if target.exists():
        # Never replace an unrelated user directory, even at an allowed destination.
        names = {"splits_manifest.json", "rights_audit.json", "TRAINING_READINESS.md", "tuples.jsonl"}
        if mode != "structure-only-audit":
            names.update(f"{k}.jsonl" for k in ARTIFACTS)
        if mode == "dev-quarantined":
            names.add(BANNER)
        require(target.is_dir(), "mode folder is not a directory")
        files = list(target.iterdir())
        require(not files or ({p.name for p in files} == names
                               and all(p.is_file() and not p.is_symlink() for p in files)),
                "refusing to replace a folder with unexpected files")
    return target


def write_export(target, files):
    """Stage a complete sibling before replacing a previous generation, with rollback."""
    target.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix=".training-", dir=target.parent) as tmp:
        stage = Path(tmp) / "new"
        stage.mkdir()
        for name, text in files.items():  # quarantine banner is inserted first
            (stage / name).write_text(text, encoding="utf-8", newline="\n")
        backup = Path(tmp) / "previous"
        if target.exists():
            target.rename(backup)
        try:
            stage.rename(target)
        except BaseException:
            if backup.exists():
                backup.rename(target)
            raise


def read_ledger(path):
    if not path:
        return {}

    def unique(pairs):
        obj = dict(pairs)
        require(len(obj) == len(pairs), "duplicate clearance ledger key")
        return obj

    data = json.loads(path.read_text(encoding="utf-8-sig"), object_pairs_hook=unique)
    require(isinstance(data, dict) and all(isinstance(v, dict) for v in data.values()),
            "expected a clearance ledger keyed by story ID")
    return data


def exclusion(fields, signoff):
    eligible, status = fields["training_eligible"], fields["usage_rights_status"]
    require(type(eligible) is bool and status in RIGHTS | {"unknown"}, "invalid rights metadata")
    require(not eligible or status != "unknown", f"{fields['id']} is eligible with unknown rights")
    if status not in RIGHTS:
        return "unknown rights"
    if not eligible:
        return "training eligibility not granted"
    if not all(isinstance(signoff.get(k), str) and signoff[k].strip() for k in REVIEW_FIELDS):
        return "missing or incomplete clearance ledger entry"
    return None


def parse_assumption(value):
    if not value:
        return None
    if isinstance(value, dict):
        expected, happened = value.get("expected"), value.get("happened")
        require(isinstance(expected, str) and isinstance(happened, str), "invalid assumption object")
        return dict(raw=None, expected=expected, reality=happened, parse_mode="structured")
    require(isinstance(value, str), "invalid assumption")
    # Slice at the first boundary, preserving punctuation and every subsequent space.
    match = SENTENCE_BREAK.search(value)
    result = dict(raw=value, expected=None, reality=None, parse_mode="unparsed-raw-only")
    if match and value[match.end():].strip():
        reality = value[match.end():]
        result.update(expected=value[:match.start()], reality=reality,
                      parse_mode="deterministic-lead-sentence" if SENTENCE_BREAK.search(reality)
                      else "deterministic-2-sentence")
    return result


PRESS = set("""
infoq.com thenewstack.io techcrunch.com venturebeat.com forbes.com fortune.com wired.com arstechnica.com
theregister.com zdnet.com cio.com businessinsider.com bloomberg.com reuters.com wsj.com nytimes.com
cnbc.com fastcompany.com hbr.org technologyreview.com lennysnewsletter.com pragmaticengineer.com
""".split())
UNSCOPED = PRESS | set("""
arxiv.org pmc.ncbi.nlm.nih.gov pubmed.ncbi.nlm.nih.gov doi.org dx.doi.org aclanthology.org openreview.net
medrxiv.org biorxiv.org ssrn.com acm.org dl.acm.org ieee.org ieeexplore.ieee.org nature.com springer.com
sciencedirect.com wiley.com jamanetwork.com nejm.org thelancet.com bmj.com plos.org zenml.io exa.ai
youtube.com youtu.be vimeo.com linkedin.com substack.com news.ycombinator.com lobste.rs kaggle.com
podcasts.apple.com open.spotify.com spotify.com engineering.fyi mlopstalks.com talksintel.ai statuspage.incident.io
""".split())
NON_ENTITY = set("""
x twitter arxiv zenml independent independentengineering independentresearch devcommunity linkedin infoq
thenewstack ciocom medrxiv biorxiv journaloftheamericanmedicalinformaticsassociation jamia npjdigitalmedicine
howiai lennyspodcast thecognitiverevolution rconsulting databrickscommunity sapcommunity medium substack
github huggingface reddit youtube hackernews techcrunch venturebeat forbes fortune wired arstechnica
theregister zdnet cio businessinsider bloomberg reuters wsj wallstreetjournal thewallstreetjournal nytimes
newyorktimes thenewyorktimes cnbc fastcompany hbr harvardbusinessreview technologyreview mittechnologyreview
lennysnewsletter pragmaticengineer thepragmaticengineer
""".split())
SUFFIXES = {"co.uk", "com.au", "co.jp", "org.uk", "com.br", "co.in"}


def norm(text):
    return re.sub("[^a-z0-9]+", "", text.lower())


def organization_key(fields):
    org = norm(fields["organization"])
    if org not in NON_ENTITY:
        org = re.sub(r"(?:inc|llc|ltd|corp|corporation|engineering|datateam|labs|research)+$", "", org)
        if org and org not in NON_ENTITY:
            return "org:" + org
    author = norm(fields["author"])
    return "author:" + author if author else "story:" + fields["id"]


def source_keys(fields):
    url = urlsplit(fields["url"])
    host = (url.hostname or "").lower().removeprefix("www.")
    parts = [s.lower() for s in url.path.split("/") if s]
    first = parts[0] if parts else ""
    author = norm(fields["author"])
    if host in {"twitter.com", "x.com", "mobile.twitter.com", "mobile.x.com"}:
        handle = first.lstrip("@") if first not in {"", "i", "status", "statuses"} else author
        key = f"x.com/@{handle}" if handle else None
    elif host == "github.com":
        key = "github.com/" + "/".join(parts[:2]) if parts else None
    elif host in {"reddit.com", "old.reddit.com", "medium.com"}:
        if host == "medium.com" and first.startswith("@"):
            key = host + "/" + first
        else:
            key = host.removeprefix("old.") + "/author:" + author if author else None
    elif host in {"dev.to", "huggingface.co"}:
        depth = 2 if host == "huggingface.co" and first == "blog" else 1
        key = host + "/" + "/".join(parts[:depth]) if parts else None
    elif host.endswith((".substack.com", ".github.io", ".medium.com", ".wpengine.com")):
        key = host
    elif host in UNSCOPED:
        key = None
    else:
        labels = host.split(".")
        depth = 3 if ".".join(labels[-2:]) in SUFFIXES else 2
        key = ".".join(labels[-depth:])
    return host, key


def license_category(host, fields):
    if host == "arxiv.org":
        return "arxiv-check-per-paper-license"
    if host in {"pmc.ncbi.nlm.nih.gov", "pubmed.ncbi.nlm.nih.gov"}:
        return "pmc-check-oa-ccby-subset"
    if host == "github.com" or host.endswith(".github.io"):
        return "github-check-repo-license"
    if host == "huggingface.co":
        return "huggingface-check-card-license"
    if host.endswith((".gov", ".mil")):
        return "us-federal-gov-mil-check-contractor"
    if host.endswith(".edu"):
        return "academic-edu-check-license"
    if host in PRESS and re.search(r"\b(tribunal|court ruling|judgment|lawsuit|court order)\b",
                                   " ".join(fields[k] for k in ("title", "summary", "evidence_note")), re.I):
        return "secondary-legal-press-not-pd"
    return None


@dataclass(frozen=True)
class SplitItem:
    keys: tuple[str | None, str, str | None]
    lead: str
    day: str | None


def components(pool):
    parent = {sid: sid for sid in pool}

    def find(sid):
        while parent[sid] != sid:
            parent[sid] = parent[parent[sid]]
            sid = parent[sid]
        return sid

    first = {}
    for sid, item in sorted(pool.items()):
        for i, key in enumerate(item.keys):
            if key is None:
                continue
            a, b = find(sid), find(first.setdefault((i, key), sid))
            parent[max(a, b)] = min(a, b)
    groups = defaultdict(list)
    for sid in sorted(pool):
        groups[find(sid)].append(sid)
    return groups


def stratify(pool, groups, fractions):
    """Choose the smallest change in normalized squared size and lead-cause error."""
    totals = Counter(pool[sid].lead for group in groups for sid in group)
    sizes = Counter()
    current = {s: Counter() for s in fractions}
    assigned = {}

    def delta(now, amount, target):
        return ((now + amount - target) ** 2 - (now - target) ** 2) / max(1, target)

    for group in sorted(groups, key=lambda ids: (-len(ids), ids[0])):
        counts = Counter(pool[sid].lead for sid in group)

        def cost(split):
            fraction = fractions[split]
            return (2 * delta(sizes[split], len(group), totals.total() * fraction)
                    + sum(delta(current[split][key], n, totals[key] * fraction) for key, n in counts.items()))

        winner = min(fractions, key=cost)  # insertion order breaks ties: train, val, test
        sizes[winner] += len(group)
        current[winner].update(counts)
        assigned.update(dict.fromkeys(group, winner))
    return assigned


def overlap_audit(pool, assigned):
    require(set(assigned) == set(pool), "incomplete split assignment")
    overlaps = {}
    for i, name in enumerate(KEYS):
        by_key = defaultdict(set)
        for sid, item in pool.items():
            require(assigned[sid] in SPLITS, "invalid split")
            if item.keys[i] is not None:
                by_key[item.keys[i]].add(assigned[sid])
        overlaps[name + "_overlap"] = sum(len(splits) > 1 for splits in by_key.values())
    require(not any(overlaps.values()), f"cross-split overlap {overlaps}")
    return dict(**overlaps, passed=True)


def split_pool(pool, strategy="stratified", fraction=0.15):
    groups = components(pool)
    cutoff = None
    assigned = {}
    remaining = list(groups.values())
    fractions = dict(train=0.70, val=0.15, test=0.15)
    if strategy == "temporal-holdout":
        require(0 < fraction < 1, "holdout fraction must be between zero and one")
        dated = [(max(pool[sid].day or "" for sid in group), cid) for cid, group in groups.items()]
        target = round(sum(item.day is not None for item in pool.values()) * fraction)
        for day, cid in sorted(dated, reverse=True):
            if not day or (len(assigned) >= target and day != cutoff):
                break
            assigned.update(dict.fromkeys(groups[cid], "test"))
            cutoff = day
        remaining = [group for cid, group in groups.items() if cid not in assigned]
        fractions = dict(train=70 / 85, val=15 / 85)
    assigned.update(stratify(pool, remaining, fractions))
    audit = overlap_audit(pool, assigned)
    sizes = Counter(assigned.values())
    by_cause = defaultdict(Counter)
    for sid, item in pool.items():
        by_cause[item.lead][assigned[sid]] += 1
    manifest = dict(strategy=strategy, cutoff_date=cutoff, component_count=len(groups),
                    component_sizes={cid: len(group) for cid, group in groups.items()},
                    sizes={s: sizes[s] for s in SPLITS}, leakage_audit=audit,
                    per_cause={cause: {s: c[s] for s in SPLITS} for cause, c in by_cause.items()})
    return assigned, manifest


def corpus_commit(root):
    if (root / ".git").exists():
        try:
            return subprocess.check_output(["git", "rev-parse", "HEAD"], cwd=root,
                                           stderr=subprocess.DEVNULL, text=True).strip()
        except (OSError, subprocess.CalledProcessError):
            pass
    return "unknown"


def causal_graph(record, ontology, redact):
    # Allowlist the shape even for offline inputs. Only validated IDs, categories
    # and numbers may survive structure-only export.
    causes, solutions = [], []
    for link in record["root_causes"]:
        require(link["id"] in ontology["causes"] and link["provenance"] in {"reported", "inferred"},
                "invalid cause link")
        causes.append(dict(id=link["id"], provenance=link["provenance"], note=None if redact else link.get("note")))
    for link in record["solution_patterns"]:
        require(link["fix_status"] in {"implemented", "suggested"}, "invalid fix status")
        solutions.append(dict(id=link["id"], level=ontology["levels"][link["id"]],
                              fix_status=link["fix_status"], note=None if redact else link.get("note")))
    require(causes and solutions, "missing cause or solution")
    require(record["severity"] in {"critical", "high", "medium"}
            and record["earliest_detection_phase"] in ontology["phases"], "invalid graph category")
    confidence = record.get("extraction_confidence")
    require(confidence is None or (type(confidence) in (float, int) and 0 <= confidence <= 1),
            "invalid extraction confidence")
    fields = {k: None if redact else record.get(k) for k in ("workflow", "failure_mode")}
    for k in ("eval_tests", "constraints", "custom_glue_built"):
        values = record.get(k, [])
        require(isinstance(values, list) and all(isinstance(v, str) for v in values), f"invalid {k}")
        fields[k] = [] if redact else values
    if redact:
        fields["counts"] = {k: len(record.get(k, [])) for k in ("eval_tests", "constraints", "custom_glue_built")}
    return dict(**fields, lead_root_cause=causes[0], other_root_causes=causes[1:], solution_patterns=solutions,
                earliest_detection_phase=record["earliest_detection_phase"], severity=record["severity"],
                extraction_confidence=confidence)


def make_tuple(fields, body, graph, groups, ontology, candidate, signoff, commit, mode, redact):
    sid = fields["id"]
    dev = mode == "dev-quarantined"
    status = "unextracted" if graph is None else "skipped" if graph.get("skip") is True else "extracted"
    if graph is not None:
        require(graph["story_id"] == sid, f"graph story ID mismatch for {sid}")
    extracted = status == "extracted"
    cluster = graph.get("deployment_cluster") if extracted else None
    require(cluster is None or SLUG.fullmatch(cluster), "invalid deployment cluster")
    host, scope = source_keys(fields)
    day = fields["date"] if fields["date"] != "unknown" else None
    if day:
        require(date.fromisoformat(day).isoformat() == day, "invalid date")
    tier = fields["evidence_tier"]
    require(tier in {"T1", "T2", "T3", "T4", "T5"}, "invalid evidence tier")
    causal = causal_graph(graph, ontology, redact) if extracted else None
    platform_stack = {g["id"]: [p for p in fields["platforms_used"] if p in g["platforms"]] for g in groups}
    assumption = parse_assumption(fields.get("assumption_vs_reality"))
    fixes = {s["fix_status"] for s in graph["solution_patterns"]} if extracted else set()
    architect = tier in ("T1", "T2") and "implemented" in fixes
    preference = bool(architect and assumption and assumption["reality"] and assumption["reality"].strip()
                      and EXPECTATION.search(assumption["expected"] or ""))
    signals = dict(
        has_reported_cause=extracted and any(c["provenance"] == "reported" for c in graph["root_causes"]),
        has_implemented_fix="implemented" in fixes, has_suggested_fix="suggested" in fixes,
        has_custom_glue=extracted and bool(graph.get("custom_glue_built")),
        has_assumption_vs_reality=bool(assumption),
        has_measured_outcomes_section=bool(re.search(r"^## Measured outcomes\s*$", body, re.I | re.M)),
        sft_premortem_eligible=extracted, sft_fix_architect_eligible=architect, dpo_antislop_eligible=preference)
    structure = dict(origin="original-editorial-structure", extraction_status=status,
                     skip_reason=graph.get("reason") if status == "skipped" and not redact else None,
                     taxonomy={k: fields[k] for k in ("industries", "problem_types", "software_types", "engagement_phases")},
                     platform_stack=platform_stack, causal_graph=causal, signals=signals)
    provenance = dict(deployment_cluster=cluster, source_domain=None if redact else host,
                      source_scope_key=None if redact else scope, canonical_url=None if redact else fields["url"],
                      date=day, date_raw=None if redact else fields["date"], evidence_tier=tier,
                      source_type=fields["source_type"], split="unassigned")
    if candidate:
        candidate = {**candidate, "rationale": None if redact else
                     "Domain or publication type flagged for manual verification of source-specific terms."}
    rights = dict(usage_rights_status=fields["usage_rights_status"], training_eligible=fields["training_eligible"],
                  license_candidate=candidate, prose_quarantined=dev,
                  clearance_evidence_ref=None if redact else signoff.get("clearance_evidence_ref"))
    prose = None if redact else dict(origin="third-party-source-prose", assumption_vs_reality=assumption,
                                     **{k: fields[k] for k in ("title", "summary", "key_takeaways", "evidence_note")})
    item = SplitItem((cluster, organization_key(fields), scope), causal["lead_root_cause"]["id"], day) if causal else None
    row = dict(schema_version="ReasoningTupleV1", record_id=sid, corpus_commit=commit, export_mode=mode,
               dev_only_do_not_train=dev, prose_quarantined=dev, quarantine_banner=QUARANTINE if dev else None,
               provenance=provenance, rights=rights, editorial_structure=structure, source_prose=prose)
    return row, item


def model_records(row):
    structure = row["editorial_structure"]
    signals, tags, graph = structure["signals"], structure["taxonomy"], structure["causal_graph"]
    if not graph:
        return
    meta = dict(record_id=row["record_id"], split=row["provenance"]["split"],
                evidence_tier=row["provenance"]["evidence_tier"], prose_quarantined=row["prose_quarantined"],
                dev_only_do_not_train=row["dev_only_do_not_train"])
    prompt = dict(workflow=graph["workflow"], platform_stack=structure["platform_stack"],
                  constraints=graph["constraints"])
    context = dict(**prompt, industries=tags["industries"], software_types=tags["software_types"])
    target = {k: graph[k] for k in ("failure_mode", "lead_root_cause", "other_root_causes",
                                    "earliest_detection_phase", "severity", "eval_tests")}
    provenance = {c["provenance"] for c in [graph["lead_root_cause"], *graph["other_root_causes"]]}
    mix = "mixed" if len(provenance) > 1 else next(iter(provenance)) + "-only"
    yield "sft_premortem", dict(**meta, task="fde_premortem_diagnosis", provenance_mix=mix,
                                input=dict(**context, engagement_phases=tags["engagement_phases"]), target=target)
    if not signals["sft_fix_architect_eligible"]:
        return
    implemented = [s for s in graph["solution_patterns"] if s["fix_status"] == "implemented"]
    fix_input = dict(**context, failure_mode=graph["failure_mode"], lead_root_cause_id=graph["lead_root_cause"]["id"],
                     other_root_cause_ids=[c["id"] for c in graph["other_root_causes"]])
    fix_target = dict(implemented_solutions=implemented, custom_glue_built=graph["custom_glue_built"],
                      eval_tests=graph["eval_tests"])
    yield "sft_fix_architect", dict(**meta, task="fde_fix_architect", input=fix_input, target=fix_target)
    if signals["dpo_antislop_eligible"] and row["source_prose"]:
        pair = row["source_prose"]["assumption_vs_reality"]
        yield "dpo_antislop", dict(**meta, task="fde_antislop", prompt=prompt,
                                   rejected=pair["expected"], chosen=pair["reality"],
                                   metadata=dict(implemented_solutions=implemented))


def readiness(mode, cleared, excluded, potential, counts, mixed, redact):
    lines = ["# Training readiness", "", f"Export mode is `{mode}`. {cleared} stories have reviewed clearance.",
             "Eligibility requires permission, an eligible flag and a complete human sign-off in the ledger.",
             "License candidates require human review. No candidate gains clearance automatically.", ""]
    if mode == "dev-quarantined":
        lines.extend([QUARANTINE, ""])
    if redact:
        lines.extend(["Free text was removed. No preference pairs contain redacted text.", ""])
    lines.extend(["## Reasons for exclusion from cleared output", ""])
    lines.extend([f"- {count} with {reason}" for reason, count in sorted(excluded.items())] or ["None."])
    lines.extend(["", "## Record counts", "", "| Artifact | If all cleared | Written |", "|---|---:|---:|"])
    for name in ARTIFACTS:
        lines.append(f"| `{name}.jsonl` | {potential[name]} | {counts.get(name, 0)} |")
    lines += ["", f"{mixed} T1/T2 stories have both implemented and suggested fixes. A suggestion is untested, "
              "so this contrast creates no preference pairs.",
              "Only explicit expectations paired with their recorded outcomes qualify. "
              "A person should read a sample of `dpo_antislop.jsonl` before training.",
              "", "## Split audit", "", NO_OVERLAP,
              "This checks the recorded keys only. Reports with different keys can still describe the same deployment.",
              "The manifest covers all analyzed stories, including records withheld from this export.", ""]
    return "\n".join(lines)


def compile_corpus(args):
    root = args.root.resolve(strict=True)
    mode = args.mode
    target = destination(root, args.out or root / ".autopilot" / "training_exports", mode, args.clearance_ledger)
    ledger = read_ledger(args.clearance_ledger)
    tax, groups, stories = inventory(root)
    errors, _ = check_structure(tax, groups, stories)
    require(not errors, f"taxonomy error {errors[:1]}")
    defs = read_json(root / "content/graph_ontology.json")
    ontology = dict(causes={c["id"] for c in defs["root_causes"]},
                    levels={f["id"]: f["level"] for f in defs["solution_patterns"]},
                    phases=set(defs["detection_phases"]))
    require(all(SLUG.fullmatch(slug) for slug in [*ontology["causes"], *ontology["levels"], *ontology["phases"]])
            and set(ontology["levels"].values()) <= {"deterministic", "architecture", "bounded-ai", "process"},
            "invalid ontology")
    blocked = removals(root) if (root / "content/removed_ids.json").exists() else set()
    commit = corpus_commit(root)
    structure_only = mode == "structure-only-audit"
    redact = args.redact_prose or structure_only
    candidates, excluded, potential = [], Counter(), Counter()
    pool, rows = {}, []
    mixed = 0
    for sid in sorted(stories):
        fields, body = stories[sid]
        require(not blocked.intersection({"id:" + sid, canonical(fields["url"])}), "blocked record")
        signoff = ledger.get(sid, {})
        reason = exclusion(fields, signoff)
        if reason:
            excluded[reason] += 1
        host, _ = source_keys(fields)
        category = license_category(host, fields)
        candidate = None
        if category:
            candidate = dict(category=category, auto_approved=False, human_review_required=True)
            candidates.append(dict(record_id=sid, source_domain=host, **candidate))
        graph_path = root / "content/graph" / (sid + ".json")
        require(not graph_path.is_symlink(), "linked graph file")
        graph = read_json(graph_path) if graph_path.exists() else None
        admitted = mode != "cleared-only" or reason is None
        # Withheld prose is never materialized in any output row.
        row, item = make_tuple(fields, body, graph, groups, ontology, candidate, signoff,
                               commit, mode, redact or not admitted)
        if item:
            pool[sid] = item
        signals = row["editorial_structure"]["signals"]
        potential["tuples"] += 1
        for name in ARTIFACTS[1:]:
            potential[name] += int(signals[name + "_eligible"])
        mixed += int(signals["sft_fix_architect_eligible"] and signals["has_suggested_fix"])
        if admitted:
            rows.append(row)

    assigned, manifest = split_pool(pool, args.split_strategy, args.temporal_holdout_frac)
    cleared = len(stories) - excluded.total()
    outputs = {"tuples": rows}
    if not structure_only:
        outputs.update({name: [] for name in ARTIFACTS[1:]})
    for row in rows:
        row["provenance"]["split"] = assigned.get(row["record_id"], "unassigned")
        if not structure_only:
            for name, record in model_records(row):
                outputs[name].append(record)
    counts = {name: len(records) for name, records in outputs.items()}
    rights = dict(total=len(stories), cleared=cleared, excluded=excluded, candidates=candidates,
                  by_category=Counter(c["category"] for c in candidates), unclassified=len(stories) - len(candidates))
    files = {BANNER: QUARANTINE + "\n"} if mode == "dev-quarantined" else {}
    for name, records in outputs.items():
        files[name + ".jsonl"] = "".join(json.dumps(r, ensure_ascii=False, sort_keys=True, allow_nan=False)
                                         + "\n" for r in records)
    for name, report in (("splits_manifest", manifest), ("rights_audit", rights)):
        files[name + ".json"] = json.dumps(report, ensure_ascii=False, indent=2, sort_keys=True) + "\n"
    files["TRAINING_READINESS.md"] = readiness(mode, cleared, excluded, potential, counts, mixed, redact)
    write_export(target, files)
    return dict(folder=target.name, cleared=cleared, counts=counts, splits=manifest["sizes"],
                components=manifest["component_count"], largest=max(manifest["component_sizes"].values(), default=0),
                cutoff=manifest["cutoff_date"], overlap=manifest["leakage_audit"])


class Arguments(argparse.ArgumentParser):
    def error(self, message):
        raise ValueError(message)


def main(argv=None):
    parser = Arguments(description=__doc__, allow_abbrev=False)
    parser.add_argument("--mode", choices=FOLDERS, default="cleared-only")
    parser.add_argument("--out", type=Path, help="default: <root>/.autopilot/training_exports")
    parser.add_argument("--split-strategy", choices=("stratified", "temporal-holdout"), default="stratified")
    parser.add_argument("--temporal-holdout-frac", type=float, default=0.15)
    parser.add_argument("--clearance-ledger", type=Path)
    parser.add_argument("--redact-prose", action="store_true", help="strip free text and omit preference pairs")
    parser.add_argument("--root", type=Path, default=ROOT)
    try:
        args = parser.parse_args(argv)
        require(0 < args.temporal_holdout_frac < 1, "invalid holdout fraction")
        print(json.dumps(compile_corpus(args), sort_keys=True))
        return 0
    except (ValueError, OSError, TypeError, AttributeError, KeyError, RuntimeError) as exc:
        print("REFUSED:", " ".join(str(exc).splitlines()), file=sys.stderr)
        return 2


if __name__ == "__main__":
    sys.exit(main())
