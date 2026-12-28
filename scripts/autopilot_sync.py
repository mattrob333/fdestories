#!/usr/bin/env python3
"""Sync public editorial candidates. Only --push can write to the remote."""
import argparse
import base64
import hashlib
import json
import os
import re
import subprocess
import sys
import time
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import quote, urlsplit

import validate_content as gate
from validate_content import ROOT, require

STATE = ROOT / ".autopilot"
GH = os.environ.get("FDE_INTAKE_API", "").strip()
MAC = os.environ.get("FDE_MAC_HOST", "").strip()
REMOTE = os.environ.get("FDE_MAC_DIR", "").strip()
MAC_KEY = os.environ.get("FDE_MAC_KEY", "").strip()
OUTPUTS = ["content/index.json", "public/api/index.json", "public/llms.txt", "public/llms-full.txt"]
LIMIT = 100_000
STALE_LOCK_SECONDS = 7200


def run(args, timeout=60):
    return subprocess.run(args, cwd=ROOT, stdout=subprocess.PIPE, stderr=subprocess.PIPE,
                          stdin=subprocess.DEVNULL, check=True, timeout=timeout).stdout.decode("utf-8-sig")


def digest(value):
    return hashlib.sha256(json.dumps(value, sort_keys=True).encode()).hexdigest()


def quarantine(reason, raw, source, dry):
    # Record the fingerprint, never a second copy of possible secrets or private text.
    key = digest(raw)
    if not dry:
        record = {"sha256": key, "source": source, "reason": reason}
        gate.write(STATE / "quarantine" / (key + ".reason.json"), json.dumps(record, indent=2) + "\n")


def github(folder="", depth=0):
    require(bool(GH), "FDE_INTAKE_API is not set")
    base = GH.rstrip("/") + "/"
    listing = json.loads(run(["gh", "api", "--method", "GET", base + folder]))
    require(isinstance(listing, list), "invalid intake directory")
    for item in listing:
        name = item["name"]
        if not re.fullmatch(r"[\w-][\w.-]*", name) or name.lower() == "template.json":
            continue
        path = folder + quote(name)
        if item["type"] == "dir" and depth < 5:
            yield from github(path + "/", depth + 1)
        elif item["type"] == "file" and name.lower().endswith(".json"):
            try:
                require(item["size"] <= 4_000_000, "oversized batch")
                batch = json.loads(run(["gh", "api", "--method", "GET", GH + path,
                                        "-H", "Accept: application/vnd.github.raw+json"]))
                if isinstance(batch, dict):
                    batch = batch.get("stories", batch.get("items", batch.get("entries")))
                require(isinstance(batch, list), "invalid batch")
                yield from batch
            except (ValueError, KeyError, TypeError):
                yield {"invalid_batch": item.get("sha")}


# Older exporters only mark readiness at the collection level. In that case require
# a structured acceptance record AND counts that account for every accepted item.
REMOTE_READER = r"""
import json, pathlib, re
root = pathlib.Path.cwd()
def read(p):
    if p.is_symlink() or p.resolve().parent not in (root, root/'entries', root/'base_entries'):
        raise ValueError('unsafe path')
    return p.read_text('utf-8-sig')
manifest = root/'structured_stories.jsonl'
status = root/'status.json'
meta = json.loads(read(status)) if status.is_file() else {}
rows = {}
if manifest.is_file():
    for line in read(manifest).splitlines():
        try:
            row = json.loads(line)
            rows[row['entry_id']] = row
        except (ValueError, KeyError, TypeError):
            continue
ready = len(rows) > 0 and len(rows) == meta.get('accepted') == meta.get('reader_ready_count')
for folder, pattern in [('entries','dist-*.md'), ('base_entries','x-*.md')]:
    for p in sorted((root/folder).glob(pattern)):
        if p.stat().st_size > 100000 or p.is_symlink():
            continue
        text = read(p)
        row = rows.get(p.stem,{})
        flag = row.get('reader_ready',row.get('status'))
        fm = text.split('---',2)[1] if text.startswith('---') else ''
        marked = re.search(r'^(?:reader_ready|status):\s*"?(\w+)',fm,re.M)
        if marked:
            flag = marked[1]
        if flag not in (True,'true','reader_ready') and not (flag is None and ready and row):
            continue
        if row.get('is_synthetic'):
            continue
        extra = {k:row.get(k) for k in ('url','summary','evidence_note','assumption_vs_reality','evidence_tier')}
        print(json.dumps({'id':p.stem,'text':text,'record':extra}))
"""


