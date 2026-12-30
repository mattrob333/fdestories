#!/usr/bin/env python3
"""Multi-platform treg.to FDE story harvester + deterministic prefilter + Mac Glimmer screener.

Reads credentials from FDE_TREG_CONFIG or ~/.treg/config.json.
Never prints, logs, or commits tokens. Stores spend ledger & run bundles strictly under .autopilot/.
Uses daily :free routes first and strictly enforces --max-budget.
"""
from __future__ import annotations

import argparse
import base64
import collections
import html
import json
import os
import re
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

SCRIPTS_DIR = Path(__file__).resolve().parent
if str(SCRIPTS_DIR) not in sys.path:
    sys.path.insert(0, str(SCRIPTS_DIR))

import autopilot_sync as ap_sync
import foundry_pipeline as fp
import sync_fde_jobs as jobs_mod
import validate_content as gate
from validate_content import ROOT, require

STATE = ROOT / ".autopilot"
LEDGER_PATH = STATE / "treg_stories_ledger.jsonl"
DEFAULT_OUT_DIR = STATE / "treg_foundry_run"
USER_AGENT = "fdestories-harvester/1.0 (+https://fdestories.com)"

REDDIT_QUERIES = [
    "RAG production failure postmortem",
    "AI agent failed production enterprise",
    "workflow succeeded did nothing broken",
    "LLM evaluation drift production",
    "legacy ERP CRM AI integration failed",
    "forward deployed engineer enterprise AI",
]
SERP_QUERIES = [
    ("hn", 'site:news.ycombinator.com "production" ("RAG" OR "AI agent") ("postmortem" OR "failed" OR "lessons learned")'),
    ("hn", 'site:news.ycombinator.com "forward deployed engineer" AI'),
    ("substack", 'site:substack.com ("AI agent" OR "RAG") ("postmortem" OR "production failure" OR "lessons learned")'),
    ("substack", 'site:substack.com "forward deployed engineer" enterprise AI'),
]
WEB_QUERIES = [
    '"engineering blog" ("AI agent" OR "LLM") postmortem production failure',
    '"lessons learned" deploying "AI agents" enterprise production',
    '"RAG" production failure chunking retrieval postmortem',
    'enterprise AI deployment "what went wrong" evaluation guardrails',
]
YOUTUBE_QUERIES = [
    "AI Engineer conference talk production failure postmortem",
    "forward deployed engineer enterprise AI lessons learned talk",
    "enterprise RAG agent evaluation production QCon Databricks",
]

BANNED_SUBREDDITS = {
    "chatgpt", "singularity", "openai", "artificial", "promptengineering",
    "midjourney", "stablediffusion", "sideproject", "entrepreneur", "marketing",
    "localllama", "chatgptcoding", "aitools", "saas", "cryptocurrency", "wallstreetbets",
}

LISTICLE_SPAM_RE = re.compile(
    r"(?i)(?:\btop\s+\d+\b|\bbest\s+\d+\b|\bultimate guide\b|\bcomplete guide\b|"
    r"\bhow to build\b|\bcomplete tutorial\b|\bstep[- ]by[- ]step tutorial\b|"
    r"\bbootcamp\b|\bcertification\b|\bcourse\b|\bpricing\b|\balternatives to\b|"
    r"\bcheatsheet\b|\bcheat sheet\b|\bsalary\b|\bwe['’]?re hiring\b|\bjob opening\b|"
    r"\bfor beginners\b|\b101\b|\bvs\.?\s+[a-z0-9]{2,}\b|\bprompt pack\b|"
    r"\bmake money\b|\bpassive income\b|\baffiliate\b|\bwebinar\b|\be-?book\b)"
)

PAYWALL_OR_BLOCK_RE = re.compile(
    r"(?i)(?:enable javascript and cookies|cf-browser-verification|just a moment\.\.\.|"
    r"checking your browser|access denied|403 forbidden|404 not found|page not found|"
    r"subscribe to continue reading|sign in to continue|please log in to view|"
    r"captcha|are you a robot)"
)

NON_STORY_HOSTS = {
    "reddit.com", "old.reddit.com", "x.com", "twitter.com",
    "linkedin.com", "facebook.com", "instagram.com", "tiktok.com",
    "g2.com", "capterra.com", "trustradius.com", "producthunt.com",
    "coursera.org", "udemy.com", "datacamp.com", "wikipedia.org",
    "amazon.com", "goodreads.com", "spotify.com", "podcasts.apple.com",
}


def today_utc_spend(ledger_path: Path = LEDGER_PATH, today_utc: str | None = None) -> float:
    """Sum billed cost_usd recorded in the ledger for today's UTC date."""
    path = Path(ledger_path)
    if not path.is_file():
        return 0.0
    day = today_utc or datetime.now(timezone.utc).strftime("%Y-%m-%d")
    total = 0.0
    for line in path.read_text(encoding="utf-8", errors="replace").splitlines():
        s = line.strip()
        if not s:
            continue
        try:
            rec = json.loads(s)
        except ValueError:
            continue
        if isinstance(rec, dict) and str(rec.get("at") or "").startswith(day):
            try:
                total += float(rec.get("cost_usd") or 0.0)
            except (TypeError, ValueError):
                continue
    return round(total, 6)


