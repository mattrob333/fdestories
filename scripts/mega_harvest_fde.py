#!/usr/bin/env python3
"""Multi-channel, resumable FDE Stories mega-harvester.

Channels:
  Pool A ($0.00): Already-fetched unseen non-podcast/non-X/non-Reddit full-text records
                  from an optional local cache directory (--local-cache-dir).
  Pool B ($0.00): Free primary APIs — HN Algolia (+ primary article fetch), arXiv API,
                  Europe PMC / PubMed OA (T1 clinical validations), and engineering blog RSS/Atom feeds.
  Pool C (capped): treg.to targeted sweeps (Exa vertical/ERP/postmortem web & publication search,
                   free YouTube search + yt-dlp captions, strictly capped Reddit vertical threads).

All intermediates stay under .autopilot/mega_harvest_20261231/.
All treg calls are logged to .autopilot/treg_stories_ledger.jsonl with zero token leakage.
"""
from __future__ import annotations

import argparse
import collections
import concurrent.futures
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
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

SCRIPTS_DIR = Path(__file__).resolve().parent
if str(SCRIPTS_DIR) not in sys.path:
    sys.path.insert(0, str(SCRIPTS_DIR))

import autopilot_sync as ap_sync
import foundry_pipeline as fp
import harvest_treg_stories as hts
import sync_fde_jobs as jobs_mod
import validate_content as gate
from validate_content import ROOT, require

DEFAULT_OUT = ROOT / ".autopilot" / "mega_harvest_20261231"
UA = "Mozilla/5.0 (compatible; FDEStoriesMegaHarvester/1.0; +https://fdestories.com)"

# Strict obstacle / real-deployment scoring (aim >= 6 for clean pool)
OBSTACLE_TERMS = [
    (r"(?i)\b(?:postmortem|post-mortem|incident|outage|rollback|rolled back|root cause|rca)\b", 3),
    (r"(?i)\b(?:production|deployed|in production|rollout|live traffic|real-world|clinical trial|prospective)\b", 2),
    (r"(?i)\b(?:failed|failure|broke|bug|regression|hallucinat\w*|drift|timeout|latency|cost spike|leak\w*|exfiltrat\w*|injection|deleted|double[- ]pay|over[- ]?approv|silent\w*)\b", 2),
    (r"(?i)\b(?:mitigat\w*|remediat\w*|fixed|fix\b|guardrail|eval\w*|validator|allowlist|sandbox|idempoten\w*|kill switch|shadow mode|human-in-the-loop|rbac|acl)\b", 2),
    (r"(?i)\b(?:lessons learned|what went wrong|war story|retired|deprecated|cancelled|abandoned|killed the pilot|didn['’]t work|made it worse)\b", 3),
    (r"\b\d+(?:\.\d+)?%\b|\$\d[\d,.]*[kKmMbB]?|\b\d+(?:\.\d+)?\s*(?:ms|sec|seconds|hours|days|qps|rps|tokens|tickets|invoices|patients|records)\b", 2),
]

VERTICAL_BONUS_TERMS = [
    (r"(?i)\b(?:healthcare|hospital|clinical|epic|ehr|fhir|radiology|sepsis|prior auth|ambient scribe|physician|patient|telehealth)\b", 3),
    (r"(?i)\b(?:financial|bank\w*|invoice|accounts payable|reconciliation|sox|kyc|aml|underwriting|claims|guidewire|duck creek|insurance|fraud|payment|ledger|audit|netsuite|quickbooks)\b", 3),
    (r"(?i)\b(?:manufacturing|factory|supply chain|logistics|warehouse|freight|bol\b|bill of lading|edi\b|customs|capa|quality inspection|work order|maximo|predictive maintenance)\b", 3),
    (r"(?i)\b(?:legal|contract|clm|redlin\w*|ironclad|counsel|compliance|regulation|defense|government|fedramp|air[- ]gapped|telecom|network ops|call center|voice ai|barge-in)\b", 3),
    (r"(?i)\b(?:sap|s/4hana|s4hana|salesforce|agentforce|servicenow|workday|oracle|snowflake|databricks|dbt|cobol|mainframe|legacy modernization|ocr|pdf|table extraction|idp\b|sharepoint)\b", 2),
    (r"(?i)\b(?:handoff|runbook|maintenance|day[- ]?2|change management|adoption|override rate|shadow mode|kill switch|rollback)\b", 2),
]

BAD_TITLE_EXTRA = re.compile(
    r"(?i)(?:\bwebinar\b|\bsummit\b|\bregister now\b|\bpress release\b|\bannouncing\b|\bseries [abc]\b|"
    r"\bfunding\b|\braises \$\d|\bpodcast episode\b|\bnewsletter\b|\bweekly roundup\b|"
    r"\bai news\b|\bmarket size\b|\bcagr\b|\breport \d{4}\b|\bforecast \d{4}\b|"
    r"\bcase study pdf\b|\bwhitepaper\b|\bdatasheet\b|\bcompare \w+ vs\b|"
    r"\bcareers\b|\bprivacy policy\b|\bterms of service\b|\bcookie policy\b|"
    r"\bglossary\b|\bwhat is [a-z -]+\?\s*$|\bintroduction to\b|\boverview of\b|"
    r"\bgetting started with\b|\bprompt engineering guide\b)"
)

PAYWALL_DOMAINS = {
    "wsj.com", "ft.com", "bloomberg.com", "nytimes.com", "economist.com",
    "hbr.org", "forbes.com", "businessinsider.com", "wired.com", "theinformation.com",
    "springer.com", "link.springer.com", "sciencedirect.com", "wiley.com",
    "onlinelibrary.wiley.com", "nature.com", "thelancet.com", "nejm.org",
    "jamanetwork.com", "ieee.org", "ieeexplore.ieee.org", "dl.acm.org",
    "tandfonline.com", "sagepub.com", "academic.oup.com", "doi.org",
}

PROMO_VENDOR_DOMAINS = {
    "highradius.com", "virima.com", "inferensys.com", "g2.com", "capterra.com",
    "trustradius.com", "gartner.com", "forrester.com", "mckinsey.com", "bcg.com",
    "deloitte.com", "pwc.com", "ey.com", "kpmg.com", "accenture.com",
    "techtarget.com", "zdnet.com", "venturebeat.com", "techcrunch.com",
    "prnewswire.com", "businesswire.com", "globenewswire.com",
}

SOCIAL_WRAPPER_DOMAINS = {
    "x.com", "twitter.com", "reddit.com", "old.reddit.com", "linkedin.com",
    "facebook.com", "instagram.com", "tiktok.com", "threads.net", "bsky.app",
    "exa.ai", "google.com", "bing.com", "duckduckgo.com",
}

HN_QUERIES = [
    "LLM production failure",
    "RAG production lessons learned",
    "AI agent postmortem",
    "AI agent failed production",
    "LLM evaluation production",
    "prompt injection production",
    "MCP security vulnerability",
    "voice AI latency production",
    "AI coding agent broke production",
    "enterprise AI deployment failed",
    "ambient AI scribe clinical",
    "Epic EHR AI",
    "Salesforce Agentforce",
    "SAP AI production",
    "ServiceNow AI",
    "text to SQL production",
    "PDF extraction LLM table",
    "OCR LLM invoice",
    "COBOL modernization LLM",
    "LLM judge evaluation",
    "LLM drift monitoring",
    "LLM cost runaway",
    "when not to use AI",
    "cancelled AI project",
    "AI rollback",
    "forward deployed engineer",
    "Databricks Genie Snowflake Cortex",
    "RAG permissions ACL",
    "guardrails LLM production",
    "AI agent infinite loop",
]

