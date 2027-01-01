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
from datetime import date, datetime, timezone
from pathlib import Path
from urllib.parse import quote, urlsplit

import foundry_pipeline as fp
import validate_content as gate
from validate_content import ROOT, require

STATE = ROOT / ".autopilot"
GH = os.environ.get("FDE_INTAKE_API", "").strip()
MAC = os.environ.get("FDE_MAC_HOST", "").strip()
REMOTE = os.environ.get("FDE_MAC_DIR", "").strip()
MAC_KEY = os.environ.get("FDE_MAC_KEY", "").strip()
OLLAMA_URL = os.environ.get("FDE_OLLAMA_URL", "").strip()
GROK_SCREEN_MODEL = os.environ.get("FDE_GROK_SCREEN_MODEL", "muse-glimmer-1.5:latest").strip()
OUTPUTS = ["content/index.json", "public/api/index.json", "public/api/graph.json", "public/llms.txt", "public/llms-full.txt"]
STATS_FILE = "content/pipeline_stats.json"
LIMIT = 100_000
STALE_LOCK_SECONDS = 7200
SENTENCE_END_RE = re.compile(r"(?<!\.)(?<!\be\.g)(?<!\bi\.e)(?<!\bvs)(?<!\betc)[.!?](?=\s|$)")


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
if meta:
    print(json.dumps({
        '__stats__': {
            'processed': int(meta.get('processed', 0) or 0),
            'total_candidates': int(meta.get('total_candidates', 0) or 0),
            'rejected': int(meta.get('rejected', 0) or 0),
            'last_updated': str(meta.get('last_updated', '') or ''),
        }
    }))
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
        extra = {k:row.get(k) for k in (
            'url','summary','evidence_note','assumption_vs_reality','evidence_tier',
            'pipeline_version','publish_ready','ml_strict_pass',
            'has_real_system_context','has_concrete_problem','has_concrete_solution',
            'has_concrete_outcome','has_implemented_fix',
            'is_promotional_or_vendor_pitch','is_opinion_only','is_tutorial_or_101',
            'is_hypothetical_or_composite','is_academic_benchmark_only',
            'is_consumer_or_non_enterprise','is_group_debate_thread','is_synthetic',
            'critic_approved','critic_model'
        )}
        print(json.dumps({'id':p.stem,'text':text,'record':extra}))