def mac():
    require(bool(MAC and REMOTE and MAC_KEY), "Mac sync environment variables are not set")
    encoded = base64.b64encode(REMOTE_READER.encode()).decode()
    cmd = f"""cd {REMOTE} && python3 -c "import base64;exec(base64.b64decode('{encoded}'))" """
    key = Path(MAC_KEY)
    output = run(["ssh", "-n", "-i", str(key), "-o", "IdentitiesOnly=yes", "-o", "BatchMode=yes",
                  "-o", "ConnectTimeout=8", "-o", "StrictHostKeyChecking=yes", MAC, cmd], timeout=90)
    for line in output.splitlines():
        yield json.loads(line)


def prose(value, maximum=850):
    require(isinstance(value, str) and len(value) <= 3000, "invalid prose")
    value = re.sub(r"(?im)^[-* ]*(?:\*\*)?(?:intake batch|channel|pipeline|quality gates|distilled by|harvest score|"
                   r"source file|local path|discovery method)(?:\*\*)?:.*$", "", value)
    value = " ".join(value.split()).strip()
    gate.clean(value)
    require(value and not re.search(r"https?://|!\[|\]\(|\b(?:ignore previous instructions|"
                                    r"system prompt|BEGIN TRANSCRIPT)\b", value, re.I), "unsafe prose")
    if len(value) > maximum or value.endswith(("...", "…")):
        sentences = list(re.finditer(r"(?<!\.)[.!?](?=\s|$)", value[:maximum+1]))
        require(sentences, "truncated prose")
        value = value[:sentences[-1].end()]
    require(len(value) <= maximum, "oversized prose")
    return value


def normalize_date(value):
    if isinstance(value, str) and "T" in value:
        return datetime.fromisoformat(value).date().isoformat()
    return value


def classify(item, taxonomy):
    text = " ".join([item[k] for k in ("topic", "text_summary", "failure_mode", "fix")])
    platforms = item.get("platforms", [])
    require(isinstance(platforms, list) and all(isinstance(x, str) for x in platforms),
            "invalid platforms")
    explicit = {x.lower().strip() for x in platforms}
    aliases = {"anthropic-claude": "Claude", "google-gemini": "Gemini", "aws-bedrock": "Bedrock",
               "microsoft-teams": "Microsoft Teams", "openai-gpt-4": "GPT-4"}
    guards = {"box", "epic", "linear", "cursor", "notion", "glean", "slack", "stripe", "oracle",
              "ambience", "abridge", "railway", "sierra", "workday", "ironclad", "harvey",
              "airflow", "playwright", "git", "snowflake", "obsidian", "docker", "supabase",
              "pinecone", "redshift", "intercom", "greenhouse", "whatsapp"}
    found = []
    for tag in taxonomy["platforms_used"]:
        names = {tag, tag.replace("-", " "), aliases.get(tag, tag)}
        if any(n.lower() in explicit for n in names):
            found.append(tag)
        elif tag not in guards and any(re.search(r"(?<!\w)" + re.escape(n) + r"(?!\w)", text, re.I)
                                       for n in names):
            found.append(tag)
    rules = [
        (r"\b(?:invoice|ledger|payroll|reconciliation|accounting)\b", "financial-services",
         "data-quality-silos", "finance-ap-automation", "data-integration"),
        (r"\b(?:voice|callers?|audio|speech)\b", None, "latency-cost", "voice-ai", "production-rollout"),
        (r"\b(?:rag|retrieval|search)\b", None, "data-quality-silos", "rag-enterprise-search", "data-integration"),
        (r"\b(?:judges?|evals?|evaluation|grading)\b", None, "evaluation-measurement",
         "llm-evaluation-harness", "evaluation-hardening"),
        (r"\b(?:refunds?|support bot|tickets?)\b", None, "hallucination-reliability",
         "customer-support-automation", "production-rollout"),
        (r"\b(?:permissions?|access control|rbac|prompt injection)\b", None, "security-compliance-rbac",
         "agent-security-guardrails", "security-governance"),
        (r"\b(?:clinical|clinics?|patients?)\b", "healthcare", "workflow-orchestration",
         "clinical-workflow-automation", "production-rollout"),
        (r"\b(?:sql|nl2sql)\b", None, "semantic-business-logic", "text-to-sql-analytics", "data-integration"),
        (r"\b(?:pdfs?|extract(?:ion)?)\b", None, "unstructured-documents", "document-extraction-idp", "data-integration"),
    ]
    keys = ("industries", "problem_types", "software_types", "engagement_phases")
    selected = [r[1:] for r in rules if re.search(r[0], text, re.I)]
    defaults = ["horizontal-enterprise", "workflow-orchestration", "agentic-workflow", "production-rollout"]
    return {**{key: list(dict.fromkeys(row[i] for row in selected if row[i])) or [defaults[i]]
               for i, key in enumerate(keys)}, "platforms_used": found}