ARXIV_QUERIES = [
    'all:"production" AND (all:"RAG" OR all:"retrieval-augmented") AND (all:"failure" OR all:"evaluation" OR all:"deployment")',
    'all:"AI agent" AND (all:"enterprise" OR all:"production") AND (all:"failure" OR all:"safety" OR all:"evaluation")',
    'all:"text-to-sql" AND (all:"enterprise" OR all:"production" OR all:"real-world") AND all:"evaluation"',
    'all:"clinical" AND all:"LLM" AND (all:"validation" OR all:"deployment" OR all:"error" OR all:"hallucination")',
    'all:"ambient" AND (all:"scribe" OR all:"documentation") AND all:"clinical" AND (all:"error" OR all:"evaluation")',
    'all:"prior authorization" AND (all:"LLM" OR all:"AI")',
    'all:"invoice" OR all:"accounts payable" AND all:"LLM" AND all:"extraction"',
    'all:"manufacturing" AND all:"LLM" AND (all:"deployment" OR all:"inspection" OR all:"maintenance")',
    'all:"supply chain" AND (all:"LLM" OR all:"AI agent") AND (all:"deployment" OR all:"case study")',
    'all:"contract" AND (all:"LLM" OR all:"legal") AND (all:"evaluation" OR all:"error" OR all:"hallucination")',
    'all:"legacy" AND (all:"COBOL" OR all:"modernization" OR all:"migration") AND all:"LLM"',
    'all:"prompt injection" AND (all:"agent" OR all:"MCP" OR all:"tool")',
    'all:"LLM-as-a-judge" AND (all:"bias" OR all:"calibration" OR all:"production")',
    'all:"voice agent" AND (all:"latency" OR all:"production" OR all:"evaluation")',
    'all:"document extraction" AND (all:"table" OR all:"OCR") AND all:"LLM" AND all:"error"',
    'all:"telecom" OR all:"insurance" AND all:"LLM" AND (all:"deployment" OR all:"evaluation")',
]

EPMC_QUERIES = [
    '("ambient AI" OR "ambient scribe") AND (clinical OR hospital OR emergency) AND (evaluation OR error OR validation OR safety)',
    '("large language model" OR "LLM") AND ("electronic health record" OR "Epic" OR "FHIR") AND (deployment OR validation OR failure)',
    '("prior authorization" OR "medical coding") AND ("LLM" OR "generative AI") AND (audit OR error OR accuracy OR workflow)',
    '("clinical decision support" OR "sepsis") AND ("machine learning" OR "AI") AND ("external validation" OR "drift" OR "alert fatigue")',
    '("radiology" OR "pathology") AND ("LLM" OR "AI") AND ("prospective" OR "silent trial" OR "deployment" OR "error")',
    '("drug safety" OR "pharmacovigilance" OR "clinical trial") AND ("LLM" OR "NLP") AND ("validation" OR "hallucination")',
    '("nursing" OR "triage" OR "discharge summary") AND ("LLM" OR "GPT") AND ("hallucination" OR "omission" OR "safety")',
    '("healthcare") AND ("RAG" OR "retrieval-augmented") AND ("evaluation" OR "clinical" OR "error")',
    '("ambient documentation") AND ("burnout" OR "editing" OR "accuracy" OR "implementation")',
    '("medical transcription" OR "speech-to-text") AND ("clinical" OR "scribe") AND ("error" OR "hallucination")',
]

RSS_FEEDS = [
    ("Datadog Engineering", "https://www.datadoghq.com/blog/engineering/rss.xml"),
    ("Netflix TechBlog", "https://netflixtechblog.com/feed"),
    ("Cloudflare Blog", "https://blog.cloudflare.com/rss/"),
    ("Sentry Engineering", "https://blog.sentry.io/feed/"),
    ("LangChain Blog", "https://blog.langchain.dev/rss/"),
    ("DoorDash Engineering", "https://careersatdoordash.com/feed/"),
    ("Uber Engineering", "https://www.uber.com/blog/engineering/rss/"),
    ("Stripe Engineering", "https://stripe.com/blog/feed.rss"),
    ("Shopify Engineering", "https://shopify.engineering/blog.atom"),
    ("Anthropic Engineering", "https://www.anthropic.com/rss.xml"),
    ("OpenAI News", "https://openai.com/news/rss.xml"),
    ("Hugging Face Blog", "https://huggingface.co/blog/feed.xml"),
    ("Databricks Blog", "https://www.databricks.com/feed"),
    ("Airbnb Tech", "https://medium.com/feed/airbnb-engineering"),
    ("Grab Tech", "https://engineering.grab.com/feed.xml"),
    ("Instacart Tech", "https://tech.instacart.com/feed"),
    ("Engineering at Meta", "https://engineering.fb.com/feed/"),
    ("AWS Machine Learning", "https://aws.amazon.com/blogs/machine-learning/feed/"),
    ("Google Cloud AI", "https://cloudblog.withgoogle.com/products/ai-machine-learning/rss/"),
    ("Braintrust Blog", "https://www.braintrust.dev/rss.xml"),
    ("Arize AI Blog", "https://arize.com/blog/feed/"),
    ("Linear Blog", "https://linear.app/rss.xml"),
    ("Intercom Engineering", "https://www.intercom.com/blog/feed/"),
    ("GitHub Engineering", "https://github.blog/engineering/feed/"),
    ("Ramp Engineering", "https://engineering.ramp.com/rss.xml"),
]

RSS_AI_RE = re.compile(
    r"(?i)\b(?:llm|ai agent|agentic|rag|retrieval|eval\w*|guardrail|hallucinat\w*|prompt|mcp|"
    r"copilot|model routing|fine-tun\w*|voice ai|ocr|postmortem|incident|drift|inference|"
    r"token|claude|gpt|gemini|openai|anthropic|embedding|vector search|sql|scribe|clinical)\b"
)

