#!/usr/bin/env python3
"""Sync recent Forward-Deployed Engineer job postings via treg.to.

Reads credentials from FDE_TREG_CONFIG or ~/.treg/config.json. Never prints,
logs, or commits tokens. Stores spend ledger strictly under .autopilot/.
"""
from __future__ import annotations

import argparse
import concurrent.futures
import hashlib
import html
import json
import os
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from datetime import date, datetime, timedelta, timezone
from pathlib import Path
from typing import Any

import validate_content as gate
from validate_content import ROOT, require

STATE = ROOT / ".autopilot"
LEDGER_PATH = STATE / "treg_jobs_ledger.jsonl"
JOBS_CONTENT = "content/jobs.json"
JOBS_PUBLIC = "public/api/jobs.json"

USER_AGENT = "fdestories-jobs-sync/1.0 (+https://fdestories.com/jobs)"
DIRECT_ATS_HOSTS = {
    "ashbyhq.com": "ashby",
    "greenhouse.io": "greenhouse",
    "lever.co": "lever",
    "myworkdayjobs.com": "workday",
    "smartrecruiters.com": "smartrecruiters",
    "workable.com": "workable",
    "rippling.com": "rippling",
    "bamboohr.com": "bamboohr",
    "gem.com": "gem",
    "icims.com": "icims",
}
DIRECT_ATS_NAMES = set(DIRECT_ATS_HOSTS.values()) | {"direct"}
AGGREGATOR_HOSTS = {
    "linkedin.com": "linkedin",
    "indeed.com": "indeed",
    "glassdoor.com": "glassdoor",
    "ziprecruiter.com": "ziprecruiter",
    "wellfound.com": "wellfound",
    "remoteok.com": "remoteok",
    "weworkremotely.com": "weworkremotely",
}
TRACKING_PARAMS = {
    "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content",
    "ref", "refid", "trackingid", "trk", "gh_src", "lever-source",
    "fbclid", "gclid", "mc_cid", "mc_eid", "source", "src",
}
RECRUITER_NOISE_TERMS = (
    "underdog:", "fonzi ai", "cybercoders", "robert half", "insight global",
    "jobot", "motion recruitment", "harnham", "dice", "staffing", "recruiting",
)
BAD_FDE_TERMS = re.compile(
    r"\b(?:front desk|field dental|full disk encryption|flight data|food delivery|federal deposit)\b",
    re.I,
)
FDE_FULL_RE = re.compile(r"\bforward[- ]deployed\b", re.I)
FDE_ABBR_RE = re.compile(r"\bfde\b", re.I)
FDE_ROLE_HINT_RE = re.compile(
    r"\b(?:engineer|ai|ml|software|solutions|architect|data|technical|deployment|scientist|developer)\b",
    re.I,
)
CLOSED_MARKERS = (
    "job not found",
    "no longer accepting applications",
    "this job has been closed",
    "position has been filled",
    "sorry, this job is closed",
)
ATS_CHECK_HOSTS = ("greenhouse.io", "lever.co", "ashbyhq.com", "workable.com")
COUNTRY_MAP = {
    "united states": "US", "usa": "US", "u.s.": "US", "u.s.a.": "US",
    "united kingdom": "GB", "uk": "GB", "england": "GB", "scotland": "GB",
    "canada": "CA", "germany": "DE", "france": "FR", "netherlands": "NL",
    "spain": "ES", "italy": "IT", "ireland": "IE", "switzerland": "CH",
    "sweden": "SE", "norway": "NO", "denmark": "DK", "poland": "PL",
    "australia": "AU", "singapore": "SG", "india": "IN", "japan": "JP",
    "israel": "IL", "brazil": "BR", "mexico": "MX", "austria": "AT",
    "belgium": "BE", "portugal": "PT", "finland": "FI", "uae": "AE",
}
US_STATES = {
    "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE", "FL", "GA", "HI", "ID",
    "IL", "IN", "IA", "KS", "KY", "LA", "ME", "MD", "MA", "MI", "MN", "MS",
    "MO", "MT", "NE", "NV", "NH", "NJ", "NM", "NY", "NC", "ND", "OH", "OK",
    "OR", "PA", "RI", "SC", "SD", "TN", "TX", "UT", "VT", "VA", "WA", "WV",
    "WI", "WY", "DC",
}


class BudgetExceededError(RuntimeError):
    """Raised before making a call that would exceed --max-budget."""


