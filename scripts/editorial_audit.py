#!/usr/bin/env python3
"""Daily deterministic editorial QA audit for FDE Stories."""
import argparse
import concurrent.futures
import json
import re
import subprocess
import sys
import urllib.error
import urllib.request
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urlsplit

sys.path.insert(0, str(Path(__file__).resolve().parent))
import validate_content as gate

ROOT = gate.ROOT
STATE_FILE = ROOT / ".autopilot" / "last_editorial_audit.json"
LIVE_API = "https://fdestories.com/api/index.json"
USER_AGENT = "FDEStoriesEditorialAudit/1.0 (+https://fdestories.com)"

STOPWORDS = {
    "about", "after", "again", "against", "agent", "agentic", "agents", "based",
    "before", "built", "cases", "could", "deploy", "deployed", "deployment",
    "deployments", "enterprise", "first", "fixed", "fixes", "found", "guide",
    "handled", "handling", "hours", "human", "humans", "internal", "issues",
    "large", "learn", "lessons", "level", "local", "manual", "model", "models",
    "moved", "multi", "named", "needs", "notes", "openai", "claude", "gemini",
    "other", "over", "passed", "pipeline", "platform", "policy", "posts",
    "practice", "production", "project", "prompt", "prompts", "query", "real",
    "report", "reported", "results", "review", "rules", "scale", "scaled",
    "search", "second", "security", "service", "shared", "single", "small",
    "source", "stack", "stage", "state", "steps", "still", "story", "stories",
    "study", "support", "system", "systems", "table", "tasks", "teams", "tested",
    "testing", "tests", "their", "these", "third", "those", "three", "through",
    "times", "tools", "under", "using", "value", "version", "versus", "where",
    "which", "while", "without", "workflow", "workflows", "worked", "wrong",
    "across", "added", "allow", "always", "built", "caught", "checks", "check",
    "costs", "daily", "error", "errors", "every", "failed", "failure", "failures",
    "faster", "files", "gives", "helps", "instead", "keeps", "limits", "makes",
    "missing", "never", "often", "parts", "rates", "shows", "turns", "worse",
    "data", "code", "coding", "database", "deleted", "deletion", "dropped",
    "caught", "build", "builds", "token", "tokens", "latency", "spend", "budget",
    "audit", "checks", "guardrails", "guardrail", "evals", "evaluation",
    "engineering", "independent", "playbook", "layered", "assistant", "google", "cloud",
}

NOISE_PATTERNS = [
    ("COMMENTARY", re.compile(r"(?i)\b(?:secondary commentary|not a production|podcast demo|thought piece|hot take|press release|announcement only)\b")),
    ("PROMO_HYPE", re.compile(r"(?i)\b(?:book a demo|contact sales|free trial|limited[- ]time offer|revolutionary|game[- ]changing|schedule a call|sign up today)\b")),
]

REQUIRED_SECTIONS = ("## Context", "## What went wrong", "## Key takeaways", "## Evidence", "## Source")
PIPELINE_MARKERS = re.compile(r"(?i)(?:\*\*(?:Channel|Pipeline|Quality gates|Distilled by|Harvest score|Intake batch):\*\*|\[check source:|\[numbers verified|source excerpt)")
TRADE_PRESS_HOSTS = {"venturebeat.com", "infoq.com", "techcrunch.com", "zdnet.com", "forbes.com", "businessinsider.com"}


def head_commit(root=ROOT):
    try:
        return subprocess.run(
            ["git", "rev-parse", "HEAD"],
            cwd=root,
            stdout=subprocess.PIPE,
            stderr=subprocess.DEVNULL,
            check=True,
            text=True,
        ).stdout.strip()
    except (OSError, subprocess.CalledProcessError):
        return ""