EXA_WEB_QUERIES = [
    # Healthcare & Life Sciences
    "hospital clinical AI deployment validation lessons learned Epic EHR postmortem",
    "ambient AI clinical scribe error rate hallucination physician workflow evaluation",
    "healthcare prior authorization AI automation failure appeal audit case study",
    "life sciences clinical trial pharmacovigilance LLM extraction validation engineering blog",
    # Financial Services, AP, Close, KYC, Audit
    "bank financial services LLM production deployment model risk governance lessons learned",
    "accounts payable invoice reconciliation AI OCR extraction failure deterministic validation",
    "KYC AML compliance AI agent false positive human review engineering case study",
    "SOX audit financial close NetSuite ERP AI automation failure lessons learned",
    "payment reconciliation Stripe billing AI agent bug double payment postmortem",
    # Manufacturing, Supply Chain, Logistics
    "manufacturing AI quality inspection CAPA work order deployment failure lessons learned",
    "supply chain logistics bill of lading freight EDI document extraction LLM error",
    "warehouse ERP Maximo predictive maintenance AI rollout adoption resistance case study",
    # Insurance & Legal
    "insurance claims underwriting Guidewire Duck Creek AI deployment audit lessons learned",
    "legal contract review CLM redlining AI hallucination citation verification engineering blog",
    "Ironclad law firm contract AI evaluation failure human review case study",
    # Telecom, Defense, Energy
    "telecom network operations call center AI agent production rollout postmortem",
    "defense government air-gapped FedRAMP enterprise LLM deployment lessons learned",
    "energy utilities field service AI offline safety deployment failure case study",
    # Enterprise Systems of Record
    "SAP S4HANA ECC AI integration failure data quality master data lessons learned",
    "Salesforce Agentforce security prompt injection deployment postmortem engineering",
    "ServiceNow ITSM AI agent ticket routing failure escalation lessons learned",
    "Workday HR finance AI deployment bias audit governance case study",
    "Snowflake Cortex Databricks Genie text-to-SQL semantic layer production failure",
    "COBOL mainframe legacy code modernization LLM migration error validation engineering blog",
    "document extraction IDP multi-column PDF table OCR LLM production error benchmark",
    # Cross-Cutting Engineering & Day-2
    "AI agent production postmortem rollback what went wrong engineering blog",
    "RAG permission leak RBAC ACL tenant isolation postmortem engineering blog",
    "voice AI agent production latency barge-in silence hallucination engineering blog",
    "LLM production drift silent degradation monitoring alert postmortem engineering blog",
    "MCP server security vulnerability prompt injection exfiltration disclosure postmortem",
    "forward deployed engineer enterprise AI handoff runbook adoption failure lessons learned",
    "why we cancelled rolled back our enterprise AI agent project lessons learned",
    "when not to use LLM deterministic rules replaced AI agent production engineering blog",
    "LLM evaluation harness regression CI CD production incidents engineering blog",
    "LLM as a judge calibration bias human grading production engineering blog",
]

EXA_PUB_QUERIES = [
    "enterprise RAG retrieval failure ACL permission leakage empirical study",
    "AI agent production failure taxonomy postmortem real-world deployment study",
    "ambient clinical documentation AI scribe accuracy error rate hospital study",
    "financial services LLM auditing compliance hallucination risk empirical study",
    "manufacturing supply chain LLM deployment evaluation field study",
    "legal contract review LLM citation hallucination verification study",
    "text-to-SQL enterprise schema semantic errors production study",
    "legacy code COBOL migration LLM verification regression testing study",
    "document understanding OCR table extraction financial medical PDF error study",
    "human-AI handoff automation bias override rate clinical operational deployment",
    "voice AI conversational agent latency failure evaluation study",
    "agent security prompt injection MCP tool hijacking empirical study",
]

YT_QUERIES = [
    "AI Engineer enterprise RAG production failure postmortem",
    "QCon LLM production lessons learned deployment",
    "Databricks Data AI Summit agent evaluation production",
    "healthcare AI clinical deployment lessons learned Epic hospital",
    "financial services bank AI agent production governance talk",
    "SAP Salesforce ServiceNow enterprise AI agent deployment lessons",
    "voice AI agent production latency lessons learned talk",
    "forward deployed engineer enterprise AI handoff adoption talk",
]

REDDIT_VERTICAL_QUERIES = [
    "SAP Salesforce ServiceNow AI deployment failed enterprise",
    "healthcare hospital clinical AI scribe Epic lessons",
    "accounts payable invoice reconciliation OCR LLM failed",
    "RAG production RBAC permissions postmortem",
    "AI agent production rollback cancelled enterprise",
    "text to SQL Snowflake Databricks failed production",
]

REDDIT_ALLOWED_EXTRA_BANS = hts.BANNED_SUBREDDITS | {
    "singularity", "futurology", "technology", "learnprogramming", "cscareerquestions",
    "webdev", "nextjs", "langchain", "openai", "claudeai", "cursor", "vibecoding",
}


def compute_scores(title: str, text: str, url: str = "") -> tuple[int, int, str]:
    """Return (obstacle_score, vertical_bonus, primary_vertical_bucket)."""
    blob = f"{title}\n{text[:9000]}"
    obs = 0
    for pat, wt in OBSTACLE_TERMS:
        if re.search(pat, blob):
            obs += wt
    vbon = 0
    bucket = "horizontal"
    labels = ["healthcare", "finance-insurance", "manufacturing-supply", "legal-gov-telecom", "erp-systems", "day2-handoff"]
    best_wt = 0
    for idx, (pat, wt) in enumerate(VERTICAL_BONUS_TERMS):
        matches = len(re.findall(pat, blob))
        if matches > 0:
            vbon += min(wt + (1 if matches >= 3 else 0), 4)
            if matches > best_wt and idx < 4:
                best_wt = matches
                bucket = labels[idx]
    if bucket == "horizontal" and re.search(r"(?i)\b(?:sap|salesforce|servicenow|workday|oracle|netsuite|cobol)\b", blob):
        bucket = "erp-systems"
    # Bonus for authentic primary engineering/gov/edu domains
    host = (urllib.parse.urlsplit(url).hostname or "").lower().removeprefix("www.")
    if host.endswith((".gov", ".edu")) or "pmc.ncbi.nlm.nih.gov" in host or "europepmc.org" in host:
        obs += 2
    if any(k in host for k in ("engineering.", "eng.", "techblog", "blog.")):
        obs += 1
    return obs, vbon, bucket


def clean_domain(url: str) -> str:
    return (urllib.parse.urlsplit(url).hostname or "").lower().removeprefix("www.")


def is_blocked_url(url: str, platform: str = "web") -> tuple[bool, str]:
    if not url or not url.startswith("https://"):
        return True, "non-https"
    host = clean_domain(url)
    if not host or "." not in host:
        return True, "bad-host"
    low = url.lower()
    if any(sid in low for sid in ap_sync.BANNED_SHOW_IDS):
        return True, "banned-show"
    if any(sub in low for sub in ap_sync.BANNED_URL_SUBSTRINGS):
        return True, "banned-substr"
    if host in fp.WRAPPER_HOSTS or host in SOCIAL_WRAPPER_DOMAINS:
        if platform == "reddit" and ("reddit.com" in host):
            return False, ""
        return True, f"wrapper-or-social:{host}"
    if any(host == bh or host.endswith("." + bh) for bh in ap_sync.BANNED_HOSTS):
        return True, f"banned-host:{host}"
    if host in PAYWALL_DOMAINS or any(host.endswith("." + pd) for pd in PAYWALL_DOMAINS):
        return True, f"paywall-domain:{host}"
    if host in PROMO_VENDOR_DOMAINS or any(host.endswith("." + pv) for pv in PROMO_VENDOR_DOMAINS):
        return True, f"promo-vendor:{host}"
    if low.endswith((".pdf", ".ppt", ".pptx", ".doc", ".docx", ".zip", ".mp3", ".mp4")):
        return True, "binary-file"
    if platform == "web" and host in hts.NON_STORY_HOSTS:
        return True, f"non-story-host:{host}"
    if (host == "substack.com" or host.endswith(".substack.com")):
        path_low = urllib.parse.urlsplit(url).path.lower()
        if "/p/" not in path_low or "/note/" in path_low or path_low.startswith("/@"):
            return True, "substack-non-article"
    return False, ""


def is_clean_text(title: str, text: str) -> tuple[bool, str]:
    if len(title.strip()) < 16:
        return False, "title-too-short"
    if hts.LISTICLE_SPAM_RE.search(title) or BAD_TITLE_EXTRA.search(title):
        return False, "listicle-or-promo-title"
    if fp.SYNTHETIC_PATTERNS.search(f"{title}\n{text[:4000]}"):
        return False, "synthetic-narrative"
    txt = text.strip()
    if len(txt) < 600:
        return False, f"text-too-short:{len(txt)}"
    if hts.PAYWALL_OR_BLOCK_RE.search(txt[:1800]) and len(txt) < 3500:
        return False, "paywall-or-bot-block"
    return True, "ok"