def treg_config_path() -> Path:
    override = os.environ.get("FDE_TREG_CONFIG", "").strip()
    return Path(override) if override else (Path.home() / ".treg" / "config.json")


def is_fde_role(title: str) -> bool:
    t = " ".join(str(title or "").split()).strip()
    if not t or BAD_FDE_TERMS.search(t):
        return False
    if FDE_FULL_RE.search(t):
        return True
    if FDE_ABBR_RE.search(t) and FDE_ROLE_HINT_RE.search(t):
        return True
    return False


def is_recruiter_noise(company: str, recruiter_agency: bool = False) -> bool:
    if recruiter_agency:
        return True
    c = " ".join(str(company or "").split()).strip()
    if not c:
        return True
    if len(c) > 60 and ":" in c:
        return True
    low = c.lower()
    return any(term in low for term in RECRUITER_NOISE_TERMS)


def strip_text(raw: Any, max_len: int = 160) -> str:
    s = html.unescape(str(raw or ""))
    s = re.sub(r"<[^>]+>", " ", s)
    s = re.sub(r"[\x00-\x1f\x7f\u202a-\u202e\u2066-\u2069]", " ", s)
    s = " ".join(s.split()).strip()
    if len(s) > max_len:
        s = s[:max_len].rsplit(" ", 1)[0].strip()
    return s


def clean_apply_url(raw_url: str) -> str:
    u = str(raw_url or "").strip()
    if not u:
        return ""
    if u.startswith("http://"):
        u = "https://" + u[7:]
    if not u.startswith("https://"):
        return ""
    try:
        p = urllib.parse.urlsplit(u)
        host = (p.hostname or "").lower()
        if not host or "." not in host or p.username or p.password:
            return ""
        kept = []
        for k, v in urllib.parse.parse_qsl(p.query, keep_blank_values=False):
            kl = k.lower()
            if kl.startswith("utm_") or kl in TRACKING_PARAMS:
                continue
            kept.append((k, v))
        query = urllib.parse.urlencode(kept, doseq=True)
        cleaned = urllib.parse.urlunsplit(("https", p.netloc.lower(), p.path.rstrip("/") or "/", query, ""))
        # Normalize LinkedIn job view URLs down to numeric view path when possible
        m_li = re.match(r"^https://(?:www\.)?linkedin\.com/jobs/view/(?:[^/]*-)?(\d+)/?$", cleaned, re.I)
        if m_li:
            cleaned = f"https://www.linkedin.com/jobs/view/{m_li.group(1)}"
        gate.canonical(cleaned)
        gate.clean(cleaned)
        return cleaned
    except Exception:
        return ""


def detect_ats(apply_url: str, hint: str = "") -> tuple[str, bool]:
    host = (urllib.parse.urlsplit(apply_url).hostname or "").lower().removeprefix("www.")
    for suffix, name in AGGREGATOR_HOSTS.items():
        if host == suffix or host.endswith("." + suffix):
            return name, False
    for suffix, name in DIRECT_ATS_HOSTS.items():
        if host == suffix or host.endswith("." + suffix):
            return name, True
    h = strip_text(hint, 40).lower()
    if h in AGGREGATOR_HOSTS.values():
        return h, False
    if h in DIRECT_ATS_NAMES:
        return h, True
    return "direct", True


def infer_country(location: str, explicit: str = "") -> str:
    ex = strip_text(explicit, 10).upper()
    if re.fullmatch(r"[A-Z]{2}", ex):
        return ex
    loc = strip_text(location, 160)
    if not loc:
        return ""
    low = loc.lower()
    for name, code in COUNTRY_MAP.items():
        if re.search(r"(?<![a-z])" + re.escape(name) + r"(?![a-z])", low):
            return code
    m_state = re.search(r",\s*([A-Z]{2})(?:\b|$)", loc)
    if m_state and m_state.group(1) in US_STATES:
        return "US"
    if "metropolitan area" in low and any(c in low for c in ("new york", "san francisco", "seattle", "austin", "boston", "chicago", "los angeles", "atlanta", "denver")):
        return "US"
    return ""