class StoryTregClient:
    """Free-first, budget-capped treg.to client with rolling UTC daily cap and zero secret leakage."""

    def __init__(
        self,
        cfg_path: Path,
        max_budget_usd: float = 0.05,
        daily_budget_usd: float | None = 0.05,
        free_only: bool = False,
        ledger_path: Path = LEDGER_PATH,
    ) -> None:
        cfg = json.loads(cfg_path.read_text(encoding="utf-8"))
        self.base_url = str(cfg.get("base_url") or "https://treg.to").rstrip("/")
        token = str(cfg.get("token") or "").strip()
        require(bool(token), "treg config missing token")
        self._token = token
        self.ledger_path = Path(ledger_path)
        self.max_budget = float(max_budget_usd)
        self.daily_budget = None if daily_budget_usd is None else float(daily_budget_usd)
        self.free_only = bool(free_only)
        self.prior_daily_spend = today_utc_spend(self.ledger_path)
        self.spend = 0.0
        self.calls: list[dict[str, Any]] = []
        self._free_exhausted: set[str] = set()
        self.last_tool_id: str | None = None
        self.budget_cap_reached = False

    def remaining_budget(self) -> float:
        rem_run = max(0.0, self.max_budget - self.spend)
        if self.daily_budget is None:
            return rem_run
        rem_day = max(0.0, self.daily_budget - (self.prior_daily_spend + self.spend))
        return min(rem_run, rem_day)

    def _log(self, rec: dict[str, Any]) -> None:
        self.calls.append(rec)
        self.ledger_path.parent.mkdir(parents=True, exist_ok=True)
        with self.ledger_path.open("a", encoding="utf-8") as fh:
            fh.write(json.dumps(rec, ensure_ascii=False) + "\n")

    def _execute_call(
        self,
        eff_tool: str,
        payload: dict[str, Any],
        est_usd: float,
        max_cost_usd: float,
        label: str,
        timeout: int,
    ) -> tuple[dict[str, Any] | None, int | None, str]:
        """Run one treg endpoint call. Retries once on transient :free busy/concurrency errors."""
        headers = {
            "X-Treg-Token": self._token,
            "Content-Type": "application/json",
            "Accept": "application/json",
            "User-Agent": USER_AGENT,
            "X-Treg-Route-Max-Cost": f"{max_cost_usd:.5f}",
        }
        is_free = eff_tool.endswith(":free")
        for attempt in range(2):
            req = urllib.request.Request(
                f"{self.base_url}/call/{eff_tool}",
                data=json.dumps(payload, ensure_ascii=False).encode("utf-8"),
                headers=headers,
                method="POST",
            )
            try:
                with urllib.request.urlopen(req, timeout=timeout) as resp:
                    raw_body = resp.read().decode("utf-8", errors="replace")
                    body = json.loads(raw_body) if raw_body.strip() else {}
                    cost = 0.0 if is_free else jobs_mod._extract_cost_usd(dict(resp.headers.items()), est_usd)
                    self.spend += cost
                    self.last_tool_id = eff_tool
                    self._log({
                        "at": datetime.now(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z"),
                        "tool_id": eff_tool,
                        "label": label[:100],
                        "status": resp.status,
                        "cost_usd": round(cost, 6),
                        "run_total_usd": round(self.spend, 6),
                        "daily_total_usd": round(self.prior_daily_spend + self.spend, 6),
                    })
                    return body, resp.status, ""
            except urllib.error.HTTPError as exc:
                err_txt = exc.read().decode("utf-8", errors="replace")[:300]
                err_low = err_txt.lower()
                if attempt == 0 and exc.code == 503 and "sponsored_unavailable" in err_low:
                    time.sleep(6)
                    continue
                if attempt == 0 and exc.code == 429 and ("one at a time" in err_low or "concurrency" in err_low):
                    time.sleep(5)
                    continue
                self._log({
                    "at": datetime.now(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z"),
                    "tool_id": eff_tool,
                    "label": label[:100],
                    "status": exc.code,
                    "error": err_txt[:160],
                    "cost_usd": 0.0,
                    "run_total_usd": round(self.spend, 6),
                    "daily_total_usd": round(self.prior_daily_spend + self.spend, 6),
                })
                return None, exc.code, err_txt
        return None, 500, "unexpected retry exit"

    def post(
        self,
        tool_id: str,
        payload: dict[str, Any],
        est_usd: float = 0.001,
        max_cost_usd: float = 0.005,
        label: str = "",
        timeout: int = 45,
    ) -> dict[str, Any]:
        base_id = tool_id[:-5] if tool_id.endswith(":free") else tool_id
        # 1. Always try :free first unless this base tool already exhausted its free window in this run.
        if base_id not in self._free_exhausted:
            body, code, err_txt = self._execute_call(f"{base_id}:free", payload, 0.0, max_cost_usd, label, timeout)
            if body is not None:
                return body
            err_low = err_txt.lower()
            if code in (429, 503):
                if (
                    "used its free calls" in err_low
                    or "paused until" in err_low
                    or '"limit_scope":"hour"' in err_low
                    or '"limit_scope": "hour"' in err_low
                    or '"limit_scope":"day"' in err_low
                    or '"limit_scope": "day"' in err_low
                ):
                    self._free_exhausted.add(base_id)
                if self.free_only:
                    raise RuntimeError(f"treg {base_id}:free HTTP {code}: {err_txt}")
            else:
                raise RuntimeError(f"treg {base_id}:free HTTP {code}: {err_txt}")
        elif self.free_only:
            raise RuntimeError(f"treg {base_id}:free quota exhausted and free_only=True")

        # 2. Paid fallback strictly bounded by remaining daily & per-run budget.
        eff_est = float(est_usd) if float(est_usd) > 0 else 0.001
        rem = self.remaining_budget()
        if rem + 1e-9 < eff_est:
            self.budget_cap_reached = True
            cap_val = self.daily_budget if self.daily_budget is not None else self.max_budget
            raise jobs_mod.BudgetExceededError(
                f"Daily/run budget cap reached before {base_id}: today=${self.prior_daily_spend + self.spend:.5f} est=${eff_est:.5f} daily_cap=${cap_val:.2f}"
            )
        eff_max_cost = round(min(float(max_cost_usd), rem), 5)
        body, code, err_txt = self._execute_call(base_id, payload, eff_est, eff_max_cost, label, timeout)
        if body is not None:
            return body
        raise RuntimeError(f"treg {base_id} HTTP {code}: {err_txt}")


def parse_duration_seconds(raw: Any) -> int | None:
    if isinstance(raw, (int, float)):
        return int(raw)
    s = str(raw or "").strip()
    if not s:
        return None
    if re.fullmatch(r"\d+", s):
        return int(s)
    parts = s.split(":")
    if all(p.isdigit() for p in parts) and 2 <= len(parts) <= 3:
        nums = [int(p) for p in parts]
        if len(nums) == 2:
            return nums[0] * 60 + nums[1]
        return nums[0] * 3600 + nums[1] * 60 + nums[2]
    m_min = re.search(r"(\d+)\s*m", s, re.I)
    if m_min:
        return int(m_min.group(1)) * 60
    return None


def strip_html(raw: str) -> str:
    txt = re.sub(r"(?is)<(?:script|style|noscript|svg|nav|footer)[^>]*>.*?</(?:script|style|noscript|svg|nav|footer)>", " ", raw)
    txt = re.sub(r"<[^>]+>", " ", txt)
    txt = html.unescape(txt)
    return re.sub(r"\s+", " ", txt).strip()


def clean_vtt(vtt_text: str) -> str:
    lines = []
    seen = set()
    for ln in vtt_text.splitlines():
        s = ln.strip()
        if not s or s.startswith(("WEBVTT", "Kind:", "Language:", "NOTE")) or "-->" in s or s.isdigit():
            continue
        s = re.sub(r"<[^>]+>", "", s)
        s = html.unescape(s).strip()
        if s and s not in seen:
            seen.add(s)
            lines.append(s)
    return re.sub(r"\s+", " ", " ".join(lines)).strip()


def load_existing_titles(root: Path = ROOT) -> list[str]:
    titles: list[str] = []
    for p in sorted((root / "content" / "stories").glob("*.md")):
        try:
            f, _ = gate.parse(p.read_text("utf-8-sig"))
            if f.get("title"):
                titles.append(str(f["title"]))
        except Exception:
            continue
    return titles


def is_junk_title(title: str) -> str | None:
    t = str(title or "").strip()
    if len(t) < 16:
        return "title too short (<16 chars)"
    if LISTICLE_SPAM_RE.search(t):
        return "listicle/tutorial/promo title"
    return None


def metadata_prefilter(
    cand: dict[str, Any],
    existing_ids: set[str],
    existing_titles: list[str],
    run_seen_urls: set[str],
) -> tuple[bool, str]:
    url = str(cand.get("url") or "").strip()
    title = str(cand.get("title") or "").strip()
    platform = str(cand.get("platform") or "").strip().lower()
    if not url.startswith("https://"):
        return False, "missing or non-https url"
    try:
        canon = gate.canonical(url)
    except ValueError as exc:
        return False, f"invalid url: {exc}"
    if canon in existing_ids:
        return False, "duplicate of existing/removed story"
    if canon in run_seen_urls:
        return False, "duplicate within harvest run"

    url_low = url.lower()
    if any(sid in url_low for sid in ap_sync.BANNED_SHOW_IDS):
        return False, "banned synthetic podcast show"
    if any(sub in url_low for sub in ap_sync.BANNED_URL_SUBSTRINGS):
        return False, "banned journal/source substring"

    host = (urllib.parse.urlsplit(url).hostname or "").lower().removeprefix("www.")
    if host in fp.WRAPPER_HOSTS:
        return False, f"wrapper host ({host})"
    if any(host == bh or host.endswith("." + bh) for bh in ap_sync.BANNED_HOSTS):
        return False, f"banned host ({host})"

    if platform == "reddit":
        sub = str(cand.get("subreddit") or "").strip().lower()
        if sub in BANNED_SUBREDDITS:
            return False, f"banned consumer/promo subreddit (r/{sub})"
        score = int(cand.get("score") or 0)
        comments = int(cand.get("comments") or 0)
        if score < 5 or comments < 3:
            return False, f"low reddit signal (score={score}, comments={comments})"
    elif platform == "youtube":
        dur = cand.get("duration_sec")
        if dur is not None and dur < 300:
            return False, f"short youtube clip (<5 min: {dur}s)"
        if dur is not None and dur > 7200:
            return False, f"oversized livestream (>2h: {dur}s)"
    elif platform in ("web", "substack"):
        if host == "google.com" or host.endswith(".google.com"):
            return False, "google redirect wrapper url"
        if host in NON_STORY_HOSTS or any(host.endswith("." + nh) for nh in NON_STORY_HOSTS):
            return False, f"non-article host ({host})"
        if host == "substack.com" or host.endswith(".substack.com"):
            path_low = urllib.parse.urlsplit(url).path.lower()
            if path_low.startswith("/@") or "/note/" in path_low or "/p/" not in path_low:
                return False, "substack non-article (note/profile)"

    if fp.SYNTHETIC_PATTERNS.search(title):
        return False, "synthetic narrative title"
    junk = is_junk_title(title)
    if junk:
        return False, junk
    if ap_sync.is_near_duplicate_title(title, existing_titles):
        return False, "near-duplicate title of existing story"

    run_seen_urls.add(canon)
    return True, canon


def normalize_reddit_rows(body: dict[str, Any], query: str) -> list[dict[str, Any]]:
    posts = (body.get("output") or {}).get("posts") or []
    out = []
    for p in posts:
        if not isinstance(p, dict):
            continue
        url = str(p.get("url") or "").strip()
        if url.startswith("/r/"):
            url = "https://www.reddit.com" + url
        sub = str(p.get("subreddit") or "").strip()
        created = str(p.get("created") or "")[:10]
        if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", created):
            created = "unknown"
        out.append({
            "platform": "reddit",
            "query": query,
            "url": url,
            "title": str(p.get("title") or "").strip(),
            "author": f"u/{p.get('author')}" if p.get("author") else "unknown",
            "organization": f"r/{sub}" if sub else "Reddit",
            "subreddit": sub,
            "date": created,
            "score": int(p.get("score") or 0),
            "comments": int(p.get("comments") or 0),
            "snippet": str(p.get("text") or "").strip()[:800],
            "source_type": "community-discussion",
        })
    return out


def normalize_search_rows(body: dict[str, Any], platform: str, query: str) -> list[dict[str, Any]]:
    rows = (body.get("output") or {}).get("results") or (body.get("output") or {}).get("organic") or []
    out = []
    for r in rows:
        if not isinstance(r, dict):
            continue
        url = str(r.get("url") or r.get("link") or "").strip()
        title = str(r.get("title") or "").strip()
        snippet = str(r.get("snippet") or r.get("description") or "").strip()
        host = (urllib.parse.urlsplit(url).hostname or "").lower().removeprefix("www.")
        org = host.split(".")[0].capitalize() if host else "Unknown"
        if "news.ycombinator.com" in host:
            plat = "hn"
            org = "Hacker News"
        elif host.endswith("substack.com"):
            plat = "substack"
            org = host.removesuffix(".substack.com").replace("-", " ").title()
        else:
            plat = platform
        out.append({
            "platform": plat,
            "query": query,
            "url": url,
            "title": title,
            "author": str(r.get("author") or "unknown").strip() or "unknown",
            "organization": org,
            "date": str(r.get("date") or "unknown")[:10] if re.match(r"^\d{4}-\d{2}-\d{2}", str(r.get("date") or "")) else "unknown",
            "snippet": snippet[:800],
            "source_type": "community-discussion" if plat == "hn" else "engineering-blog",
        })
    return out


def normalize_youtube_rows(body: dict[str, Any], query: str) -> list[dict[str, Any]]:
    vids = (body.get("output") or {}).get("videos") or []
    out = []
    for v in vids:
        if not isinstance(v, dict):
            continue
        url = str(v.get("url") or v.get("link") or "").strip()
        if not url and v.get("id"):
            url = f"https://www.youtube.com/watch?v={v['id']}"
        chan = str(v.get("channel") or v.get("author") or (v.get("channel_info") or {}).get("name") or "").strip()
        dur = parse_duration_seconds(v.get("duration") or v.get("duration_seconds") or v.get("length"))
        out.append({
            "platform": "youtube",
            "query": query,
            "url": url,
            "title": str(v.get("title") or "").strip(),
            "author": chan or "unknown",
            "organization": chan or "YouTube",
            "date": "unknown",
            "duration_sec": dur,
            "snippet": str(v.get("description") or "").strip()[:600],
            "source_type": "interview-podcast",
        })
    return out


def extract_reddit_text(client: StoryTregClient, cand: dict[str, Any]) -> tuple[str, str]:
    body = client.post(
        "crawl4ai.reddit.post.comments",
        {"url": cand["url"], "limit": 20, "sort": "top"},
        est_usd=0.0010,
        max_cost_usd=0.005,
        label=f"reddit_comments:{cand['url'][:60]}",
    )
    served_via = client.last_tool_id or "crawl4ai.reddit.post.comments"
    data = body.get("data") or body.get("output") or body
    post_info = data.get("post") if isinstance(data, dict) else {}
    selftext = ""
    if isinstance(post_info, dict):
        selftext = str(post_info.get("selftext") or post_info.get("text") or "").strip()
        if post_info.get("author") and cand.get("author") == "unknown":
            cand["author"] = f"u/{post_info['author']}"
    if not selftext:
        selftext = str(cand.get("snippet") or "").strip()

    comments = []
    if isinstance(body.get("rows"), list):
        comments = body["rows"]
    elif isinstance(data, dict) and isinstance(data.get("comments"), list):
        comments = data["comments"]
    elif isinstance(body.get("raw"), dict) and isinstance(body["raw"].get("comments"), list):
        comments = body["raw"]["comments"]
    parts = [f"TITLE: {cand['title']}"]
    if selftext:
        parts.append(f"POST: {selftext}")
    kept_comments = 0
    for c in comments:
        if not isinstance(c, dict):
            continue
        au = str(c.get("author") or "anon").strip()
        if au.lower() in ("automoderator", "bot"):
            continue
        txt = str(c.get("body") or c.get("text") or "").strip()
        if len(txt) < 60 or txt in ("[deleted]", "[removed]"):
            continue
        sc = c.get("score", 0)
        parts.append(f"COMMENT (score {sc}, u/{au}): {txt[:900]}")
        kept_comments += 1
        if kept_comments >= 12:
            break
    full = "\n\n".join(parts)
    return full, served_via


def fetch_hn_item(item_id: str, timeout: int = 12) -> dict[str, Any]:
    req = urllib.request.Request(
        f"https://hacker-news.firebaseio.com/v0/item/{item_id}.json",
        headers={"User-Agent": USER_AGENT},
    )
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return json.loads(resp.read().decode("utf-8", errors="replace")) or {}


def extract_hn_text(cand: dict[str, Any]) -> tuple[str, str]:
    m = re.search(r"[?&]id=(\d+)", cand["url"])
    if not m:
        return "", "hn_missing_id"
    item = fetch_hn_item(m.group(1))
    if not item:
        return "", "hn_empty"
    if item.get("by"):
        cand["author"] = str(item["by"])
    if item.get("time"):
        cand["date"] = datetime.fromtimestamp(int(item["time"]), tz=timezone.utc).strftime("%Y-%m-%d")
    linked = str(item.get("url") or "").strip()
    parts = [f"TITLE: {item.get('title') or cand['title']}"]
    if linked:
        parts.append(f"LINKED_ARTICLE: {linked}")
        cand["linked_url"] = linked
    if item.get("text"):
        parts.append("POST: " + strip_html(str(item["text"])))
    kids = (item.get("kids") or [])[:12]
    kept = 0
    for kid in kids:
        try:
            kobj = fetch_hn_item(str(kid), timeout=8)
            txt = strip_html(str(kobj.get("text") or ""))
            if len(txt) < 60:
                continue
            parts.append(f"COMMENT ({kobj.get('by') or 'anon'}): {txt[:900]}")
            kept += 1
            if kept >= 8:
                break
        except Exception:
            continue
    return "\n\n".join(parts), "hn_firebase_api"


def extract_web_text(client: StoryTregClient, cand: dict[str, Any]) -> tuple[str, str]:
    if not client.budget_cap_reached:
        try:
            body = client.post(
                "treg.web.extract",
                {"url": cand["url"]},
                est_usd=0.0008,
                max_cost_usd=0.005,
                label=f"web_extract:{cand['url'][:60]}",
            )
            served_via = client.last_tool_id or "treg.web.extract"
            pages = (body.get("output") or {}).get("pages") or []
            if pages and isinstance(pages[0], dict):
                pg = pages[0]
                txt = str(pg.get("markdown") or pg.get("content") or pg.get("text") or "").strip()
                if pg.get("author") and cand.get("author") == "unknown":
                    cand["author"] = str(pg["author"]).strip()
                if len(txt) >= 350:
                    return txt[:12000], served_via
        except Exception:
            pass
    # Lightweight direct HTTPS fallback if non-blocked or daily budget cap reached
    try:
        req = urllib.request.Request(cand["url"], headers={"User-Agent": "Mozilla/5.0 (compatible; FDEStoriesHarvester/1.0)"})
        with urllib.request.urlopen(req, timeout=15) as resp:
            ctype = (resp.headers.get("Content-Type") or "").lower()
            if "text/html" in ctype or "text/plain" in ctype or "markdown" in ctype:
                raw = resp.read(250_000).decode("utf-8", errors="replace")
                txt = strip_html(raw)
                return txt[:12000], "direct_http"
    except Exception:
        pass
    return "", "extract_failed"


def extract_youtube_text(cand: dict[str, Any]) -> tuple[str, str]:
    with tempfile.TemporaryDirectory() as tmp:
        out_tmpl = str(Path(tmp) / "vid.%(ext)s")
        cmd = [
            "yt-dlp",
            "--no-playlist",
            "--skip-download",
            "--write-sub",
            "--write-auto-sub",
            "--sub-lang", "en.*,en",
            "--sub-format", "vtt",
            "-o", out_tmpl,
            cand["url"],
        ]
        try:
            subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, timeout=60, check=False)
        except Exception:
            return "", "yt_dlp_failed"
        vtts = sorted(Path(tmp).glob("*.vtt"))
        if not vtts:
            return "", "no_captions"
        txt = clean_vtt(vtts[0].read_text(encoding="utf-8", errors="replace"))
        return txt[:12000], "yt_dlp_captions"


def final_text_check(cand: dict[str, Any], raw_text: str) -> tuple[bool, str]:
    txt = str(raw_text or "").strip()
    if len(txt) < 400:
        return False, f"insufficient extracted text ({len(txt)} chars < 400)"
    head = txt[:1500]
    if PAYWALL_OR_BLOCK_RE.search(head) and len(txt) < 2500:
        return False, "paywall/login/bot-check wall detected"
    if fp.SYNTHETIC_PATTERNS.search(f"{cand.get('title','')}\n{txt[:4000]}"):
        return False, "synthetic or composite narrative detected"
    ok, reason = fp.prefilter_candidate(
        {
            "url": cand["url"],
            "title": cand["title"],
            "organization": cand.get("organization", ""),
            "raw_text": txt,
        },
        set(),
        verify_http=False,
    )
    if not ok:
        return False, reason
    return True, "ok"


def screen_candidates_mac_glimmer(
    candidates: list[dict[str, Any]],
    mac_host: str = "mattroberson@192.168.50.163",
    mac_key: Path | None = None,
    model: str = "muse-glimmer-1.5:latest",
) -> list[dict[str, Any]]:
    """Run Muse Glimmer 1.5 sequentially over SSH (strictly 1 local Ollama model active)."""
    key = mac_key or (Path.home() / ".ssh" / "mac_t3")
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
    results = []
    for i, cand in enumerate(candidates, 1):
        prompt = fp.build_glimmer_screen_prompt(cand)
        payload = json.dumps({"model": model, "prompt": prompt}, ensure_ascii=False)
        cmd = [
            "ssh", "-i", str(key),
            "-o", "IdentitiesOnly=yes",
            "-o", "BatchMode=yes",
            "-o", "ConnectTimeout=10",
            "-o", "StrictHostKeyChecking=yes",
            mac_host,
            f"python3 -c \"import base64;exec(base64.b64decode('{b64_script}'))\"",
        ]
        print(f"  [Glimmer {i}/{len(candidates)}] {cand['platform']}: {cand['title'][:70]}", flush=True)
        try:
            proc = subprocess.run(
                cmd,
                input=payload.encode("utf-8"),
                stdout=subprocess.PIPE,
                stderr=subprocess.PIPE,
                timeout=210,
                check=False,
            )
            if proc.returncode != 0:
                err = proc.stderr.decode("utf-8", errors="replace")[:240]
                results.append({**cand, "glimmer_status": "error", "glimmer_decision": "reject", "glimmer_reason": f"ssh/ollama error: {err}"})
                continue
            raw_json = proc.stdout.decode("utf-8", errors="replace").strip()
            parsed = json.loads(raw_json)
            dec = str(parsed.get("decision") or "").lower().strip()
            if dec not in fp.ALLOWED_DECISIONS:
                dec = "borderline"
            results.append({
                **cand,
                "glimmer_status": "ok",
                "glimmer_decision": dec,
                "glimmer_reason": str(parsed.get("reason") or "")[:240],
                "glimmer_screen": parsed,
            })
            print(f"    -> {dec.upper()}: {str(parsed.get('reason') or '')[:110]}", flush=True)
        except Exception as exc:
            results.append({**cand, "glimmer_status": "error", "glimmer_decision": "reject", "glimmer_reason": f"exception: {exc}"})
            print(f"    -> ERROR: {exc}", flush=True)
    return results


def choose_extraction_batch(passed_meta: list[dict[str, Any]], max_extract: int) -> list[dict[str, Any]]:
    """Round-robin pick across platforms so Reddit, HN, Substack, Web, and YouTube all get fair shots."""
    by_plat: dict[str, list[dict[str, Any]]] = collections.defaultdict(list)
    for c in passed_meta:
        by_plat[c["platform"]].append(c)
    for plist in by_plat.values():
        plist.sort(key=lambda x: (-(int(x.get("comments") or 0) + int(x.get("score") or 0)), x.get("title", "")))
    order = ["reddit", "hn", "substack", "web", "youtube"]
    keys = [k for k in order if k in by_plat] + [k for k in by_plat if k not in order]
    selected: list[dict[str, Any]] = []
    idx = 0
    while len(selected) < max_extract:
        added = False
        for k in keys:
            if idx < len(by_plat[k]):
                selected.append(by_plat[k][idx])
                added = True
                if len(selected) >= max_extract:
                    break
        if not added:
            break
        idx += 1
    return selected


def run_harvest(
    cfg_path: Path,
    out_dir: Path,
    max_budget: float = 0.05,
    daily_budget: float = 0.05,
    max_extract: int = 24,
    free_only: bool = False,
    screen_mac: bool = False,
    max_age_hours: float = 0.0,
    ledger_path: Path = LEDGER_PATH,
) -> dict[str, Any]:
    out_dir.mkdir(parents=True, exist_ok=True)
    harvest_file = out_dir / "01_harvest_raw.json"
    if max_age_hours > 0 and harvest_file.is_file():
        age_sec = time.time() - harvest_file.stat().st_mtime
        if age_sec < max_age_hours * 3600.0:
            return {
                "status": "fresh_skip",
                "out_dir": str(out_dir),
                "age_hours": round(age_sec / 3600.0, 2),
                "daily_spend_usd": round(today_utc_spend(ledger_path), 6),
                "daily_budget_usd": daily_budget,
            }
    client = StoryTregClient(
        cfg_path,
        max_budget_usd=max_budget,
        daily_budget_usd=daily_budget,
        free_only=free_only,
        ledger_path=ledger_path,
    )
    existing_ids = fp.load_existing_identities(ROOT)
    existing_titles = load_existing_titles(ROOT)

    raw_rows: list[dict[str, Any]] = []
    query_errors: list[str] = []
    budget_cap_reached = False

    print("Stage 1A: Searching Reddit, HN, Substack, Web, YouTube via treg (:free first)...", flush=True)
    for q in REDDIT_QUERIES:
        if budget_cap_reached:
            break
        try:
            body = client.post("treg.reddit.search.posts", {"q": q}, est_usd=0.0012, max_cost_usd=0.005, label=f"reddit:{q}")
            raw_rows.extend(normalize_reddit_rows(body, q))
        except jobs_mod.BudgetExceededError as exc:
            query_errors.append(f"reddit[{q}]: {exc}")
            budget_cap_reached = True
        except Exception as exc:
            query_errors.append(f"reddit[{q}]: {exc}")
        time.sleep(1.5)
    for plat, q in SERP_QUERIES:
        if budget_cap_reached:
            break
        try:
            body = client.post("treg.google.serp.organic", {"q": q, "limit": 10}, est_usd=0.0010, max_cost_usd=0.005, label=f"{plat}:{q[:50]}")
            raw_rows.extend(normalize_search_rows(body, plat, q))
        except jobs_mod.BudgetExceededError as exc:
            query_errors.append(f"{plat}[{q}]: {exc}")
            budget_cap_reached = True
        except Exception as exc:
            query_errors.append(f"{plat}[{q}]: {exc}")
    for q in WEB_QUERIES:
        if budget_cap_reached:
            break
        try:
            body = client.post("treg.web.search", {"q": q, "limit": 10}, est_usd=0.0015, max_cost_usd=0.005, label=f"web:{q[:50]}")
            raw_rows.extend(normalize_search_rows(body, "web", q))
        except jobs_mod.BudgetExceededError as exc:
            query_errors.append(f"web[{q}]: {exc}")
            budget_cap_reached = True
        except Exception as exc:
            query_errors.append(f"web[{q}]: {exc}")
    for q in YOUTUBE_QUERIES:
        if budget_cap_reached:
            break
        try:
            body = client.post("treg.youtube.search.videos", {"q": q}, est_usd=0.0011, max_cost_usd=0.005, label=f"yt:{q[:50]}")
            raw_rows.extend(normalize_youtube_rows(body, q))
        except jobs_mod.BudgetExceededError as exc:
            query_errors.append(f"youtube[{q}]: {exc}")
            budget_cap_reached = True
        except Exception as exc:
            query_errors.append(f"youtube[{q}]: {exc}")

    raw_by_plat = dict(collections.Counter(r["platform"] for r in raw_rows))
    meta_passed: list[dict[str, Any]] = []
    meta_rejected: list[dict[str, Any]] = []
    meta_reasons: collections.Counter[str] = collections.Counter()
    run_seen: set[str] = set()
    for r in raw_rows:
        ok, info = metadata_prefilter(r, existing_ids, existing_titles, run_seen)
        if ok:
            meta_passed.append({**r, "canonical_url": info})
        else:
            meta_reasons[info.split(" (")[0]] += 1
            meta_rejected.append({"platform": r["platform"], "url": r["url"], "title": r["title"], "reason": info})

    to_extract = choose_extraction_batch(meta_passed, max_extract)
    print(f"Discovered {len(raw_rows)} raw ({raw_by_plat}) -> {len(meta_passed)} passed metadata -> extracting {len(to_extract)} balanced across platforms.", flush=True)

    extracted_ok: list[dict[str, Any]] = []
    extract_rejected: list[dict[str, Any]] = []
    extract_reasons: collections.Counter[str] = collections.Counter()
    for i, cand in enumerate(to_extract, 1):
        plat = cand["platform"]
        print(f"  [Extract {i}/{len(to_extract)}] {plat}: {cand['title'][:65]}", flush=True)
        try:
            if plat == "reddit":
                if client.budget_cap_reached:
                    txt, via = "", "budget_cap_reached"
                else:
                    time.sleep(1.2)
                    txt, via = extract_reddit_text(client, cand)
            elif plat == "hn":
                txt, via = extract_hn_text(cand)
            elif plat == "youtube":
                txt, via = extract_youtube_text(cand)
            else:
                txt, via = extract_web_text(client, cand)
        except jobs_mod.BudgetExceededError as exc:
            budget_cap_reached = True
            query_errors.append(f"extract[{plat}]: {exc}")
            txt, via = "", "budget_cap_reached"
        except Exception as exc:
            txt, via = "", f"error:{exc}"
        if client.budget_cap_reached:
            budget_cap_reached = True

        ok, reason = final_text_check(cand, txt)
        if not ok:
            extract_reasons[reason.split(" (")[0]] += 1
            extract_rejected.append({"platform": plat, "url": cand["url"], "title": cand["title"], "via": via, "reason": reason})
            continue
        extracted_ok.append({**cand, "raw_text": txt, "extracted_via": via, "raw_text_chars": len(txt)})

    harvest_summary = {
        "generated_at": datetime.now(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z"),
        "treg_spend_usd": round(client.spend, 6),
        "treg_daily_spend_usd": round(client.prior_daily_spend + client.spend, 6),
        "treg_daily_budget_usd": daily_budget,
        "budget_cap_reached": budget_cap_reached,
        "treg_calls": len(client.calls),
        "query_errors": query_errors,
        "raw_total": len(raw_rows),
        "raw_by_platform": raw_by_plat,
        "meta_passed_total": len(meta_passed),
        "meta_passed_by_platform": dict(collections.Counter(c["platform"] for c in meta_passed)),
        "meta_rejected_total": len(meta_rejected),
        "meta_reject_reasons": dict(meta_reasons.most_common()),
        "attempted_extract": len(to_extract),
        "extracted_passed_total": len(extracted_ok),
        "extracted_passed_by_platform": dict(collections.Counter(c["platform"] for c in extracted_ok)),
        "extract_rejected_total": len(extract_rejected),
        "extract_reject_reasons": dict(extract_reasons.most_common()),
    }
    (out_dir / "01_harvest_raw.json").write_text(
        json.dumps({"summary": harvest_summary, "meta_rejected": meta_rejected, "extract_rejected": extract_rejected}, indent=2, ensure_ascii=False) + "\n",
        encoding="utf-8",
    )
    (out_dir / "02_prefiltered_candidates.json").write_text(
        json.dumps({"summary": harvest_summary, "candidates": extracted_ok}, indent=2, ensure_ascii=False) + "\n",
        encoding="utf-8",
    )

    if screen_mac and extracted_ok:
        print(f"Stage 2: Screening {len(extracted_ok)} clean candidates on Mac Studio Muse Glimmer 1.5...", flush=True)
        screened = screen_candidates_mac_glimmer(extracted_ok)
        counts = dict(collections.Counter(s["glimmer_decision"] for s in screened))
        harvest_summary["glimmer_counts"] = counts
        (out_dir / "03_glimmer_screened.json").write_text(
            json.dumps({"summary": harvest_summary, "screened": screened}, indent=2, ensure_ascii=False) + "\n",
            encoding="utf-8",
        )

    return harvest_summary


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--daily-budget", type=float, default=0.05)
    parser.add_argument("--max-budget", type=float, default=0.05)
    parser.add_argument("--max-extract", type=int, default=24)
    parser.add_argument("--max-age-hours", type=float, default=0.0)
    parser.add_argument("--free-only", action="store_true", default=False, help="Disable paid fallback when :free quota is exhausted")
    parser.add_argument("--allow-paid", action="store_true", default=False, help="Deprecated compatibility flag; paid fallback is enabled unless --free-only is set")
    parser.add_argument("--screen-mac", action="store_true", help="Run Stage 2 sequentially on Mac Studio Muse Glimmer 1.5")
    parser.add_argument("--out", type=Path, default=DEFAULT_OUT_DIR)
    args = parser.parse_args(argv)

    cfg = jobs_mod.treg_config_path()
    require(cfg.is_file(), f"treg config not found at {cfg}")
    summary = run_harvest(
        cfg_path=cfg,
        out_dir=args.out,
        max_budget=args.max_budget,
        daily_budget=args.daily_budget,
        max_extract=args.max_extract,
        free_only=args.free_only,
        screen_mac=args.screen_mac,
        max_age_hours=args.max_age_hours,
    )
    print(json.dumps(summary, indent=2))
    return 0


if __name__ == "__main__":
    sys.exit(main())