def changed_story_ids(root=ROOT, since_commit="", since_hours=None):
    cmd = None
    if since_commit:
        cmd = ["git", "diff", "--name-only", "--diff-filter=AM", f"{since_commit}..HEAD", "--", "content/stories/"]
    elif since_hours is not None:
        cmd = ["git", "log", f"--since={since_hours} hours ago", "--name-only", "--pretty=format:", "--diff-filter=AM", "--", "content/stories/"]
    if not cmd:
        return None
    try:
        out = subprocess.run(cmd, cwd=root, stdout=subprocess.PIPE, stderr=subprocess.PIPE, check=True, text=True).stdout
        return {Path(line.strip()).stem for line in out.splitlines() if line.strip().endswith(".md")}
    except (OSError, subprocess.CalledProcessError):
        return None


def distinctive_tokens(fields):
    raw = f"{fields.get('title', '')} {fields.get('organization', '')}".lower()
    tokens = re.findall(r"[a-z0-9]{5,}", raw)
    out = set()
    for t in tokens:
        if t in STOPWORDS or t.isdigit():
            continue
        out.add(t)
    return out


def load_stories(root=ROOT):
    stories = {}
    for file in sorted((root / "content" / "stories").glob("*.md")):
        fields, body = gate.parse(file.read_text("utf-8-sig"))
        stories[file.stem] = (fields, body)
    return stories


def audit_stories(stories, target_ids=None):
    """Run deterministic QA checks on target_ids, comparing duplicates against all stories."""
    if target_ids is None:
        targets = sorted(stories)
    else:
        targets = sorted(sid for sid in target_ids if sid in stories)

    all_tokens = {sid: distinctive_tokens(f) for sid, (f, _) in stories.items()}
    doc_freq = {}
    for toks in all_tokens.values():
        for t in toks:
            doc_freq[t] = doc_freq.get(t, 0) + 1

    flags = []
    seen_dupe_pairs = set()

    for sid in targets:
        fields, body = stories[sid]
        title = fields.get("title", "")
        summary = fields.get("summary", "")
        url = fields.get("url", "")
        host = (urlsplit(url).hostname or "").lower().removeprefix("www.")
        combined = f"{title}\n{summary}\n{body}"
        words = len(body.split())
        story_flags = []

        # 1. Commentary / promo / thin body
        for code, pat in NOISE_PATTERNS:
            m = pat.search(combined)
            if m:
                story_flags.append({"code": code, "detail": f"Matched '{m.group(0)}'"})
        if words < 95:
            story_flags.append({"code": "THIN_BODY", "detail": f"Only {words} words"})

        # 2. Tier sanity
        tier = fields.get("evidence_tier", "")
        if tier == "T1" and (host in TRADE_PRESS_HOSTS or host.startswith("engineering.")):
            story_flags.append({"code": "TIER_SANITY", "detail": f"T1 assigned on {host}"})
        if tier == "T2" and host in {"x.com", "twitter.com"} and re.search(r"(?i)secondary commentary", summary):
            story_flags.append({"code": "TIER_SANITY", "detail": "T2 assigned on X secondary commentary"})

        # 3. Suspicious tag mismatches
        sw = set(fields.get("software_types", []))
        low = f"{title} {summary}".lower()
        if "finance-ap-automation" in sw and not re.search(
            r"\b(?:invoice|invoices|accounts payable|erp|netsuite|sap|quickbooks|reconcil|billing|month[- ]end|close|payment|finance|accounting|controller|ar|ap|ledger\s+balance)\b",
            low,
        ):
            story_flags.append({"code": "TAG_MISMATCH", "detail": "finance-ap-automation without finance/AP terms"})
        if "customer-support-automation" in sw and not re.search(
            r"\b(?:customer|support|ticket|tickets|helpdesk|zendesk|intercom|refund|whatsapp|call center|contact center|chat|subscriber|guest|patient)\b",
            low,
        ):
            story_flags.append({"code": "TAG_MISMATCH", "detail": "customer-support-automation without support terms"})

        # 4. Formatting & pipeline marker hygiene
        for heading in REQUIRED_SECTIONS:
            if heading not in body:
                story_flags.append({"code": "MISSING_SECTION", "detail": f"Missing '{heading}'"})
        pm = PIPELINE_MARKERS.search(body)
        if pm:
            story_flags.append({"code": "PIPELINE_MARKER", "detail": f"Leftover marker '{pm.group(0)}'"})

        # 5. Semantic / entity duplicate candidates against full corpus
        toks = all_tokens[sid]
        probs = set(fields.get("problem_types", []))
        for other_id, other_toks in all_tokens.items():
            if other_id == sid:
                continue
            pair = tuple(sorted((sid, other_id)))
            if pair in seen_dupe_pairs:
                continue
            shared = toks & other_toks
            rare_shared = {t for t in shared if doc_freq.get(t, 0) <= 5}
            other_probs = set(stories[other_id][0].get("problem_types", []))
            raw_a = set(re.findall(r"[a-z0-9]{5,}", f"{title} {fields.get('organization', '')}".lower()))
            raw_b = set(re.findall(r"[a-z0-9]{5,}", f"{stories[other_id][0].get('title', '')} {stories[other_id][0].get('organization', '')}".lower()))
            incident_shared = (raw_a & raw_b) & {"deleted", "deletion", "database", "outage", "breach", "refund", "leaked", "leakage", "injection", "exfiltrated", "sepsis", "deleted"}
            if (
                len(shared) >= 3
                or (len(rare_shared) >= 1 and len(shared) >= 2 and bool(probs & other_probs))
                or (len(rare_shared) >= 1 and len(incident_shared) >= 1 and bool(probs & other_probs))
            ):
                seen_dupe_pairs.add(pair)
                shown = sorted(shared | incident_shared)[:6]
                story_flags.append({
                    "code": "POSSIBLE_DUPE",
                    "detail": f"Similar to {other_id} (shared: {', '.join(shown)})",
                })

        if story_flags:
            flags.append({"id": sid, "title": title, "tier": tier, "url": url, "flags": story_flags})

    return {
        "checked_count": len(targets),
        "total_stories": len(stories),
        "flagged_count": len(flags),
        "flags": flags,
    }