def http_get(url: str, timeout: int = 18, max_bytes: int = 600_000, accept: str = "*/*") -> tuple[str, str]:
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": accept})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        ctype = (resp.headers.get("Content-Type") or "").lower()
        raw = resp.read(max_bytes).decode("utf-8", errors="replace")
        return raw, ctype


def guess_org_from_url(url: str) -> str:
    host = clean_domain(url)
    if "pmc.ncbi.nlm.nih.gov" in host or "europepmc.org" in host:
        return "PubMed Central"
    if "arxiv.org" in host:
        return "arXiv"
    if "github.com" in host:
        parts = [p for p in urllib.parse.urlsplit(url).path.split("/") if p]
        return parts[0] if parts else "GitHub"
    if "substack.com" in host:
        return host.removesuffix(".substack.com").replace("-", " ").title()
    parts = host.split(".")
    if len(parts) >= 2:
        name = parts[-2]
        if name in ("co", "com", "org", "gov", "edu", "ac") and len(parts) >= 3:
            name = parts[-3]
        return name.replace("-", " ").title()
    return host.title()


def guess_tier_hint(url: str, source_channel: str, text: str) -> str:
    host = clean_domain(url)
    if "pmc.ncbi.nlm.nih.gov" in host or "europepmc.org" in host or host.endswith((".gov",)):
        return "T1"
    if source_channel == "reddit" or "reddit.com" in host:
        return "T4"
    if source_channel == "hn" and "news.ycombinator.com" in host:
        return "T4"
    if "youtube.com" in host or "youtu.be" in host:
        return "T2"
    if "arxiv.org" in host:
        return "T2"
    if re.search(r"(?i)\b(?:we built|our team|in our production|we deployed|our engineers|postmortem)\b", text[:3000]):
        return "T2"
    return "T3"


def norm_date(raw: Any) -> str:
    s = str(raw or "").strip()
    m = re.match(r"(\d{4}-\d{2}-\d{2})", s)
    if m:
        try:
            datetime.strptime(m.group(1), "%Y-%m-%d")
            return m.group(1)
        except ValueError:
            return "unknown"
    return "unknown"