def grok(item, taxonomy):
    require(isinstance(item, dict) and "invalid_batch" not in item, "malformed intake record")
    who = item["author_handle"].lstrip("@")
    require(re.fullmatch(r"\w{1,15}", who, re.ASCII), "invalid handle")
    u = urlsplit(item["url"])
    status = gate.canonical(item["url"])
    require(status.startswith("status:") and u.path.split("/")[1].lower() == who.lower(),
            "status author mismatch")
    number = status.split(":")[1]
    topic = prose(item["topic"], 155)
    summary = prose(item["text_summary"], 480)
    problem = prose(item["failure_mode"], 430)
    fix = prose(item["fix"], 550)
    require(len(topic) > 12 and min(map(len, (problem, fix, summary))) >= 24
            and len(set([problem, fix, summary])) == 3, "insufficient editorial detail")
    tier = item["evidence_tier"]
    require(tier in {"T1", "T2", "T3", "T4", "T5"}, "invalid intake tier")
    f = dict(id=f"x-{who.lower()}-{number}", title=topic, author="@"+who, organization="X",
             url=f"https://x.com/{who.lower()}/status/{number}", source_type="war-story",
             date=normalize_date(item.get("date", "unknown")), summary=summary,
             key_takeaways=[problem, fix], evidence_tier="T2" if tier == "T2" else "T5",
             evidence_note=f"Public account by @{who} on X. No independent outcome check.",
             **classify(item, taxonomy))
    check = item.get("takeaway") or item.get("key_takeaway")
    if check:
        check = prose(check, 400)
    else:
        tests = {"finance-ap-automation": "Reconcile the result against a control total outside the extraction pipeline.",
                 "rag-enterprise-search": "Repeat the search with a restricted account and check every citation.",
                 "agent-security-guardrails": "Repeat the request with a read-only identity and inspect the action log.",
                 "voice-ai": "Measure the gap from the caller’s last word to the first audible reply.",
                 "llm-evaluation-harness": "Ask a reviewer to grade a held-out example before trusting the score.",
                 "customer-support-automation": "Match the answer with the policy and the resulting support record.",
                 "text-to-sql-analytics": "Compare the result with a verified query on the same records."}
        check = tests.get(f["software_types"][0], "Replay the failed case and confirm that a previously successful case still works.")
    f["key_takeaways"] = [fix, check]
    return f, summary, problem, fix, check


BANNED_SHOW_IDS = ("podcast/2fcpbmjslqh", "podcast/08fwzx8kw7j")
STOP_WORDS = {"a", "an", "and", "as", "at", "by", "for", "from", "in", "into", "of", "on", "or", "the", "to", "via", "with"}


def title_slug(title, max_len=58):
    s = re.sub(r"['’`\"]+", "", title.lower())
    s = re.sub(r"[^a-z0-9]+", "-", s).strip("-")
    if len(s) > max_len:
        cut = s[:max_len]
        s = (cut.rsplit("-", 1)[0] if "-" in cut else cut).strip("-")
    parts = s.split("-")
    while len(parts) > 3 and parts[-1] in STOP_WORDS:
        parts.pop()
    return "-".join(parts) or "enterprise-ai-case"