def probe_url(url, timeout=8):
    req = urllib.request.Request(url, method="HEAD", headers={"User-Agent": USER_AGENT})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            return resp.status, ""
    except urllib.error.HTTPError as exc:
        if exc.code in (405, 400):
            try:
                req2 = urllib.request.Request(url, method="GET", headers={"User-Agent": USER_AGENT})
                with urllib.request.urlopen(req2, timeout=timeout) as resp:
                    return resp.status, ""
            except urllib.error.HTTPError as exc2:
                return exc2.code, ""
            except Exception as exc2:
                return 0, type(exc2).__name__
        return exc.code, ""
    except Exception as exc:
        return 0, type(exc).__name__


def check_links(stories, target_ids):
    dead, blocked = [], []
    ids = sorted(sid for sid in target_ids if sid in stories)
    with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
        futures = {pool.submit(probe_url, stories[sid][0]["url"]): sid for sid in ids}
        for fut in concurrent.futures.as_completed(futures):
            sid = futures[fut]
            code, err = fut.result()
            url = stories[sid][0]["url"]
            if code in (404, 410) or (code == 0 and err):
                dead.append({"id": sid, "url": url, "status": code, "error": err})
            elif code in (401, 403, 429):
                blocked.append({"id": sid, "url": url, "status": code})
    return sorted(dead, key=lambda x: x["id"]), sorted(blocked, key=lambda x: x["id"])