def normalize_work_mode(raw: Any, title: str = "", location: str = "", remote_flag: Any = None) -> str:
    text = f"{raw or ''} {title or ''} {location or ''}".lower()
    if remote_flag is True:
        return "Remote"
    raw_low = str(raw or "").strip().lower()
    if "remote" in raw_low:
        return "Remote"
    if "hybrid" in raw_low:
        return "Hybrid"
    if "on-site" in raw_low or "onsite" in raw_low or "in-person" in raw_low:
        return "On-site"
    if re.search(r"\bremote\b", text) and not re.search(r"\bhybrid\b", text):
        return "Remote"
    if re.search(r"\bhybrid\b", text):
        return "Hybrid"
    return "Unspecified"


def normalize_employment_type(raw: Any) -> str:
    low = str(raw or "").strip().lower()
    if not low:
        return "Unspecified"
    if "full" in low:
        return "Full-time"
    if "contract" in low or "freelance" in low:
        return "Contract"
    if "intern" in low or "co-op" in low:
        return "Intern"
    if "part" in low:
        return "Part-time"
    return "Unspecified"


def _fmt_money(amount: float, currency: str) -> str:
    sym = {"USD": "$", "EUR": "€", "GBP": "£", "CAD": "CA$", "CHF": "CHF "}.get(currency, f"{currency} ")
    if amount >= 1000:
        k = amount / 1000.0
        val = f"{k:.0f}k" if abs(k - round(k)) < 0.05 else f"{k:.1f}k"
        return f"{sym}{val}"
    return f"{sym}{amount:,.0f}"


def normalize_salary(raw: Any) -> tuple[str, int | None, int | None]:
    if not raw:
        return "", None, None
    if isinstance(raw, dict):
        cur = str(raw.get("currency") or "USD").upper()[:6]
        period = str(raw.get("period") or "yearly").lower()
        lo = raw.get("min")
        hi = raw.get("max")
        lo_n = int(round(float(lo))) if isinstance(lo, (int, float)) and lo > 0 else None
        hi_n = int(round(float(hi))) if isinstance(hi, (int, float)) and hi > 0 else None
        if not lo_n and not hi_n:
            return "", None, None
        suffix = "/hr" if "hour" in period else ("/mo" if "month" in period else "")
        # Normalize sort keys to annual approximation only when sorting hourly? Keep raw display honest.
        if lo_n and hi_n and lo_n != hi_n:
            disp = f"{_fmt_money(lo_n, cur)}–{_fmt_money(hi_n, cur)}{suffix}"
        else:
            val = hi_n or lo_n or 0
            disp = f"{_fmt_money(val, cur)}{suffix}"
        sort_lo = lo_n if period.startswith("year") else None
        sort_hi = hi_n if period.startswith("year") else None
        return disp, sort_lo, sort_hi
    if isinstance(raw, str):
        disp = strip_text(raw, 60)
        nums = [float(n.replace(",", "")) for n in re.findall(r"\d{2,3}(?:,\d{3})+|\d+(?:\.\d+)?(?=[kK]\b)", disp)]
        scaled = []
        for m in re.finditer(r"(\d{1,3}(?:,\d{3})+|\d+(?:\.\d+)?)\s*([kK]?)", disp):
            v = float(m.group(1).replace(",", ""))
            if m.group(2):
                v *= 1000
            if v >= 1000:
                scaled.append(int(round(v)))
        lo_n = min(scaled) if scaled else None
        hi_n = max(scaled) if scaled else None
        if not disp:
            return "", None, None
        return disp, lo_n, hi_n
    return "", None, None


def normalize_date(raw: Any) -> str:
    s = str(raw or "").strip()
    m = re.match(r"^(\d{4}-\d{2}-\d{2})", s)
    if not m:
        return ""
    try:
        date.fromisoformat(m.group(1))
        return m.group(1)
    except ValueError:
        return ""


def norm_key(company: str, title: str, location: str) -> tuple[str, str, str]:
    c = re.sub(r"\b(?:inc|llc|ltd|corp|co|ai|labs|technologies|technology)\b\.?", "", company.lower())
    c = re.sub(r"[^a-z0-9]+", "", c)[:40]
    t = re.sub(r"[^a-z0-9]+", " ", title.lower()).strip()
    t = " ".join(t.split()[:8])
    loc = re.sub(r"[^a-z0-9]+", " ", (location or "").lower()).strip()
    loc_bucket = "remote" if "remote" in loc else (loc.split()[0] if loc else "")
    return c, t, loc_bucket