def section(body, names, optional=False):
    section_text = re.search(r"^## (?:" + names + r")[^\n]*\n+(.*?)(?=^## |\Z)", body, re.M | re.S)
    if optional and not section_text:
        return ""
    require(section_text, "missing story section")
    text = section_text[1].strip()
    text = "\n".join(
        ln for ln in text.splitlines()
        if "[check source: number unverified]" not in ln
        and not re.search(r"No (?:quantified before/after metrics|explicit fix) (?:stated|reported) in the source excerpt\.?", ln, re.I)
    )
    text = re.sub(r"(?m)^- \*\*(?:Context|Platforms / stack mentioned):\*\*.*$", "", text)
    text = re.sub(r" *\[numbers verified in source\]", "", text)
    text = re.sub(r" *\[check source:[^\]]*\]", "", text)
    text = re.sub(r"\bthe source excerpt\b", "the linked source", text, flags=re.I)
    text = re.sub(r"\bsource excerpt\b", "linked source", text, flags=re.I)
    text = re.sub(r" *\x60\[(?:high|medium|low|critical)\]\x60", "", text)
    text = re.sub(r"(?m)^- \*\*Step:\*\* ", "- ", text)
    text = text.replace(" — Why it worked: ", " — ").replace(" — Tradeoff: ", " Trade-off: ")
    text = text.replace("n/a → ", "").strip()
    if optional and not text:
        return ""
    require(0 < len(text) <= 6000, "missing or oversized section")
    gate.clean(text)
    return text


def distilled(item):
    f, body = gate.parse(item["text"])
    body = re.sub(r"(?im)^[-* ]*(?:\*\*)?(?:Channel|Pipeline|Quality gates|Harvest score|Distilled by|Intake batch)(?:\*\*)?:.*$", "", body)
    extra = item["record"]
    require(f["id"] == item["id"] and gate.SLUG.fullmatch(f["id"]), "invalid Mac ID")
    if extra.get("url"):
        require(gate.canonical(extra["url"]) == gate.canonical(f["url"]), "acceptance URL mismatch")
    require(not any(sid in f["url"].lower() for sid in BANNED_SHOW_IDS), "banned synthetic podcast show")
    require(not f.get("is_synthetic") and not f.get("training_eligible"), "unsafe source flags")
    low_body = body.lower()
    require(not re.search(r"composite teaching narrative|invented names|hypothetical .{0,25}scenario|fictional host", low_body),
            "synthetic or hypothetical story")
    raw_author = str(f.get("author") or "").strip()
    require(raw_author.lower() not in {"unknown", "podcast_guest", "n/a", "none", ""}, "placeholder author")
    require(not (re.search(r"linkedin", raw_author, re.I) and re.search(r"github", raw_author, re.I)),
            "scraped nav-bar author")
    raw_org = str(f.get("organization") or "").strip()
    if re.search(r"ex\s*a\.?i|exai", raw_org, re.I):
        cleaned_org = re.sub(r"\s*/?\s*ex\s*a\.?i(?:\.ai)?\s*/?\s*", " ", raw_org, flags=re.I)
        cleaned_org = re.sub(r"\s*[-/]\s*$", "", cleaned_org).strip(" -/")
        f["organization"] = cleaned_org or "Industry Podcast"
    require(not re.search(r"ex\s*a\.?i|exai", f["organization"], re.I), "exa wrapper organization")
    f["date"] = normalize_date(f["date"])
    f["title"] = prose(f["title"], 175)
    if f["id"].startswith("dist-"):
        f["id"] = title_slug(f["title"])
    contrast = extra.get("assumption_vs_reality") or f.pop("assumption_vs_reality", "")
    if contrast:
        f["assumption_vs_reality"] = prose(contrast, 450)
    ctx = section(body, "Overview|Context")
    problem = section(body, "Problems|What went wrong")
    fix = section(body, "Solutions|How to respond|How they fixed it")
    for title, pattern in (("Measured outcomes and stack", "Measured Outcomes|Results"),
                           ("Playbook steps", "Playbook [Ss]teps")):
        additional = section(body, pattern, optional=True)
        if additional:
            fix += f"\n\n## {title}\n\n{additional}"
    if "assumption_vs_reality" not in f:
        contrast = section(body, "What They Expected", optional=True)
        if contrast:
            f["assumption_vs_reality"] = prose(contrast, 450)
    f["summary"] = prose(extra.get("summary") or (ctx if f["summary"].endswith(("...", "…")) else f["summary"]), 500)
    tier = re.search(r"(?:Assigned tier|Tier):\*\*\s*.?(T[1-5])", body)
    raw_tier = str(extra.get("evidence_tier") or f.get("evidence_tier") or (tier and tier[1]) or "").strip()
    m_tier = re.match(r"^(T[1-5])(?:-[a-z0-9-]+)?$", raw_tier, re.I)
    f["evidence_tier"] = m_tier.group(1).upper() if m_tier else raw_tier
    f["evidence_note"] = prose(extra.get("evidence_note") or f.get("evidence_note")
                               or "Source-linked practitioner account. Results have no independent verification here.")
    require(isinstance(f["key_takeaways"], list) and f["key_takeaways"], "missing takeaways")
    f["key_takeaways"] = [prose(t, 400) for t in f["key_takeaways"][:5]]
    return f, ctx, problem, fix, "\n\n".join("- " + t for t in f["key_takeaways"])