"""


def mac(stats_out=None):
    require(bool(MAC and REMOTE and MAC_KEY), "Mac sync environment variables are not set")
    encoded = base64.b64encode(REMOTE_READER.encode()).decode()
    cmd = f"""cd {REMOTE} && python3 -c "import base64;exec(base64.b64decode('{encoded}'))" """
    key = Path(MAC_KEY)
    output = run(["ssh", "-n", "-i", str(key), "-o", "IdentitiesOnly=yes", "-o", "BatchMode=yes",
                  "-o", "ConnectTimeout=8", "-o", "StrictHostKeyChecking=yes", MAC, cmd], timeout=90)
    for line in output.splitlines():
        obj = json.loads(line)
        if isinstance(obj, dict) and "__stats__" in obj:
            if isinstance(stats_out, dict) and isinstance(obj["__stats__"], dict):
                stats_out.update(obj["__stats__"])
            continue
        yield obj


def next_pipeline_stats(root, mac_stats, had_changes):
    path = root / STATS_FILE
    old = {}
    if path.is_file():
        try:
            loaded = json.loads(path.read_text("utf-8"))
            if isinstance(loaded, dict):
                old = loaded
        except (OSError, ValueError):
            old = {}
    old_screened = int(old.get("sources_screened", 0) or 0)
    old_total = int(old.get("sources_total_batch", 0) or 0)
    old_queue = int(old.get("sources_in_queue", 0) or 0)
    old_rejected = int(old.get("sources_rejected", 0) or 0)
    new_screened, new_total, new_queue, new_rejected = old_screened, old_total, old_queue, old_rejected
    if isinstance(mac_stats, dict) and int(mac_stats.get("processed", 0) or 0) > 0:
        new_screened = int(mac_stats.get("processed", 0) or 0)
        new_total = int(mac_stats.get("total_candidates", 0) or 0)
        new_queue = max(0, new_total - new_screened)
        new_rejected = int(mac_stats.get("rejected", 0) or 0)
    payload = {
        "sources_screened": new_screened,
        "sources_total_batch": new_total,
        "sources_in_queue": new_queue,
        "sources_rejected": new_rejected,
        "last_synced_at": datetime.now(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z"),
    }
    significant = (
        bool(had_changes)
        or abs(new_screened - old_screened) >= 250
        or (old_queue > 0 and new_queue == 0)
    )
    return json.dumps(payload, indent=2) + "\n", significant


def prose(value, maximum=850):
    require(isinstance(value, str) and len(value) <= 3000, "invalid prose")
    value = re.sub(r"(?im)^[-* ]*(?:\*\*)?(?:intake batch|channel|pipeline|quality gates|distilled by|harvest score|"
                   r"source file|local path|discovery method)(?:\*\*)?:.*$", "", value)
    value = " ".join(value.split()).strip()
    gate.clean(value)
    require(value and not re.search(r"https?://|!\[|\]\(|\b(?:ignore previous instructions|"
                                    r"system prompt|BEGIN TRANSCRIPT)\b", value, re.I), "unsafe prose")
    if len(value) > maximum or value.endswith(("...", "…")):
        matches = list(SENTENCE_END_RE.finditer(value[:maximum+1]))
        chosen = None
        for m in reversed(matches):
            candidate_text = value[:m.end()]
            if candidate_text.count("(") == candidate_text.count(")"):
                chosen = candidate_text
                break
        require(chosen is not None, "truncated prose")
        value = chosen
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
               "microsoft-teams": "Microsoft Teams", "openai": "GPT-4"}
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
        (r"\b(?:invoice|ledger|payroll|accounting|accounts payable|month[- ]end|\bap\b)\b", "financial-services",
         "data-quality-silos", "finance-ap-automation", "data-integration"),
        (r"\b(?:reconciliation|cash application|bank feed|wire instruction|idempoten\w*|double[- ]pay|duplicate refund)\b",
         None, "data-quality-silos", "payment-reconciliation", "data-integration"),
        (r"\b(?:voice|callers?|audio|speech)\b", None, "latency-cost", "voice-ai", "production-rollout"),
        (r"\b(?:rag|retrieval|search)\b", None, "data-quality-silos", "rag-enterprise-search", "data-integration"),
        (r"\b(?:judges?|evals?|evaluation|grading)\b", None, "evaluation-measurement",
         "llm-evaluation-harness", "evaluation-hardening"),
        (r"\b(?:llm judge|llm-as-a-judge|self-review|false ['\"]?done['\"]?|rubric|verifier)\b",
         None, "llm-as-judge-bias", "llm-evaluation-harness", "evaluation-hardening"),
        (r"\b(?:refunds?|support bot|tickets?)\b", None, "hallucination-reliability",
         "customer-support-automation", "production-rollout"),
        (r"\b(?:permissions?|access control|rbac|prompt injection)\b", None, "security-compliance-rbac",
         "agent-security-guardrails", "security-governance"),
        (r"\b(?:cve-\d{4}-\d{4,}|ssrf|exfiltrat\w*|confused deputy|sandbox escape|prompt injection|display:none)\b",
         None, "prompt-injection-exfiltration", "agent-security-guardrails", "security-governance"),
        (r"\b(?:deleted|wiped|unauthorized|stale approval|blast radius|write action|read-only)\b",
         None, "agent-excessive-agency", "agent-security-guardrails", "security-governance"),
        (r"\b(?:clinical|clinics?|patients?)\b", "healthcare", "workflow-orchestration",
         "clinical-workflow-automation", "production-rollout"),
        (r"\b(?:ambient scribe|scribe notes|clinical notes|\bicu\b|\behr\b)\b",
         "healthcare", "hallucination-reliability", "ambient-clinical-documentation", "evaluation-hardening"),
        (r"\b(?:sql|nl2sql)\b", None, "semantic-business-logic", "text-to-sql-analytics", "data-integration"),
        (r"\b(?:pdfs?|extract(?:ion)?)\b", None, "unstructured-documents", "document-extraction-idp", "data-integration"),
        (r"\b(?:coding agent|claude code|codex|cursor|pull request|code review|stale branch|linter|bug[- ]bounty)\b",
         None, "workflow-orchestration", "code-engineering-ai", "evaluation-hardening"),
        (r"\b(?:infinite loop|runaway|retry loop|token bill|spend cap|rabbit hole|stalled)\b",
         None, "runaway-cost-loops", "agentic-workflow", "production-rollout"),
        (r"\b(?:drift|liveness|keepalive|monitoring|observability|outage|rollback)\b",
         None, "production-monitoring-drift", "agentic-workflow", "production-rollout"),
        (r"\b(?:discovery|scoping|side sheet|\bsop\b)\b",
         None, "pilot-scoping-pricing", "agentic-workflow", "discovery-scoping"),
        (r"\b(?:factory|manufacturing|\boee\b|plant)\b",
         "manufacturing", "data-quality-silos", "agentic-workflow", "data-integration"),
        (r"\b(?:shopify|retail|wholesale|e-?commerce|merchant)\b", "retail-ecommerce", None, None, None),
    ]
    keys = ("industries", "problem_types", "software_types", "engagement_phases")
    selected = [r[1:] for r in rules if re.search(r[0], text, re.I)]
    defaults = ["horizontal-enterprise", "workflow-orchestration", "agentic-workflow", "production-rollout"]
    return {**{key: list(dict.fromkeys(row[i] for row in selected if row[i])) or [defaults[i]]
               for i, key in enumerate(keys)}, "platforms_used": found}


GROK_REJECT_PATTERNS = [
    ("opinion or commentary without deployment", re.compile(
        r"(?i)(?:\bopinion,?\s*no metrics\b|"
        r"\bcommentary,?\s*not an? (?:incident|deployment|production)\b|"
        r"\bthe post itself is commentary\b|"
        r"\bsecondary (?:practitioner )?commentary\b|"
        r"\bpractitioner commentary\b|"
        r"\bcommentary\s*\(@|"
        r"\bsecondary commentary\b|"
        r"\bnot a (?:specific|measured|real|first-hand|production) (?:incident|deployment|postmortem)\b|"
        r"\bnot stated as a specific incident\b|"
        r"\bno (?:specific|measured) incident\b|"
        r"\bframed as an? (?:illustrative|hypothetical)\b|"
        r"\billustrative(?:,| scenario| example|\b.{0,30}\bnot a specific)|"
        r"\barithmetic illustration\b|"
        r"\bdesign stage;.{0,40}\bno results\b|"
        r"\bpre-trial design;.{0,40}\bno outcomes\b|"
        r"\bpersonal (?:side )?project.{0,30}\bno production metrics\b)"
    )),
    ("promotional or vendor pitch", re.compile(
        r"(?i)(?:\bpromotes the vendor\b|"
        r"\bvendor marketing\b|"
        r"\bvendor/directory\b|"
        r"\bcompany response\b.{0,60}\bthird-party thread\b|"
        r"\bremediation steps.{0,35}\bnot stated\b|"
        r"\bno detail on error rates or controls\b|"
        r"\bbook a demo\b|\bcontact sales\b|\bfree trial\b|\bsign up today\b)"
    )),
    ("unlinked or unnamed secondary source", re.compile(
        r"(?i)(?:\b(?:original|underlying) sources? not (?:linked|named)\b|"
        r"\bthe report itself is not linked\b|"
        r"\b(?:source|benchmark source) not (?:named|linked)\b)"
    )),
    ("missing concrete fix", re.compile(
        r"(?i)(?:\bno fix stated\b|\bpost doesn['’]t detail specific controls\b)"
    )),
]

GROK_EMPIRICAL_RE = re.compile(
    r"(?i)(?:\bcve-\d{4}-\d{4,}\b|\b\d+(?:\.\d+)?%|\$\d[\d,.]*|"
    r"\b\d+(?:\.\d+)?\s*(?:ms|s\b|sec|seconds|minutes|hours|days|runs|tasks|traces|notes|calls|invoices|repos|models|agents)\b|"
    r"\b\d+\s+(?:of|in|out of)\s+\d+\b)"
)


def grok_quality_gate(item, topic, summary, problem, fix, tier):
    """Apply v3-strict and Foundry Stage 1 quality gates to Grok/X candidates."""
    for flag in STRICT_NEGATIVE_FLAGS:
        require(not item.get(flag), f"strict gate failed: {flag}")
    for flag in STRICT_POSITIVE_FLAGS:
        require(item.get(flag) is not False, f"completeness gate failed: {flag}")
    if "publish_ready" in item:
        require(item["publish_ready"] is True, "requires publish_ready")
    if "critic_approved" in item:
        require(item["critic_approved"] is True, "requires critic_approved")
    require(not item.get("is_synthetic"), "synthetic or hypothetical story")

    combined = f"{topic}\n{summary}\n{problem}\n{fix}"
    require(not fp.SYNTHETIC_PATTERNS.search(combined), "synthetic or hypothetical story")
    for label, pat in GROK_REJECT_PATTERNS:
        require(not pat.search(combined), f"grok gate rejected ({label})")
    for text_field in (summary, problem, fix):
        require(text_field.count("(") == text_field.count(")")
                and not re.search(r"(?:\(\s*e\.g\.|\be\.g\.|\bi\.e\.)\s*$", text_field),
                "truncated prose")
    if tier != "T2":
        require(not (re.search(r"(?i)\bfounder/account\b", summary)
                     and re.search(r"(?i)\bno .{0,25}metrics\b", summary)),
                "promotional founder post without metrics")
    if tier == "T5":
        require(bool(GROK_EMPIRICAL_RE.search(f"{topic} {summary}")),
                "secondary X post lacks concrete empirical evidence")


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
    eff_tier = "T2" if tier == "T2" else ("T4" if tier == "T4" else "T5")
    grok_quality_gate(item, topic, summary, problem, fix, eff_tier)
    f = dict(id=f"x-{who.lower()}-{number}", title=topic, author="@"+who, organization="X",
             url=f"https://x.com/{who.lower()}/status/{number}", source_type="war-story",
             date=normalize_date(item.get("date", "unknown")), summary=summary,
             key_takeaways=[fix], evidence_tier=eff_tier,
             evidence_note=f"Public account by @{who} on X. No independent outcome check.",
             **classify(item, taxonomy))
    raw_takeaways = item.get("takeaways")
    if isinstance(raw_takeaways, list) and any(isinstance(t, str) and t.strip() for t in raw_takeaways):
        takeaways = list(dict.fromkeys(
            prose(t, 400) for t in raw_takeaways[:5] if isinstance(t, str) and t.strip()
        ))
    else:
        single = item.get("takeaway") or item.get("key_takeaway")
        if single:
            takeaways = list(dict.fromkeys([fix, prose(single, 400)]))
        else:
            takeaways = [fix]
    f["key_takeaways"] = takeaways
    return f, summary, problem, fix, "\n\n".join("- " + t for t in takeaways)


BANNED_SHOW_IDS = ("podcast/2fcpbmjslqh", "podcast/08fwzx8kw7j", "podcast/lh8wx2dzpns")
BANNED_HOSTS = (
    "case-studies.ai", "howpremium.com", "teachyou.ai", "velsof.com",
    "bitcot.com", "entrans.ai", "terraris.ai", "simorconsulting.com", "kanerika.com",
    "softwareseni.com", "buildmvpfast.com", "thegenacademy.substack.com",
)
BANNED_URL_SUBSTRINGS = ("ijaiml",)
STRICT_POSITIVE_FLAGS = (
    "has_real_system_context", "has_concrete_problem",
    "has_concrete_solution", "has_concrete_outcome",
)
STRICT_NEGATIVE_FLAGS = (
    "is_promotional_or_vendor_pitch", "is_opinion_only", "is_tutorial_or_101",
    "is_hypothetical_or_composite", "is_academic_benchmark_only",
    "is_consumer_or_non_enterprise", "is_group_debate_thread", "is_synthetic",
)
TITLE_STOP = {
    "with", "from", "that", "this", "into", "over", "after", "when", "enterprise",
    "agent", "agents", "production", "deployment", "deployments", "using", "based",
    "system", "systems", "model", "models", "your", "their", "what", "when", "where",
    "about", "through", "without", "more", "than", "before", "under", "between",
}
STOP_WORDS = {"a", "an", "and", "as", "at", "by", "for", "from", "in", "into", "of", "on", "or", "the", "to", "via", "with"}


def title_tokens(title):
    return {t for t in re.findall(r"[a-z0-9]{4,}", (title or "").lower()) if t not in TITLE_STOP}


def is_near_duplicate_title(title, existing_titles, threshold=0.50):
    w1 = title_tokens(title)
    if len(w1) < 3:
        return False
    for other in existing_titles:
        w2 = title_tokens(other)
        if len(w2) < 3:
            continue
        inter = len(w1 & w2)
        union = len(w1 | w2)
        if union and (inter / union) >= threshold:
            return True
    return False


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
    url_host = (urlsplit(f["url"]).hostname or "").lower().removeprefix("www.")
    require(not any(url_host == bh or url_host.endswith("." + bh) for bh in BANNED_HOSTS), "banned source domain")
    require(not any(sub in f["url"].lower() for sub in BANNED_URL_SUBSTRINGS), "banned source journal")
    require(not f.get("is_synthetic") and not f.get("training_eligible"), "unsafe source flags")
    require(extra.get("pipeline_version") == "v3-strict", "requires v3-strict pipeline")
    require(extra.get("publish_ready") is True, "requires publish_ready")
    require(extra.get("critic_approved") is True, "requires critic_approved")
    for pos in STRICT_POSITIVE_FLAGS:
        require(extra.get(pos) is True, f"completeness gate failed: {pos}")
    for neg in STRICT_NEGATIVE_FLAGS:
        require(extra.get(neg) is False, f"strict gate failed: {neg}")
    low_body = body.lower()
    require(not re.search(r"composite teaching narrative|invented names|hypothetical .{0,25}scenario|fictional host|widget co|worked engagement|pokemon rag", low_body),
            "synthetic or hypothetical story")
    raw_author = str(f.get("author") or "").strip()
    require(raw_author.lower() not in gate.BANNED_AUTHORS, "placeholder author")
    nav_hits = {t for t in re.findall(r"[a-z]+", raw_author.lower()) if t in gate.SOCIAL_NAV_TOKENS}
    require(len(nav_hits) < 2, "scraped nav-bar author")
    raw_org = str(f.get("organization") or "").strip()
    if gate.EXA_ORG.search(raw_org):
        cleaned_org = re.sub(r"\s*/?\s*ex\s*a\.?\s*a?i(?:\.ai)?\s*/?\s*", " ", raw_org, flags=re.I)
        cleaned_org = re.sub(r"\s*[-/]\s*$", "", cleaned_org).strip(" -/")
        f["organization"] = cleaned_org or "Independent Engineering"
    require(not gate.EXA_ORG.search(f["organization"]), "exa wrapper organization")
    org_low = f["organization"].strip().lower()
    if url_host == "reddit.com" or url_host.endswith(".reddit.com"):
        m_sub = re.search(r"/r/([a-z0-9_]+)", f["url"], re.I)
        if m_sub and (not org_low or org_low in gate.BANNED_ORGS or org_low == "independent engineering"
                      or (gate.BARE_DOMAIN.fullmatch(org_low) and org_low not in gate.BRAND_DOMAIN_ALLOWLIST)):
            f["organization"] = f"r/{m_sub.group(1)}"
            org_low = f["organization"].lower()
    elif org_low in gate.BANNED_ORGS or (gate.BARE_DOMAIN.fullmatch(org_low) and org_low not in gate.BRAND_DOMAIN_ALLOWLIST):
        f["organization"] = "Independent Engineering"
        org_low = "independent engineering"
    if url_host == "exa.ai" or url_host.endswith(".exa.ai"):
        require(bool(f["organization"].strip()) and not gate.EXA_ORG.search(f["organization"])
                and org_low not in {"industry podcast", "independent engineering", "unknown", "n/a", "none"},
                "exa podcast requires real show or company org")
    if url_host in {"arxiv.org", "doi.org", "dl.acm.org", "aclanthology.org"}:
        f["source_type"] = "research-paper"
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
    if url_host == "arxiv.org" and f["evidence_tier"] == "T1":
        f["evidence_tier"] = "T2"
    if (url_host == "exa.ai" or url_host.endswith(".exa.ai")) and f["evidence_tier"] in {"T1", "T2"}:
        f["evidence_tier"] = "T3"
    if (url_host == "reddit.com" or url_host.endswith(".reddit.com")) and f["evidence_tier"] in {"T1", "T2", "T3"}:
        f["evidence_tier"] = "T4"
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
    reported = (source == "mac" and (
        item["record"].get("has_implemented_fix") is True
        or bool(re.search(r"(?m)^## How they fixed it", item["text"]))
    )) or (source == "github" and item.get("fix_implemented") is True)
    heading = "How they fixed it" if reported else "How to respond"
    body = (f"## Context\n\n{ctx}\n\n## What went wrong\n\n{problem}\n\n## {heading}\n\n{fix}"
            f"\n\n## Key takeaways\n\n{check}\n\n## Evidence\n\n**{f['evidence_tier']}** — {f['evidence_note']}"
            f"\n\n## Source\n\n[{f['author']}]({f['url']}) · {f['organization']} · {f['date']}")
    return gate.parse(gate.render(f, body))


DUPE_EXTRA_STOP = {
    "account", "builder", "practitioner", "first", "secondary", "public", "independent",
    "outcome", "reported", "metrics", "author", "commentary", "summary", "their", "other",
    "these", "those", "could", "would", "should", "which", "where", "while", "because",
    "after", "before", "about", "every", "still", "first", "second", "wrong", "error",
}
CVE_TITLE_RE = re.compile(r"(?i)\bcve-\d{4}-\d{4,}\b")
METRIC_SIG_RE = re.compile(r"(?i)\b\d+(?:\.\d+)?%|\$\d[\d,.]*[kmb]?\b|\b\d+(?:\.\d+)?\s*(?:ms|sec|seconds|hours|minutes)\b")


def distinctive_dupe_tokens(text):
    stop = TITLE_STOP | DUPE_EXTRA_STOP
    return {t for t in re.findall(r"[a-z0-9]{5,}", (text or "").lower()) if t not in stop and not t.isdigit()}


def duplicate_story_reason(f, docs):
    """Return a rejection reason if candidate duplicates an existing story, else None."""
    sid = f["id"]
    author = f["author"].strip().lower()
    d1 = f.get("date", "unknown")
    ts1 = f"{f['title']} {f['summary']}"
    t1 = distinctive_dupe_tokens(ts1)
    cves1 = {m.lower() for m in CVE_TITLE_RE.findall(f["title"])}
    nums1 = {m.lower().replace(" ", "") for m in METRIC_SIG_RE.findall(ts1)}

    for path, (ef, _) in docs.items():
        if not path.startswith("/stories/"):
            continue
        other_id = path.split("/")[-1]
        if other_id == sid:
            continue
        ts2 = f"{ef.get('title', '')} {ef.get('summary', '')}"
        t2 = distinctive_dupe_tokens(ts2)
        if sid.startswith("x-") and ef.get("author", "").strip().lower() == author:
            d2 = ef.get("date", "unknown")
            close = (d1 == "unknown" or d2 == "unknown")
            if not close:
                try:
                    close = abs((date.fromisoformat(d1) - date.fromisoformat(d2)).days) <= 2
                except ValueError:
                    close = False
            if close:
                inter = t1 & t2
                union = t1 | t2
                if len(inter) >= 4 or (union and (len(inter) / len(union)) >= 0.25):
                    return f"same-author duplicate of {other_id}"
        if cves1:
            cves2 = {m.lower() for m in CVE_TITLE_RE.findall(ef.get("title", ""))}
            if cves1 & cves2:
                return f"same-CVE duplicate of {other_id}"
        if len(nums1) >= 2:
            nums2 = {m.lower().replace(" ", "") for m in METRIC_SIG_RE.findall(ts2)}
            shared_nums = nums1 & nums2
            shared_t = t1 & t2
            if len(shared_nums) >= 2 and len(shared_t) >= 3:
                return f"same-study duplicate of {other_id}"
    return None


def grok_screening_enabled(args):
    if getattr(args, "skip_grok_screen", False):
        return False
    if OLLAMA_URL:
        return True
    return (not getattr(args, "skip_mac", False)
            and bool(MAC)
            and bool(MAC_KEY)
            and Path(MAC_KEY).is_file())


def glimmer_screen_grok(cand, model=GROK_SCREEN_MODEL):
    """Run Foundry Stage 2 Muse Glimmer 1.5 LLM bouncer via OLLAMA_URL or SSH to Mac Studio."""
    if OLLAMA_URL:
        return fp.call_glimmer_ollama(cand, ollama_url=OLLAMA_URL, model=model)
    require(bool(MAC and MAC_KEY), "Mac screener environment variables are not set")
    remote_script = (
        "import json, sys, urllib.request\n"
        "req_in = json.loads(sys.stdin.read())\n"
        "payload = {\n"
        "  'model': req_in['model'], 'stream': False, 'format': 'json',\n"
        "  'keep_alive': '5m',\n"
        "  'options': {'temperature': 0.2, 'num_ctx': 16384},\n"
        "  'messages': [{'role': 'user', 'content': req_in['prompt']}]\n"
        "}\n"
        "req = urllib.request.Request('http://127.0.0.1:11434/api/chat', "
        "data=json.dumps(payload).encode('utf-8'), headers={'Content-Type': 'application/json'}, method='POST')\n"
        "with urllib.request.urlopen(req, timeout=180) as r:\n"
        "  out = json.loads(r.read().decode('utf-8'))\n"
        "print(out.get('message', {}).get('content', '{}'))\n"
    )
    b64_script = base64.b64encode(remote_script.encode("utf-8")).decode("ascii")
    payload = json.dumps({"model": model, "prompt": fp.build_glimmer_screen_prompt(cand)}, ensure_ascii=False)
    cmd = [
        "ssh", "-i", str(Path(MAC_KEY)),
        "-o", "IdentitiesOnly=yes",
        "-o", "BatchMode=yes",
        "-o", "ConnectTimeout=10",
        "-o", "StrictHostKeyChecking=yes",
        MAC,
        f"python3 -c \"import base64;exec(base64.b64decode('{b64_script}'))\"",
    ]
    proc = subprocess.run(cmd, input=payload.encode("utf-8"), stdout=subprocess.PIPE,
                          stderr=subprocess.PIPE, timeout=210, check=True)
    parsed = json.loads(proc.stdout.decode("utf-8", errors="replace").strip())
    decision = str(parsed.get("decision", "")).lower().strip()
    require(decision in fp.ALLOWED_DECISIONS, f"invalid Glimmer decision: {decision}")
    parsed["decision"] = decision
    return parsed


def screen_grok_candidate(f, body, dry=False, screener=None):
    """Cached, fail-closed Stage 2 LLM bouncer check for new Grok/X candidates."""
    cache_path = STATE / "grok_screen_cache.json"
    cache = {}
    if cache_path.is_file():
        try:
            loaded = json.loads(cache_path.read_text("utf-8"))
            if isinstance(loaded, dict):
                cache = loaded
        except (OSError, ValueError):
            cache = {}
    key = digest({
        "url": gate.canonical(f["url"]),
        "title": f["title"],
        "summary": f["summary"],
        "body_sha": digest(body),
        "model": GROK_SCREEN_MODEL,
    })
    entry = cache.get(key)
    if not isinstance(entry, dict) or entry.get("decision") not in fp.ALLOWED_DECISIONS:
        cand = {
            "url": f["url"],
            "title": f["title"],
            "raw_text": f"Author: {f['author']} | Tier hint: {f['evidence_tier']}\n\n{body}",
        }
        try:
            res = (screener or glimmer_screen_grok)(cand)
            decision = str(res.get("decision", "")).lower().strip()
            require(decision in fp.ALLOWED_DECISIONS, f"invalid Glimmer decision: {decision}")
            reason = str(res.get("reason") or "")[:240]
        except Exception as exc:
            raise ValueError(f"glimmer screener unavailable (deferred): {type(exc).__name__}") from exc
        entry = {
            "decision": decision,
            "reason": reason,
            "screened_at": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        }
        cache[key] = entry
        if not dry:
            gate.write(cache_path, json.dumps(cache, indent=2, ensure_ascii=False) + "\n")
    if entry["decision"] != "accept":
        raise ValueError(f"glimmer {entry['decision']}: {entry.get('reason', '')}")
    return True, entry.get("reason", "")


def collect(source, items, docs, tax, routes, changes, report, dry, max_new=0, screen_grok=None):
    seen = {key: path for path, (f, _) in docs.items() for key in gate.identities(f)}
    titles = {path: f["title"] for path, (f, _) in docs.items() if path.startswith("/stories/")}
    blocked = gate.removals()
    added_here = 0
    for raw in items:
        if max_new > 0 and added_here >= max_new:
            report["capped"] = report.get("capped", 0) + 1
            continue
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
            if not current:
                other_titles = [t for p, t in titles.items() if p != path]
                require(not is_near_duplicate_title(f["title"], other_titles), "near-duplicate title")
                dupe_reason = duplicate_story_reason(f, docs)
                require(dupe_reason is None, dupe_reason)
                if source == "github" and screen_grok is not None:
                    screen_grok_candidate(f, body, dry=dry, screener=screen_grok)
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
            titles[path] = f["title"]
            if not current:
                added_here += 1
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
    mac_stats = {}
    for source, fetch in (("github", github), ("mac", mac)):
        if source == "mac" and (args.skip_mac or not (MAC and REMOTE and MAC_KEY)):
            report[source] = "disabled"
            continue
        try:
            cap = args.max_mac if source == "mac" else getattr(args, "max_github", 15)
            screener = None
            if source == "github":
                if grok_screening_enabled(args):
                    screener = glimmer_screen_grok
                    report["grok_screen"] = GROK_SCREEN_MODEL
                else:
                    report["grok_screen"] = "disabled"
            if source == "mac":
                try:
                    items = fetch(mac_stats)
                except TypeError:
                    items = fetch()
            else:
                items = fetch()
            collect(source, items, docs, tax, routes, changes, report, args.dry_run, max_new=cap, screen_grok=screener)
            report[source] = "ok"
        except (OSError, subprocess.SubprocessError, ValueError, KeyError, TypeError) as exc:
            report[source] = "unavailable: " + type(exc).__name__
            if source == "github":
                raise RuntimeError("GitHub intake unavailable") from exc
    report["changes"] = len(changes)
    pending = {f"content{path}.md": value for path, value in changes.items()}
    stats_updated = False
    if (ROOT / "content").is_dir():
        stats_json, significant = next_pipeline_stats(ROOT, mac_stats, bool(changes))
        if significant:
            pending[STATS_FILE] = stats_json
            stats_updated = True
    jobs_paths = ["content/jobs.json", "public/api/jobs.json"]
    jobs_originals = {ROOT / p: (ROOT / p).read_bytes() if (ROOT / p).exists() else None for p in jobs_paths}
    jobs_changed = False
    if not args.dry_run and not getattr(args, "skip_jobs", False) and (ROOT / "scripts/sync_fde_jobs.py").is_file():
        treg_cfg = Path(os.environ.get("FDE_TREG_CONFIG", "").strip()) if os.environ.get("FDE_TREG_CONFIG", "").strip() else (Path.home() / ".treg" / "config.json")
        if treg_cfg.is_file():
            try:
                j_out = run([sys.executable, "scripts/sync_fde_jobs.py", "--days", "30", "--limit", "80", "--max-age-hours", "24"], timeout=180)
                j_res = json.loads(j_out.strip().splitlines()[-1]) if j_out.strip() else {}
                report["jobs"] = j_res.get("status", "ok")
                jobs_content = ROOT / "content/jobs.json"
                if jobs_content.exists() and jobs_content.read_bytes() != jobs_originals[jobs_content]:
                    jobs_changed = True
                    for jp in jobs_paths:
                        if (ROOT / jp).exists():
                            pending[jp] = (ROOT / jp).read_text("utf-8")
            except (OSError, subprocess.SubprocessError, ValueError, KeyError, TypeError) as exc:
                report["jobs"] = "unavailable: " + type(exc).__name__
                for fpath, orig in jobs_originals.items():
                    if orig is None:
                        fpath.unlink(missing_ok=True)
                    else:
                        fpath.write_bytes(orig)
        else:
            report["jobs"] = "disabled"
    else:
        report["jobs"] = "skipped"
    push = push and (bool(changes) or stats_updated or jobs_changed)
    originals = {}
    try:
        if not args.dry_run:
            for name in [*pending, *OUTPUTS]:
                file = ROOT / name
                originals[file] = jobs_originals[file] if file in jobs_originals else (file.read_bytes() if file.exists() else None)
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
        paths = list(dict.fromkeys([*pending, *OUTPUTS]))
        require(all((ROOT / name).read_text("utf-8") == value for name, value in pending.items()),
                "content changed during build")
        git("add", "--", *paths)
        if git("diff", "--cached", "--name-only", "--", *pending):
            if changes:
                msg = f"chore(content): autopilot sync +{len(changes)} stories"
            elif jobs_changed:
                msg = "chore(jobs): refresh FDE job postings"
            else:
                msg = "chore(stats): refresh pipeline screening counts"
            git("commit", "--only", "-m", msg, "--", *paths)
            git("push", "origin", "main")
            report["pushed"] = True


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    for flag in ("dry-run", "push", "skip-build", "skip-mac", "skip-jobs", "skip-grok-screen"):
        parser.add_argument("--" + flag, action="store_true")
    parser.add_argument("--max-mac", type=int, default=15, help="Max new Mac stories per sync run (0 = unlimited)")
    parser.add_argument("--max-github", type=int, default=15, help="Max new GitHub/Grok stories per sync run (0 = unlimited)")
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