def sanitize_job(row: dict[str, Any]) -> dict[str, Any] | None:
    try:
        apply_url = clean_apply_url(str(row.get("apply_url") or ""))
        if not apply_url:
            return None
        title = strip_text(row.get("title"), 140)
        company = strip_text(row.get("company"), 80)
        if not title or not company or not is_fde_role(title):
            return None
        skills_in = row.get("skills") or []
        skills: list[str] = []
        seen_s: set[str] = set()
        for s in skills_in:
            cs = strip_text(s, 36)
            if not cs or cs.lower() in seen_s:
                continue
            gate.clean(cs)
            seen_s.add(cs.lower())
            skills.append(cs)
            if len(skills) >= 6:
                break
        cleaned = {
            "id": hashlib.sha256(gate.canonical(apply_url).encode("utf-8")).hexdigest()[:12],
            "title": title,
            "company": company,
            "company_domain": strip_text(row.get("company_domain"), 80).lower().removeprefix("www."),
            "location": strip_text(row.get("location"), 100),
            "country": strip_text(row.get("country"), 2).upper(),
            "work_mode": row.get("work_mode") if row.get("work_mode") in {"Remote", "Hybrid", "On-site", "Unspecified"} else "Unspecified",
            "employment_type": row.get("employment_type") if row.get("employment_type") in {"Full-time", "Contract", "Intern", "Part-time", "Unspecified"} else "Unspecified",
            "salary_display": strip_text(row.get("salary_display"), 50),
            "salary_min": row.get("salary_min") if isinstance(row.get("salary_min"), int) else None,
            "salary_max": row.get("salary_max") if isinstance(row.get("salary_max"), int) else None,
            "posted_at": normalize_date(row.get("posted_at")),
            "ats": strip_text(row.get("ats"), 30).lower() or "direct",
            "direct_ats": bool(row.get("direct_ats")),
            "apply_url": apply_url,
            "skills": skills,
            "sector": strip_text(row.get("sector"), 60),
            "source": strip_text(row.get("source"), 32),
        }
        for k in ("title", "company", "company_domain", "location", "salary_display", "sector", "ats", "source"):
            if cleaned[k]:
                gate.clean(cleaned[k])
        return cleaned
    except Exception:
        return None


def dedupe_jobs(raw_rows: list[dict[str, Any]]) -> list[dict[str, Any]]:
    by_url: dict[str, dict[str, Any]] = {}
    by_key: dict[tuple[str, str, str], dict[str, Any]] = {}

    def merge(keep: dict[str, Any], other: dict[str, Any]) -> dict[str, Any]:
        # Always prefer direct employer ATS apply_url over aggregators.
        if other["direct_ats"] and not keep["direct_ats"]:
            winner, loser = dict(other), keep
        else:
            winner, loser = dict(keep), other
        for fld in ("company_domain", "location", "country", "salary_display", "posted_at", "sector"):
            if not winner.get(fld) and loser.get(fld):
                winner[fld] = loser[fld]
        for fld in ("salary_min", "salary_max"):
            if winner.get(fld) is None and loser.get(fld) is not None:
                winner[fld] = loser[fld]
        if winner.get("work_mode") == "Unspecified" and loser.get("work_mode") != "Unspecified":
            winner["work_mode"] = loser["work_mode"]
        if winner.get("employment_type") == "Unspecified" and loser.get("employment_type") != "Unspecified":
            winner["employment_type"] = loser["employment_type"]
        if len(loser.get("skills") or []) > len(winner.get("skills") or []):
            winner["skills"] = list(dict.fromkeys([*(winner.get("skills") or []), *(loser.get("skills") or [])]))[:6]
        return winner

    for item in raw_rows:
        cu = gate.canonical(item["apply_url"])
        if cu in by_url:
            merged = merge(by_url[cu], item)
            by_url[cu] = merged
            by_key[norm_key(merged["company"], merged["title"], merged["location"])] = merged
            continue
        k = norm_key(item["company"], item["title"], item["location"])
        if k[0] and k in by_key:
            old = by_key[k]
            merged = merge(old, item)
            old_cu = gate.canonical(old["apply_url"])
            new_cu = gate.canonical(merged["apply_url"])
            if old_cu != new_cu:
                by_url.pop(old_cu, None)
            by_url[new_cu] = merged
            by_key[k] = merged
            continue
        by_url[cu] = dict(item)
        if k[0]:
            by_key[k] = by_url[cu]
    return list(by_url.values())