# ---------- Pool A: Local already-fetched unseen cache ($0.00) ----------
def run_pool_a_local_cache(cache_dir: Path, out_file: Path, existing_ids: set[str], existing_titles: list[str]) -> list[dict[str, Any]]:
    if out_file.is_file():
        data = json.loads(out_file.read_text("utf-8"))
        print(f"[Pool A] Resumed {len(data)} cached local items from {out_file.name}", flush=True)
        return data
    if not cache_dir or not cache_dir.is_dir():
        print("[Pool A] No local cache dir provided; skipping.", flush=True)
        return []
    files = [
        cache_dir / "defluffed" / "corpus.jsonl",
        cache_dir / "harvested" / "raw_stories_wave2.jsonl",
        cache_dir / "harvested" / "raw_stories.jsonl",
    ]
    seen_local: set[str] = set()
    kept: list[dict[str, Any]] = []
    stats = collections.Counter()
    for fp_in in files:
        if not fp_in.is_file():
            continue
        print(f"[Pool A] Scanning {fp_in.name}...", flush=True)
        with fp_in.open("r", encoding="utf-8", errors="replace") as fh:
            for line in fh:
                line = line.strip()
                if not line:
                    continue
                try:
                    r = json.loads(line)
                except ValueError:
                    continue
                ch = str(r.get("source_channel") or r.get("channel") or "").lower()
                if ch in ("exa_podcasts", "x", "reddit"):
                    stats["skipped_channel"] += 1
                    continue
                if r.get("reject_reasons") and r.get("reject_reasons") != ["verified_seed_kb"]:
                    stats["prior_reject"] += 1
                    continue
                url = str(r.get("url") or "").strip()
                title = str(r.get("title") or "").strip()
                txt = str(r.get("text") or r.get("content") or "").strip()
                plat = "youtube" if "youtube.com" in url or "youtu.be" in url else ("hn" if "news.ycombinator.com" in url else "web")
                blocked, reason = is_blocked_url(url, plat)
                if blocked:
                    stats[f"blocked:{reason.split(':')[0]}"] += 1
                    continue
                try:
                    canon = gate.canonical(url)
                except ValueError:
                    stats["bad_canon"] += 1
                    continue
                if canon in existing_ids or canon in seen_local:
                    stats["dup"] += 1
                    continue
                ok, reason_t = is_clean_text(title, txt)
                if not ok:
                    stats[f"text:{reason_t.split(':')[0]}"] += 1
                    continue
                if ap_sync.is_near_duplicate_title(title, existing_titles):
                    stats["near_dup_title"] += 1
                    continue
                obs, vbon, bucket = compute_scores(title, txt, url)
                if obs < 6:
                    stats["low_obstacle"] += 1
                    continue
                seen_local.add(canon)
                org = str(r.get("organization") or "").strip()
                if not org or gate.EXA_ORG.search(org) or org.lower() in gate.BANNED_ORGS or gate.BARE_DOMAIN.fullmatch(org.lower()):
                    org = guess_org_from_url(url)
                author = str(r.get("author") or "unknown").strip() or "unknown"
                kept.append({
                    "pool": "A_local_cache",
                    "platform": plat,
                    "source_channel": ch or plat,
                    "url": url,
                    "canonical_url": canon,
                    "title": title,
                    "author": author,
                    "organization": org,
                    "date": norm_date(r.get("published_date")),
                    "source_type_hint": "interview-podcast" if plat == "youtube" else ("research-paper" if "arxiv.org" in url or "pmc.ncbi.nlm.nih.gov" in url else "engineering-blog"),
                    "tier_hint": guess_tier_hint(url, ch, txt),
                    "obstacle_score": obs,
                    "vertical_bonus": vbon,
                    "vertical_bucket": bucket,
                    "raw_text": txt[:12000],
                    "raw_text_chars": len(txt),
                    "query": str((r.get("metadata") or {}).get("query") or "")[:120] if isinstance(r.get("metadata"), dict) else "",
                })
    kept.sort(key=lambda x: (-(x["obstacle_score"] + x["vertical_bonus"]), x["tier_hint"], x["title"]))
    # Cap Pool A at top 260 highest-signal items to keep downstream screening focused & diverse
    # Ensure diversity by domain (max 5 per domain except arxiv/pmc/youtube capped at 35/35/45)
    capped: list[dict[str, Any]] = []
    dom_cnt: collections.Counter[str] = collections.Counter()
    for item in kept:
        dom = clean_domain(item["url"])
        lim = 45 if "youtube.com" in dom else (35 if dom in ("arxiv.org", "pmc.ncbi.nlm.nih.gov") else 5)
        if dom_cnt[dom] >= lim:
            continue
        dom_cnt[dom] += 1
        capped.append(item)
        if len(capped) >= 260:
            break
    out_file.write_text(json.dumps(capped, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"[Pool A] Kept {len(capped)} (from {len(kept)} qualified, stats={dict(stats.most_common(8))})", flush=True)
    return capped


# ---------- Pool B: Free Primary APIs ($0.00) ----------
def _fetch_hn_query(q: str) -> list[dict[str, Any]]:
    url = (
        "https://hn.algolia.com/api/v1/search?query="
        + urllib.parse.quote(q)
        + "&tags=story&numericFilters=points>=25&hitsPerPage=15"
    )
    try:
        raw, _ = http_get(url, timeout=15)
        hits = json.loads(raw).get("hits") or []
    except Exception:
        return []
    out = []
    for h in hits:
        ext_url = str(h.get("url") or "").strip()
        oid = str(h.get("objectID") or "").strip()
        title = str(h.get("title") or "").strip()
        if not title or not oid:
            continue
        target_url = ext_url if ext_url.startswith("https://") else f"https://news.ycombinator.com/item?id={oid}"
        out.append({
            "query": q,
            "hn_id": oid,
            "url": target_url,
            "hn_url": f"https://news.ycombinator.com/item?id={oid}",
            "title": title,
            "author": str(h.get("author") or "unknown"),
            "date": norm_date(h.get("created_at")),
            "points": int(h.get("points") or 0),
            "comments": int(h.get("num_comments") or 0),
            "story_text": hts.strip_html(str(h.get("story_text") or "")),
        })
    return out


def _fetch_arxiv_query(q: str) -> list[dict[str, Any]]:
    url = (
        "https://export.arxiv.org/api/query?search_query="
        + urllib.parse.quote(q)
        + "&sortBy=submittedDate&sortOrder=descending&max_results=12"
    )
    try:
        raw, _ = http_get(url, timeout=20)
        root = ET.fromstring(raw)
    except Exception:
        return []
    ns = {"a": "http://www.w3.org/2005/Atom"}
    out = []
    for entry in root.findall("a:entry", ns):
        aid_raw = (entry.findtext("a:id", "", ns) or "").strip()
        title = re.sub(r"\s+", " ", (entry.findtext("a:title", "", ns) or "")).strip()
        summary = re.sub(r"\s+", " ", (entry.findtext("a:summary", "", ns) or "")).strip()
        pub = norm_date(entry.findtext("a:published", "", ns))
        authors = [a.findtext("a:name", "", ns).strip() for a in entry.findall("a:author", ns) if a.findtext("a:name", "", ns)]
        m = re.search(r"arxiv\.org/abs/([^\s?#]+)", aid_raw)
        if not m or not title:
            continue
        paper_id = m.group(1)
        out.append({
            "query": q,
            "paper_id": paper_id,
            "url": f"https://arxiv.org/abs/{paper_id}",
            "html_url": f"https://arxiv.org/html/{paper_id}",
            "title": title,
            "author": authors[0] if authors else "unknown",
            "organization": "arXiv",
            "date": pub,
            "summary": summary,
        })
    return out


def _fetch_epmc_query(q: str) -> list[dict[str, Any]]:
    url = (
        "https://www.ebi.ac.uk/europepmc/webservices/rest/search?query="
        + urllib.parse.quote(q + " AND OPEN_ACCESS:y AND PUB_YEAR:[2023 TO 2027]")
        + "&format=json&pageSize=12&resultType=core&sort=P_PDATE_D%20desc"
    )
    try:
        raw, _ = http_get(url, timeout=20)
        rows = (json.loads(raw).get("resultList") or {}).get("result") or []
    except Exception:
        return []
    out = []
    for r in rows:
        pmcid = str(r.get("pmcid") or "").strip()
        title = re.sub(r"\s+", " ", str(r.get("title") or "")).strip().rstrip(".")
        abstract = re.sub(r"\s+", " ", str(r.get("abstractText") or "")).strip()
        if not pmcid or not title or len(abstract) < 250:
            continue
        authors_raw = str(r.get("authorString") or "").split(",")[0].strip().rstrip(".")
        journal = str((r.get("journalInfo") or {}).get("journal", {}).get("title") or r.get("journalTitle") or "PubMed Central").strip()
        pub = norm_date(r.get("firstPublicationDate") or r.get("pubYear"))
        out.append({
            "query": q,
            "pmcid": pmcid,
            "url": f"https://pmc.ncbi.nlm.nih.gov/articles/{pmcid}/",
            "title": title,
            "author": authors_raw or "unknown",
            "organization": journal[:80],
            "date": pub,
            "abstract": hts.strip_html(abstract),
        })
    return out


def _fetch_rss_feed(name: str, feed_url: str) -> list[dict[str, Any]]:
    try:
        raw, _ = http_get(feed_url, timeout=15, max_bytes=450_000)
        root = ET.fromstring(raw)
    except Exception:
        return []
    out = []
    # RSS 2.0
    for item in root.findall(".//item")[:40]:
        title = (item.findtext("title") or "").strip()
        link = (item.findtext("link") or "").strip()
        desc = hts.strip_html((item.findtext("description") or "") + " " + (item.findtext("{http://purl.org/rss/1.0/modules/content/}encoded") or ""))
        pub = (item.findtext("pubDate") or "").strip()
        if not title or not link.startswith("https://"):
            continue
        if not RSS_AI_RE.search(f"{title} {desc[:600]}"):
            continue
        dt = "unknown"
        m = re.search(r"(\d{4}-\d{2}-\d{2})", pub)
        if m:
            dt = m.group(1)
        else:
            for fmt in ("%a, %d %b %Y %H:%M:%S %z", "%a, %d %b %Y %H:%M:%S %Z", "%d %b %Y %H:%M:%S %z"):
                try:
                    dt = datetime.strptime(pub[:31].strip(), fmt).strftime("%Y-%m-%d")
                    break
                except Exception:
                    continue
        out.append({"org": name, "url": link, "title": title, "date": dt, "snippet": desc[:4000]})
    # Atom
    ns = {"a": "http://www.w3.org/2005/Atom"}
    for entry in root.findall("a:entry", ns)[:40]:
        title = (entry.findtext("a:title", "", ns) or "").strip()
        link_el = entry.find("a:link[@rel='alternate']", ns) or entry.find("a:link", ns)
        link = (link_el.attrib.get("href") if link_el is not None else "") or ""
        desc = hts.strip_html((entry.findtext("a:summary", "", ns) or "") + " " + (entry.findtext("a:content", "", ns) or ""))
        dt = norm_date(entry.findtext("a:published", "", ns) or entry.findtext("a:updated", "", ns))
        if not title or not link.startswith("https://"):
            continue
        if not RSS_AI_RE.search(f"{title} {desc[:600]}"):
            continue
        out.append({"org": name, "url": link, "title": title, "date": dt, "snippet": desc[:4000]})
    return out


def _enrich_web_direct(cand: dict[str, Any]) -> dict[str, Any]:
    url = cand["url"]
    if len(cand.get("raw_text") or "") >= 1800:
        return cand
    try:
        target = cand.get("html_url") or url
        raw, ctype = http_get(target, timeout=14, max_bytes=400_000)
        if "html" in ctype or "text" in ctype:
            txt = hts.strip_html(raw)
            if len(txt) > len(cand.get("raw_text") or ""):
                cand["raw_text"] = txt[:12000]
                cand["extracted_via"] = "direct_http"
    except Exception:
        pass
    return cand


def _enrich_epmc_fulltext(cand: dict[str, Any]) -> dict[str, Any]:
    pmcid = cand.get("pmcid")
    if not pmcid:
        return cand
    api_url = f"https://www.ebi.ac.uk/europepmc/webservices/rest/{pmcid}/fullTextXML"
    try:
        raw, _ = http_get(api_url, timeout=16, max_bytes=600_000)
        if "<body" in raw:
            body_part = raw.split("<body", 1)[1].split("</body>", 1)[0]
            body_txt = hts.strip_html(body_part)
            if len(body_txt) >= 800:
                cand["raw_text"] = (cand.get("abstract", "") + "\n\n" + body_txt)[:12000]
                cand["extracted_via"] = "epmc_fulltext_xml"
    except Exception:
        pass
    return cand


def run_pool_b_free_apis(out_file: Path, existing_ids: set[str], existing_titles: list[str]) -> list[dict[str, Any]]:
    if out_file.is_file():
        data = json.loads(out_file.read_text("utf-8"))
        print(f"[Pool B] Resumed {len(data)} free-API items from {out_file.name}", flush=True)
        return data
    print("[Pool B] Running HN Algolia (30), arXiv (16), Europe PMC OA (10), RSS feeds (25)...", flush=True)
    hn_rows: list[dict[str, Any]] = []
    arxiv_rows: list[dict[str, Any]] = []
    epmc_rows: list[dict[str, Any]] = []
    rss_rows: list[dict[str, Any]] = []

    with concurrent.futures.ThreadPoolExecutor(max_workers=8) as ex:
        f_hn = [ex.submit(_fetch_hn_query, q) for q in HN_QUERIES]
        f_arx = [ex.submit(_fetch_arxiv_query, q) for q in ARXIV_QUERIES]
        f_epmc = [ex.submit(_fetch_epmc_query, q) for q in EPMC_QUERIES]
        f_rss = [ex.submit(_fetch_rss_feed, name, u) for name, u in RSS_FEEDS]
        for f in concurrent.futures.as_completed(f_hn):
            hn_rows.extend(f.result())
        for f in concurrent.futures.as_completed(f_arx):
            arxiv_rows.extend(f.result())
        for f in concurrent.futures.as_completed(f_epmc):
            epmc_rows.extend(f.result())
        for f in concurrent.futures.as_completed(f_rss):
            rss_rows.extend(f.result())

    print(f"[Pool B] Raw discovered: HN={len(hn_rows)} arXiv={len(arxiv_rows)} EuropePMC={len(epmc_rows)} RSS={len(rss_rows)}", flush=True)

    seen: set[str] = set()
    to_fetch: list[dict[str, Any]] = []
    for r in hn_rows:
        u = r["url"]
        plat = "hn" if "news.ycombinator.com" in u else "web"
        if is_blocked_url(u, plat)[0]:
            continue
        try:
            canon = gate.canonical(u)
        except ValueError:
            continue
        if canon in existing_ids or canon in seen:
            continue
        if ap_sync.is_near_duplicate_title(r["title"], existing_titles):
            continue
        seen.add(canon)
        to_fetch.append({
            "pool": "B_hn_algolia",
            "platform": plat,
            "source_channel": "hn_algolia",
            "url": u,
            "canonical_url": canon,
            "hn_url": r["hn_url"],
            "title": r["title"],
            "author": r["author"],
            "organization": "Hacker News" if plat == "hn" else guess_org_from_url(u),
            "date": r["date"],
            "points": r["points"],
            "comments": r["comments"],
            "source_type_hint": "community-discussion" if plat == "hn" else "engineering-blog",
            "raw_text": r["story_text"],
            "query": r["query"],
        })

    for r in arxiv_rows:
        u = r["url"]
        try:
            canon = gate.canonical(u)
        except ValueError:
            continue
        if canon in existing_ids or canon in seen:
            continue
        if ap_sync.is_near_duplicate_title(r["title"], existing_titles):
            continue
        seen.add(canon)
        to_fetch.append({
            "pool": "B_arxiv",
            "platform": "web",
            "source_channel": "arxiv_api",
            "url": u,
            "html_url": r["html_url"],
            "canonical_url": canon,
            "title": r["title"],
            "author": r["author"],
            "organization": "arXiv",
            "date": r["date"],
            "source_type_hint": "research-paper",
            "raw_text": f"ABSTRACT: {r['summary']}",
            "query": r["query"],
        })

    epmc_to_fetch: list[dict[str, Any]] = []
    for r in epmc_rows:
        u = r["url"]
        try:
            canon = gate.canonical(u)
        except ValueError:
            continue
        if canon in existing_ids or canon in seen:
            continue
        if ap_sync.is_near_duplicate_title(r["title"], existing_titles):
            continue
        seen.add(canon)
        epmc_to_fetch.append({
            "pool": "B_europe_pmc",
            "platform": "web",
            "source_channel": "europe_pmc",
            "pmcid": r["pmcid"],
            "url": u,
            "canonical_url": canon,
            "title": r["title"],
            "author": r["author"],
            "organization": r["organization"],
            "date": r["date"],
            "source_type_hint": "research-paper",
            "abstract": r["abstract"],
            "raw_text": f"ABSTRACT: {r['abstract']}",
            "query": r["query"],
        })

    for r in rss_rows:
        u = r["url"]
        if is_blocked_url(u, "web")[0]:
            continue
        try:
            canon = gate.canonical(u)
        except ValueError:
            continue
        if canon in existing_ids or canon in seen:
            continue
        if ap_sync.is_near_duplicate_title(r["title"], existing_titles):
            continue
        seen.add(canon)
        to_fetch.append({
            "pool": "B_rss_eng",
            "platform": "web",
            "source_channel": "rss_eng_blog",
            "url": u,
            "canonical_url": canon,
            "title": r["title"],
            "author": "unknown",
            "organization": r["org"],
            "date": r["date"],
            "source_type_hint": "engineering-blog",
            "raw_text": r["snippet"],
            "query": r["org"],
        })

    print(f"[Pool B] Fetching full text for {len(to_fetch)} HN/arXiv/RSS + {len(epmc_to_fetch)} Europe PMC OA...", flush=True)
    enriched: list[dict[str, Any]] = []
    with concurrent.futures.ThreadPoolExecutor(max_workers=10) as ex:
        f1 = [ex.submit(_enrich_web_direct, c) for c in to_fetch]
        f2 = [ex.submit(_enrich_epmc_fulltext, c) for c in epmc_to_fetch]
        for f in concurrent.futures.as_completed(f1 + f2):
            enriched.append(f.result())

    kept: list[dict[str, Any]] = []
    stats = collections.Counter()
    for c in enriched:
        txt = str(c.get("raw_text") or "")
        ok, why = is_clean_text(c["title"], txt)
        if not ok:
            stats[why.split(":")[0]] += 1
            continue
        obs, vbon, bucket = compute_scores(c["title"], txt, c["url"])
        if obs < 6:
            stats["low_obstacle"] += 1
            continue
        c["tier_hint"] = guess_tier_hint(c["url"], c["source_channel"], txt)
        c["obstacle_score"] = obs
        c["vertical_bonus"] = vbon
        c["vertical_bucket"] = bucket
        c["raw_text_chars"] = len(txt)
        kept.append(c)
    kept.sort(key=lambda x: (-(x["obstacle_score"] + x["vertical_bonus"]), x["tier_hint"], x["title"]))
    out_file.write_text(json.dumps(kept, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"[Pool B] Kept {len(kept)} clean items (by pool={dict(collections.Counter(x['pool'] for x in kept))}, drops={dict(stats.most_common(6))})", flush=True)
    return kept


# ---------- Pool C: treg.to Vertical & Enterprise Sweep (Budget-Capped) ----------
def run_pool_c_treg(
    out_file: Path,
    existing_ids: set[str],
    existing_titles: list[str],
    max_budget: float,
    daily_budget: float,
    skip_reddit: bool = False,
) -> tuple[list[dict[str, Any]], dict[str, Any]]:
    if out_file.is_file():
        payload = json.loads(out_file.read_text("utf-8"))
        print(f"[Pool C] Resumed {len(payload['items'])} treg items from {out_file.name}", flush=True)
        return payload["items"], payload["meta"]

    cfg = jobs_mod.treg_config_path()
    require(cfg.is_file(), f"treg config not found at {cfg}")
    client = hts.StoryTregClient(
        cfg,
        max_budget_usd=max_budget,
        daily_budget_usd=daily_budget,
        free_only=False,
        ledger_path=hts.LEDGER_PATH,
    )

    items: list[dict[str, Any]] = []
    seen: set[str] = set()
    errors: list[str] = []

    def _add_exa_results(rows: list[dict[str, Any]], pool_name: str, q: str, default_stype: str) -> int:
        added = 0
        for r in rows:
            if not isinstance(r, dict):
                continue
            url = str(r.get("url") or "").strip()
            title = str(r.get("title") or "").strip()
            txt = str(r.get("text") or r.get("summary") or "").strip()
            if not txt and isinstance(r.get("highlights"), list):
                txt = "\n".join(str(h) for h in r["highlights"])
            plat = "web"
            if is_blocked_url(url, plat)[0]:
                continue
            try:
                canon = gate.canonical(url)
            except ValueError:
                continue
            if canon in existing_ids or canon in seen:
                continue
            if ap_sync.is_near_duplicate_title(title, existing_titles):
                continue
            ok, _ = is_clean_text(title, txt)
            if not ok:
                continue
            obs, vbon, bucket = compute_scores(title, txt, url)
            if obs < 6:
                continue
            seen.add(canon)
            author = str(r.get("author") or "unknown").strip() or "unknown"
            if author.lower() in ("exa", "none", "null"):
                author = "unknown"
            items.append({
                "pool": pool_name,
                "platform": "web",
                "source_channel": pool_name,
                "url": url,
                "canonical_url": canon,
                "title": title,
                "author": author[:100],
                "organization": guess_org_from_url(url),
                "date": norm_date(r.get("publishedDate")),
                "source_type_hint": default_stype,
                "tier_hint": guess_tier_hint(url, pool_name, txt),
                "obstacle_score": obs,
                "vertical_bonus": vbon,
                "vertical_bucket": bucket,
                "raw_text": txt[:12000],
                "raw_text_chars": len(txt),
                "query": q[:120],
                "extracted_via": "exa_contents_text",
            })
            added += 1
        return added

    # 1. Exa web search with inline text (numResults=10, ~$0.017/call -> ~$0.60 for 35 queries)
    print(f"[Pool C] Running {len(EXA_WEB_QUERIES)} Exa vertical/ERP/postmortem web searches...", flush=True)
    for i, q in enumerate(EXA_WEB_QUERIES, 1):
        if client.remaining_budget() < 0.03:
            print("[Pool C] Budget floor reached during Exa web sweep.", flush=True)
            break
        payload = {
            "query": q,
            "numResults": 10,
            "type": "auto",
            "excludeDomains": sorted(list(PAYWALL_DOMAINS | PROMO_VENDOR_DOMAINS | SOCIAL_WRAPPER_DOMAINS))[:25],
            "contents": {"text": {"maxCharacters": 8000}},
        }
        body, code, err = client._execute_call(
            "exa.web.search", payload, est_usd=0.017, max_cost_usd=0.05, label=f"exa_web:{q[:55]}", timeout=45
        )
        if body is None:
            errors.append(f"exa_web[{i}]: HTTP {code} {err[:100]}")
            if code in (402, 403):
                print(f"[Pool C] Stopping Exa web sweep on HTTP {code}: {err[:120]}", flush=True)
                break
            continue
        rows = body.get("results") or []
        added = _add_exa_results(rows, "C_exa_web", q, "engineering-blog")
        if i % 5 == 0 or i == len(EXA_WEB_QUERIES):
            print(f"  [Exa Web {i}/{len(EXA_WEB_QUERIES)}] +{added} (total kept={len(items)}, spend=${client.spend:.4f})", flush=True)

    # 2. Exa publications search (~$0.017/call -> ~$0.20 for 12 queries)
    print(f"[Pool C] Running {len(EXA_PUB_QUERIES)} Exa publication searches...", flush=True)
    for i, q in enumerate(EXA_PUB_QUERIES, 1):
        if client.remaining_budget() < 0.03:
            break
        payload = {
            "query": q,
            "category": "publication",
            "numResults": 10,
            "includeDomains": ["pmc.ncbi.nlm.nih.gov", "arxiv.org", "openreview.net", "aclanthology.org", "jmir.org", "medrxiv.org"],
            "contents": {"text": {"maxCharacters": 8000}},
        }
        body, code, err = client._execute_call(
            "exa.web.search.publications", payload, est_usd=0.017, max_cost_usd=0.05, label=f"exa_pub:{q[:55]}", timeout=45
        )
        if body is None:
            errors.append(f"exa_pub[{i}]: HTTP {code} {err[:100]}")
            if code in (402, 403):
                break
            continue
        rows = body.get("results") or []
        added = _add_exa_results(rows, "C_exa_pub", q, "research-paper")
        if i % 4 == 0 or i == len(EXA_PUB_QUERIES):
            print(f"  [Exa Pub {i}/{len(EXA_PUB_QUERIES)}] +{added} (total kept={len(items)}, spend=${client.spend:.4f})", flush=True)

    # 3. YouTube conference-talk search via treg (:free first, 200/day free) + yt-dlp captions
    print(f"[Pool C] Running {len(YT_QUERIES)} YouTube conference-talk searches (:free first)...", flush=True)
    yt_cands: list[dict[str, Any]] = []
    for q in YT_QUERIES:
        try:
            body = client.post("treg.youtube.search.videos", {"q": q}, est_usd=0.001, max_cost_usd=0.005, label=f"yt:{q[:50]}")
            rows = (body.get("output") or {}).get("videos") or body.get("videos") or body.get("rows") or []
            for v in rows[:6]:
                if not isinstance(v, dict):
                    continue
                url = str(v.get("url") or v.get("link") or "").strip()
                if not url and v.get("id"):
                    url = f"https://www.youtube.com/watch?v={v['id']}"
                if not url.startswith("https://"):
                    continue
                dur = hts.parse_duration_seconds(v.get("duration") or v.get("duration_seconds") or v.get("length"))
                if dur is not None and (dur < 600 or dur > 5400):
                    continue
                try:
                    canon = gate.canonical(url)
                except ValueError:
                    continue
                if canon in existing_ids or canon in seen:
                    continue
                title = str(v.get("title") or "").strip()
                if hts.is_junk_title(title) or BAD_TITLE_EXTRA.search(title):
                    continue
                if ap_sync.is_near_duplicate_title(title, existing_titles):
                    continue
                seen.add(canon)
                chan = str(v.get("channel") or v.get("author") or "YouTube").strip()
                yt_cands.append({
                    "pool": "C_youtube",
                    "platform": "youtube",
                    "source_channel": "youtube",
                    "url": url,
                    "canonical_url": canon,
                    "title": title,
                    "author": chan,
                    "organization": chan,
                    "date": "unknown",
                    "duration_sec": dur,
                    "source_type_hint": "interview-podcast",
                    "query": q,
                })
        except Exception as exc:
            errors.append(f"yt[{q[:30]}]: {exc}")

    print(f"[Pool C] Extracting captions via yt-dlp for up to {min(len(yt_cands), 28)} YouTube talks...", flush=True)
    yt_kept = 0
    for c in yt_cands[:28]:
        txt, via = hts.extract_youtube_text(c)
        ok, _ = is_clean_text(c["title"], txt)
        if not ok:
            continue
        obs, vbon, bucket = compute_scores(c["title"], txt, c["url"])
        if obs < 6:
            continue
        c.update({
            "raw_text": txt[:12000],
            "raw_text_chars": len(txt),
            "extracted_via": via,
            "tier_hint": "T2",
            "obstacle_score": obs,
            "vertical_bonus": vbon,
            "vertical_bucket": bucket,
        })
        items.append(c)
        yt_kept += 1
    print(f"  [YouTube] Kept {yt_kept} talks with clean captions.", flush=True)

    # 4. Strictly capped Reddit vertical search (max 40 raw, score>=25, comments>=10, T4)
    if not skip_reddit and client.remaining_budget() >= 0.05:
        print(f"[Pool C] Running capped Reddit vertical sweep (max 40 raw)...", flush=True)
        rd_raw: list[dict[str, Any]] = []
        for q in REDDIT_VERTICAL_QUERIES:
            if len(rd_raw) >= 40 or client.remaining_budget() < 0.02:
                break
            try:
                body = client.post("treg.reddit.search.posts", {"q": q}, est_usd=0.0012, max_cost_usd=0.005, label=f"rd:{q[:45]}")
                for row in hts.normalize_reddit_rows(body, q):
                    if len(rd_raw) >= 40:
                        break
                    sub = row["subreddit"].lower()
                    if sub in REDDIT_ALLOWED_EXTRA_BANS:
                        continue
                    if row["score"] < 25 or row["comments"] < 10:
                        continue
                    rd_raw.append(row)
            except Exception as exc:
                errors.append(f"reddit[{q[:30]}]: {exc}")
        rd_kept = 0
        for row in rd_raw[:15]:
            if client.remaining_budget() < 0.02:
                break
            try:
                canon = gate.canonical(row["url"])
            except ValueError:
                continue
            if canon in existing_ids or canon in seen:
                continue
            try:
                txt, via = hts.extract_reddit_text(client, row)
            except Exception:
                continue
            ok, _ = is_clean_text(row["title"], txt)
            if not ok:
                continue
            obs, vbon, bucket = compute_scores(row["title"], txt, row["url"])
            if obs < 7:
                continue
            seen.add(canon)
            items.append({
                "pool": "C_reddit",
                "platform": "reddit",
                "source_channel": "reddit",
                "url": row["url"],
                "canonical_url": canon,
                "title": row["title"],
                "author": row["author"],
                "organization": row["organization"],
                "date": row["date"],
                "score": row["score"],
                "comments": row["comments"],
                "source_type_hint": "community-discussion",
                "tier_hint": "T4",
                "obstacle_score": obs,
                "vertical_bonus": vbon,
                "vertical_bucket": bucket,
                "raw_text": txt[:12000],
                "raw_text_chars": len(txt),
                "extracted_via": via,
                "query": row["query"],
            })
            rd_kept += 1
        print(f"  [Reddit] Discovered {len(rd_raw)} qualified threads -> kept {rd_kept}.", flush=True)

    meta = {
        "treg_spend_usd": round(client.spend, 6),
        "treg_daily_spend_usd": round(client.prior_daily_spend + client.spend, 6),
        "treg_calls": len(client.calls),
        "errors": errors,
        "by_pool": dict(collections.Counter(x["pool"] for x in items)),
    }
    out_file.write_text(json.dumps({"meta": meta, "items": items}, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"[Pool C] Done: {len(items)} items kept, spend=${client.spend:.4f}, calls={len(client.calls)}", flush=True)
    return items, meta


def merge_and_rank(pools: list[list[dict[str, Any]]], out_dir: Path, existing_ids: set[str]) -> dict[str, Any]:
    seen: set[str] = set()
    merged: list[dict[str, Any]] = []
    for plist in pools:
        for item in plist:
            canon = item.get("canonical_url")
            if not canon or canon in existing_ids or canon in seen:
                continue
            seen.add(canon)
            merged.append(item)

    # Sort prioritizing T1/T2, vertical bonus, and obstacle score
    tier_rank = {"T1": 0, "T2": 1, "T3": 2, "T4": 3, "T5": 4}
    merged.sort(key=lambda x: (
        -(x["obstacle_score"] + x["vertical_bonus"]),
        tier_rank.get(x.get("tier_hint", "T3"), 3),
        x["title"],
    ))
    for i, c in enumerate(merged, 1):
        c["cand_id"] = f"mc_{i:04d}"

    summary = {
        "generated_at": datetime.now(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z"),
        "total_clean_candidates": len(merged),
        "by_pool": dict(collections.Counter(c["pool"] for c in merged)),
        "by_tier_hint": dict(collections.Counter(c.get("tier_hint", "T3") for c in merged)),
        "by_vertical_bucket": dict(collections.Counter(c.get("vertical_bucket", "horizontal") for c in merged)),
        "by_platform": dict(collections.Counter(c.get("platform", "web") for c in merged)),
        "top_domains": collections.Counter(clean_domain(c["url"]) for c in merged).most_common(20),
    }
    (out_dir / "02_candidates_clean.json").write_text(
        json.dumps({"summary": summary, "candidates": merged}, indent=2, ensure_ascii=False) + "\n",
        encoding="utf-8",
    )
    (out_dir / "00_harvest_summary.json").write_text(json.dumps(summary, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    return summary


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--out", type=Path, default=DEFAULT_OUT)
    parser.add_argument("--local-cache-dir", type=Path, default=None)
    parser.add_argument("--max-budget", type=float, default=6.0)
    parser.add_argument("--daily-budget", type=float, default=20.0)
    parser.add_argument("--skip-treg", action="store_true")
    parser.add_argument("--skip-reddit", action="store_true")
    args = parser.parse_args(argv)

    args.out.mkdir(parents=True, exist_ok=True)
    existing_ids = fp.load_existing_identities(ROOT)
    existing_titles = hts.load_existing_titles(ROOT)
    print(f"Loaded {len(existing_ids)} existing identities and {len(existing_titles)} titles.", flush=True)

    pool_a = run_pool_a_local_cache(args.local_cache_dir, args.out / "pool_a_local.json", existing_ids, existing_titles)
    pool_b = run_pool_b_free_apis(args.out / "pool_b_free_apis.json", existing_ids, existing_titles)
    pool_c: list[dict[str, Any]] = []
    treg_meta: dict[str, Any] = {"treg_spend_usd": 0.0}
    if not args.skip_treg:
        pool_c, treg_meta = run_pool_c_treg(
            args.out / "pool_c_treg.json",
            existing_ids,
            existing_titles,
            max_budget=args.max_budget,
            daily_budget=args.daily_budget,
            skip_reddit=args.skip_reddit,
        )
    summary = merge_and_rank([pool_b, pool_c, pool_a], args.out, existing_ids)
    summary["treg"] = treg_meta
    print(json.dumps(summary, indent=2))
    return 0


if __name__ == "__main__":
    sys.exit(main())