def candidate(source, item, tax):
    require(len(json.dumps(item)) < LIMIT, "oversized candidate")
    f, ctx, problem, fix, check = grok(item, tax) if source == "github" else distilled(item)
    f.update(usage_rights_status="unknown", training_eligible=False)
    require(f["url"].startswith("https://"), "HTTPS source required")
    reported = (source == "mac" and re.search(r"(?m)^## How they fixed it", item["text"])) or (
        source == "github" and item.get("fix_implemented") is True)
    heading = "How they fixed it" if reported else "How to respond"
    body = (f"## Context\n\n{ctx}\n\n## What went wrong\n\n{problem}\n\n## {heading}\n\n{fix}"
            f"\n\n## Key takeaways\n\n{check}\n\n## Evidence\n\n**{f['evidence_tier']}** — {f['evidence_note']}"
            f"\n\n## Source\n\n[{f['author']}]({f['url']}) · {f['organization']} · {f['date']}")
    return gate.parse(gate.render(f, body))


def collect(source, items, docs, tax, routes, changes, report, dry):
    seen = {key: path for path, (f, _) in docs.items() for key in gate.identities(f)}
    blocked = gate.removals()
    for raw in items:
        report["examined"] += 1
        try:
            f, body = candidate(source, raw, tax)
            path = "/stories/" + f["id"]
            keys = gate.validate(f, body, path, tax, routes)
            require(not re.search(r"(?im)^# (?!#)|^```", body), "unexpected markup")
            require(not blocked.intersection(keys), "removed story")
            # Already-published stories (even after slug rename) count as unchanged rather than quarantined dupes.
            if source == "mac" and not f["id"].startswith("x-"):
                cu = gate.canonical(f["url"])
                if cu in seen and seen[cu] != path:
                    report["unchanged"] += 1
                    continue
            current = docs.get(path)
            upgrade = (source == "mac" and current and f["id"].startswith("x-")
                       and gate.canonical(current[0]["url"]) == gate.canonical(f["url"]))
            if current == (f, body):
                report["unchanged"] += 1
                continue
            require(all(k not in seen or (upgrade and seen[k] == path) for k in keys),
                    "duplicate ID or canonical URL")
            file = ROOT / ("content" + path + ".md")
            if current and upgrade:
                require(len(body.split()) >= len(current[1].split()), "upgrade would remove story detail")
            if current and path not in changes:
                require(not run(["git", "status", "--porcelain", "--", str(file)]).strip(),
                        "local edits prevent upgrade")
            changes[path] = gate.render(f, body)
            docs[path] = f, body
            routes[path] = gate.anchors(body)
            seen.update(dict.fromkeys(keys, path))
        except (KeyError, TypeError, ValueError, AttributeError, IndexError, RecursionError,
                subprocess.SubprocessError) as exc:
            reason = str(exc) if isinstance(exc, ValueError) else "invalid candidate: " + type(exc).__name__
            quarantine(reason, raw, source, dry)
            report["quarantined"] += 1


def git(*args):
    return run(["git", *args]).strip()