def check_live(local_count):
    req = urllib.request.Request(LIVE_API, headers={"User-Agent": USER_AGENT})
    try:
        with urllib.request.urlopen(req, timeout=12) as resp:
            data = json.loads(resp.read().decode("utf-8"))
            live_count = int(data.get("counts", {}).get("stories", len(data.get("stories", []))))
            return {"ok": resp.status == 200 and live_count == local_count, "http": resp.status, "live_count": live_count, "local_count": local_count}
    except Exception as exc:
        return {"ok": False, "http": 0, "error": type(exc).__name__, "local_count": local_count}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    scope = parser.add_mutually_exclusive_group()
    scope.add_argument("--since-last", action="store_true", help="Audit stories changed since last recorded commit")
    scope.add_argument("--since-hours", type=int, help="Audit stories changed in the last N hours")
    scope.add_argument("--all", action="store_true", help="Audit all stories")
    parser.add_argument("--check-links", action="store_true", help="Check outbound source URLs for dead links")
    parser.add_argument("--check-live", action="store_true", help="Check live fdestories.com API parity")
    parser.add_argument("--record-state", action="store_true", help="Record current HEAD SHA to audit state file")
    parser.add_argument("--json", action="store_true", help="Output JSON report")
    args = parser.parse_args()

    if args.record_state and not (args.since_last or args.since_hours is not None or args.all or args.check_links or args.check_live):
        STATE_FILE.parent.mkdir(parents=True, exist_ok=True)
        sha = head_commit()
        payload = {"last_commit": sha, "recorded_at": datetime.now(timezone.utc).isoformat(timespec="seconds")}
        STATE_FILE.write_text(json.dumps(payload, indent=2) + "\n", "utf-8")
        print(json.dumps(payload) if args.json else f"Recorded editorial audit state: {sha}")
        return 0

    stories = load_stories()
    target_ids = None
    if args.since_last:
        since_commit = ""
        if STATE_FILE.is_file():
            try:
                since_commit = str(json.loads(STATE_FILE.read_text("utf-8")).get("last_commit", "")).strip()
            except (OSError, ValueError):
                since_commit = ""
        target_ids = changed_story_ids(ROOT, since_commit=since_commit) if since_commit else changed_story_ids(ROOT, since_hours=24)
        if target_ids is None:
            target_ids = set()
    elif args.since_hours is not None:
        target_ids = changed_story_ids(ROOT, since_hours=args.since_hours) or set()

    report = audit_stories(stories, target_ids=target_ids)
    link_ids = sorted(stories) if target_ids is None else sorted(sid for sid in target_ids if sid in stories)
    if args.check_links:
        dead, blocked = check_links(stories, link_ids)
        report["dead_links"] = dead
        report["blocked_info"] = blocked
    if args.check_live:
        report["live"] = check_live(len(stories))

    if args.record_state:
        STATE_FILE.parent.mkdir(parents=True, exist_ok=True)
        sha = head_commit()
        STATE_FILE.write_text(
            json.dumps({"last_commit": sha, "recorded_at": datetime.now(timezone.utc).isoformat(timespec="seconds")}, indent=2) + "\n",
            "utf-8",
        )
        report["recorded_commit"] = sha

    if args.json:
        print(json.dumps(report, indent=2))
    else:
        print(f"Editorial audit: checked {report['checked_count']} / {report['total_stories']} stories | flagged: {report['flagged_count']}")
        for item in report["flags"]:
            codes = "; ".join(f"{fl['code']}: {fl['detail']}" for fl in item["flags"])
            print(f"  [{item['tier']}] {item['id']} — {codes}")
        if args.check_links:
            print(f"Links: {len(report['dead_links'])} dead | {len(report['blocked_info'])} bot-protected (ignored)")
            for d in report["dead_links"]:
                print(f"  DEAD [{d['status']} {d['error']}] {d['id']} -> {d['url']}")
        if args.check_live:
            live = report["live"]
            print(f"Live API: ok={live['ok']} http={live['http']} live={live.get('live_count')} local={live['local_count']}")

    return 0


if __name__ == "__main__":
    sys.exit(main())