def sort_jobs(jobs: list[dict[str, Any]]) -> list[dict[str, Any]]:
    return sorted(
        jobs,
        key=lambda j: (
            -(int(j["posted_at"].replace("-", "")) if j.get("posted_at") else 0),
            0 if j.get("direct_ats") else 1,
            0 if j.get("salary_max") is not None else 1,
            j["company"].lower(),
            j["title"].lower(),
        ),
    )


def _check_ats_live(url: str) -> bool:
    req = urllib.request.Request(
        url,
        headers={"User-Agent": "Mozilla/5.0 (compatible; FDEStoriesLinkCheck/1.0)"},
        method="GET",
    )
    try:
        with urllib.request.urlopen(req, timeout=5) as resp:
            status = resp.status
            if status in (404, 410):
                return False
            sample = resp.read(25000).decode("utf-8", errors="replace").lower()
            if len(sample) < 12000 and any(m in sample for m in CLOSED_MARKERS):
                return False
            return True
    except urllib.error.HTTPError as exc:
        if exc.code in (404, 410):
            return False
        # Never drop on 403/429/5xx WAF blocks.
        return True
    except Exception:
        return True


def prune_closed_ats(jobs: list[dict[str, Any]]) -> tuple[list[dict[str, Any]], int]:
    targets = [
        j for j in jobs
        if any(h in (urllib.parse.urlsplit(j["apply_url"]).hostname or "").lower() for h in ATS_CHECK_HOSTS)
    ]
    if not targets:
        return jobs, 0
    dead: set[str] = set()
    with concurrent.futures.ThreadPoolExecutor(max_workers=12) as pool:
        futs = {pool.submit(_check_ats_live, j["apply_url"]): j["id"] for j in targets}
        for fut in concurrent.futures.as_completed(futs):
            jid = futs[fut]
            try:
                if not fut.result():
                    dead.add(jid)
            except Exception:
                continue
    return [j for j in jobs if j["id"] not in dead], len(dead)


def _extract_cost_usd(headers: dict[str, str], fallback: float) -> float:
    low = {k.lower(): v for k, v in headers.items()}
    if "x-treg-cost-micro" in low:
        try:
            return max(0.0, float(low["x-treg-cost-micro"]) / 1_000_000.0)
        except ValueError:
            pass
    if "x-treg-cost-usd" in low:
        try:
            return max(0.0, float(low["x-treg-cost-usd"]))
        except ValueError:
            pass
    if "x-c4-cost" in low:
        try:
            return max(0.0, float(low["x-c4-cost"]) * 0.001)
        except ValueError:
            pass
    return fallback