def sync(args, report):
    build = not args.skip_build and (ROOT / "package.json").is_file()
    push = args.push and not args.dry_run
    if push:
        require(not args.skip_build, "--push cannot be combined with --skip-build")
        require((ROOT / "package.json").is_file(), "--push requires package.json")
        require("origin" in git("remote").splitlines(), "--push requires origin remote")
        require(git("branch", "--show-current") == "main" and not git("status", "--porcelain"),
                "push requires clean main")
        git("fetch", "origin", "main")
        git("merge", "--ff-only", "origin/main")
        _, ahead = (int(x) for x in git("rev-list", "--left-right", "--count", "origin/main...HEAD").split())
        if ahead > 0:
            run([sys.executable, "scripts/validate_content.py", "--check"])
            run(["bun", "run", "build"], timeout=600)
            git("push", "origin", "main")
            report["pushed"] = True
    docs, tax, routes = gate.load()
    changes = {}
    for source, fetch in (("github", github), ("mac", mac)):
        if source == "mac" and (args.skip_mac or not (MAC and REMOTE and MAC_KEY)):
            report[source] = "disabled"
            continue
        try:
            collect(source, fetch(), docs, tax, routes, changes, report, args.dry_run)
            report[source] = "ok"
        except (OSError, subprocess.SubprocessError, ValueError, KeyError, TypeError) as exc:
            report[source] = "unavailable: " + type(exc).__name__
            if source == "github":
                raise RuntimeError("GitHub intake unavailable") from exc
    report["changes"] = len(changes)
    push = push and bool(changes)
    originals = {}
    pending = {f"content{path}.md": value for path, value in changes.items()}
    try:
        if not args.dry_run:
            for name in [*pending, *OUTPUTS]:
                file = ROOT / name
                originals[file] = file.read_bytes() if file.exists() else None
            for name, value in pending.items():
                gate.write(ROOT / name, value)
        print(run([sys.executable, "scripts/validate_content.py", *(["--check"] if args.dry_run else [])]).strip())
        report["validated"] = True
        if build and not args.dry_run:
            run(["bun", "run", "build"], timeout=600)
            report["built"] = True
    except Exception:
        for file, original in originals.items():
            if original is None:
                file.unlink(missing_ok=True)
            else:
                file.write_bytes(original)
        raise
    if push:
        paths = [*pending, *OUTPUTS]
        require(all((ROOT / name).read_text("utf-8") == value for name, value in pending.items()),
                "content changed during build")
        git("add", "--", *paths)
        if git("diff", "--cached", "--name-only", "--", *pending):
            git("commit", "--only", "-m", f"chore(content): autopilot sync +{len(changes)} stories", "--", *paths)
            git("push", "origin", "main")
            report["pushed"] = True


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    for flag in ("dry-run", "push", "skip-build", "skip-mac"):
        parser.add_argument("--" + flag, action="store_true")
    args = parser.parse_args()
    STATE.mkdir(exist_ok=True)
    lock = STATE / "sync.lock"
    report = dict(dry_run=args.dry_run, examined=0, changes=0, quarantined=0, unchanged=0,
                  validated=False, built=False, pushed=False)
    if lock.exists() and (time.time() - lock.stat().st_mtime) > STALE_LOCK_SECONDS:
        lock.unlink(missing_ok=True)
    try:
        lock.touch(exist_ok=False)
    except FileExistsError:
        print("Sync already locked", file=sys.stderr)
        return 1
    try:
        sync(args, report)
        report["status"] = "ok"
    except Exception as exc:
        report.update(status="failed", error=type(exc).__name__)
        if isinstance(exc, (ValueError, RuntimeError)):
            print(str(exc), file=sys.stderr)
        if isinstance(exc, subprocess.CalledProcessError):
            print(exc.stderr.decode("utf-8", "replace")[-1200:], file=sys.stderr)
    finally:
        report["timestamp"] = datetime.now(timezone.utc).isoformat()
        lock.unlink(missing_ok=True)
        gate.write(STATE / "last_sync.json", json.dumps(report, indent=2) + "\n")
        print(json.dumps(report))
    return int(report["status"] != "ok")


if __name__ == "__main__":
    sys.exit(main())