class TregClient:
    def __init__(self, cfg_path: Path, max_budget_usd: float, dry_run: bool) -> None:
        cfg = json.loads(cfg_path.read_text(encoding="utf-8"))
        self.base_url = str(cfg.get("base_url") or "https://treg.to").rstrip("/")
        token = str(cfg.get("token") or "").strip()
        require(bool(token), "treg config missing token")
        self._token = token
        self.max_budget = float(max_budget_usd)
        self.dry_run = dry_run
        self.spend = 0.0

    def _log(self, rec: dict[str, Any]) -> None:
        if self.dry_run:
            return
        STATE.mkdir(exist_ok=True)
        with LEDGER_PATH.open("a", encoding="utf-8") as fh:
            fh.write(json.dumps(rec, ensure_ascii=False) + "\n")

    def post(self, tool_id: str, payload: dict[str, Any], est_usd: float, max_cost_usd: float | None = None) -> dict[str, Any]:
        if self.spend + est_usd > self.max_budget:
            raise BudgetExceededError(f"Budget cap reached before {tool_id}: spend=${self.spend:.5f} est=${est_usd:.5f} cap=${self.max_budget:.2f}")
        headers = {
            "X-Treg-Token": self._token,
            "Content-Type": "application/json",
            "Accept": "application/json",
            "User-Agent": USER_AGENT,
        }
        if max_cost_usd is not None:
            headers["X-Treg-Route-Max-Cost"] = f"{max_cost_usd:.4f}"
        req = urllib.request.Request(
            f"{self.base_url}/call/{tool_id}",
            data=json.dumps(payload, ensure_ascii=False).encode("utf-8"),
            headers=headers,
            method="POST",
        )
        with urllib.request.urlopen(req, timeout=45) as resp:
            body = json.loads(resp.read().decode("utf-8", errors="replace"))
            cost = _extract_cost_usd(dict(resp.headers.items()), est_usd)
            self.spend += cost
            self._log({
                "at": datetime.now(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z"),
                "tool_id": tool_id,
                "status": resp.status,
                "cost_usd": round(cost, 6),
                "run_total_usd": round(self.spend, 6),
            })
            return body


def parse_hirebase_rows(payload: dict[str, Any]) -> tuple[list[dict[str, Any]], int]:
    rows = (payload.get("output") or {}).get("jobs") or []
    out: list[dict[str, Any]] = []
    skipped_agency = 0
    for j in rows:
        if not isinstance(j, dict):
            continue
        company = str(j.get("company_name") or "").strip()
        if is_recruiter_noise(company, recruiter_agency=j.get("recruiter_agency") is True):
            skipped_agency += 1
            continue
        title = str(j.get("job_title_en") or j.get("job_title") or "").strip()
        apply_url = str(j.get("application_link") or "").strip()
        location = str(j.get("location_raw") or "").strip()
        ats, direct_ats = detect_ats(apply_url, str(j.get("job_board") or ""))
        sal_disp, sal_min, sal_max = normalize_salary(j.get("salary_range"))
        skills = [*(j.get("technologies") or []), *(j.get("skills") or [])]
        cats = j.get("job_categories") or []
        out.append({
            "title": title,
            "company": company,
            "company_domain": str(j.get("company_link") or ""),
            "location": location,
            "country": infer_country(location, ""),
            "work_mode": normalize_work_mode(j.get("location_type"), title, location),
            "employment_type": normalize_employment_type(j.get("job_type")),
            "salary_display": sal_disp,
            "salary_min": sal_min,
            "salary_max": sal_max,
            "posted_at": j.get("date_posted"),
            "ats": ats,
            "direct_ats": direct_ats,
            "apply_url": apply_url,
            "skills": skills,
            "sector": cats[0] if cats else "",
            "source": "treg-companies-jobs",
        })
    return out, skipped_agency


def parse_crawl4ai_rows(payload: dict[str, Any]) -> tuple[list[dict[str, Any]], int]:
    rows = payload.get("rows") or []
    out: list[dict[str, Any]] = []
    skipped_agency = 0
    for j in rows:
        if not isinstance(j, dict):
            continue
        company = str(j.get("company") or "").strip()
        if is_recruiter_noise(company, recruiter_agency=False):
            skipped_agency += 1
            continue
        title = str(j.get("title") or "").strip()
        apply_url = str(j.get("url") or "").strip()
        location = str(j.get("location") or "").strip()
        ats, direct_ats = detect_ats(apply_url, str(j.get("source") or ""))
        sal_disp, sal_min, sal_max = normalize_salary(j.get("salary"))
        out.append({
            "title": title,
            "company": company,
            "company_domain": "",
            "location": location,
            "country": infer_country(location, ""),
            "work_mode": normalize_work_mode("", title, location, j.get("remote")),
            "employment_type": "Unspecified",
            "salary_display": sal_disp,
            "salary_min": sal_min,
            "salary_max": sal_max,
            "posted_at": j.get("posted"),
            "ats": ats,
            "direct_ats": direct_ats,
            "apply_url": apply_url,
            "skills": [],
            "sector": "",
            "source": "crawl4ai-jobs",
        })
    return out, skipped_agency


def is_fresh(path: Path, max_age_hours: float) -> bool:
    if not path.is_file() or max_age_hours <= 0:
        return False
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
        ts = str(data.get("updated_at") or "").replace("Z", "+00:00")
        dt_obj = datetime.fromisoformat(ts)
        if dt_obj.tzinfo is None:
            dt_obj = dt_obj.replace(tzinfo=timezone.utc)
        age_h = (datetime.now(timezone.utc) - dt_obj).total_seconds() / 3600.0
        return age_h < max_age_hours and bool(data.get("jobs"))
    except Exception:
        return False


def build_feed(jobs: list[dict[str, Any]], window_days: int, sources: list[str]) -> dict[str, Any]:
    companies = {j["company"].lower() for j in jobs}
    return {
        "updated_at": datetime.now(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z"),
        "window_days": int(window_days),
        "sources": sources,
        "total_count": len(jobs),
        "company_count": len(companies),
        "remote_count": sum(1 for j in jobs if j["work_mode"] == "Remote"),
        "salary_count": sum(1 for j in jobs if bool(j["salary_display"])),
        "direct_ats_count": sum(1 for j in jobs if j["direct_ats"]),
        "jobs": jobs,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--days", type=int, default=30)
    parser.add_argument("--limit", type=int, default=80, help="Primary hirebase limit (cost ~$0.00175/row)")
    parser.add_argument("--max-budget", type=float, default=0.25)
    parser.add_argument("--max-age-hours", type=float, default=24.0)
    parser.add_argument("--no-verify-ats", action="store_true")
    parser.add_argument("--dry-run", action="store_true")
    parser.add_argument("--force", action="store_true")
    args = parser.parse_args(argv)

    out_content = ROOT / JOBS_CONTENT
    out_public = ROOT / JOBS_PUBLIC
    if not args.force and not args.dry_run and is_fresh(out_content, args.max_age_hours):
        print(json.dumps({"status": "fresh_skip", "max_age_hours": args.max_age_hours}))
        return 0

    cfg_path = treg_config_path()
    if not cfg_path.is_file():
        print(json.dumps({"status": "disabled", "reason": "treg_config_missing"}))
        return 0

    client = TregClient(cfg_path, args.max_budget, args.dry_run)
    raw_candidates: list[dict[str, Any]] = []
    sources_used: list[str] = []
    skipped_agency = 0

    # Primary: treg.companies.jobs.search (routed to hirebase.jobs.search, rich direct ATS + pay + skills)
    primary_payload = {
        "title": "Forward Deployed Engineer",
        "posted_within_days": max(1, min(365, args.days)),
        "limit": max(1, min(100, args.limit)),
    }
    est_primary = primary_payload["limit"] * 0.00175
    res_primary = client.post(
        "treg.companies.jobs.search",
        primary_payload,
        est_usd=est_primary,
        max_cost_usd=min(args.max_budget, max(0.05, est_primary + 0.05)),
    )
    rows_p, ag_p = parse_hirebase_rows(res_primary)
    raw_candidates.extend(rows_p)
    skipped_agency += ag_p
    sources_used.append("treg.companies.jobs.search")

    # Secondary supplement: crawl4ai.jobs.search (~$0.00015/call, soft-fail)
    for q in ("Forward Deployed Engineer", "Forward Deployed AI Engineer"):
        try:
            res_c = client.post(
                "crawl4ai.jobs.search",
                {"query": q, "posted": "week", "limit": 50},
                est_usd=0.00015,
            )
            rows_c, ag_c = parse_crawl4ai_rows(res_c)
            raw_candidates.extend(rows_c)
            skipped_agency += ag_c
            if "crawl4ai.jobs.search" not in sources_used:
                sources_used.append("crawl4ai.jobs.search")
        except Exception as exc:
            print(f"[warn] crawl4ai supplement failed for {q!r}: {type(exc).__name__}", file=sys.stderr)

    cutoff = (date.today() - timedelta(days=max(1, args.days))).isoformat()
    sanitized: list[dict[str, Any]] = []
    for row in raw_candidates:
        s = sanitize_job(row)
        if not s:
            continue
        if s["posted_at"] and s["posted_at"] < cutoff:
            continue
        sanitized.append(s)

    deduped = dedupe_jobs(sanitized)
    pruned = 0
    if not args.no_verify_ats:
        deduped, pruned = prune_closed_ats(deduped)
    jobs = sort_jobs(deduped)
    feed = build_feed(jobs, args.days, sources_used)

    changed = True
    if out_content.is_file() and not args.force:
        try:
            old = json.loads(out_content.read_text(encoding="utf-8"))
            if old.get("jobs") == jobs and is_fresh(out_content, 24.0):
                changed = False
        except Exception:
            pass

    if not args.dry_run and changed:
        encoded = json.dumps(feed, ensure_ascii=False, indent=2) + "\n"
        gate.write(out_content, encoded)
        gate.write(out_public, encoded)

    summary = {
        "status": "ok" if changed else "unchanged",
        "dry_run": args.dry_run,
        "raw_kept": len(raw_candidates),
        "skipped_agency": skipped_agency,
        "sanitized": len(sanitized),
        "pruned_closed_ats": pruned,
        "total_count": feed["total_count"],
        "company_count": feed["company_count"],
        "remote_count": feed["remote_count"],
        "salary_count": feed["salary_count"],
        "direct_ats_count": feed["direct_ats_count"],
        "spend_usd": round(client.spend, 6),
        "changed": changed,
    }
    print(json.dumps(summary, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
