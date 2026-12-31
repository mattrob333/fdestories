#!/usr/bin/env python3
"""Sync recent Forward-Deployed Engineer job postings via treg.to.

3-tier acquisition:
  Tier 1 ($0 FREE): Curated employer ATS boards in content/fde_ats_boards.json
                    via `treg.companies.jobs:free` (ats + board only).
  Tier 2 (paid direct-ATS discovery): Direct calls to `jobspipe.jobs.search`
                    (with direct ATS `source_or`, `include_technologies`, and
                    delta cursor state) plus bounded `hirebase.jobs.search`
                    backfill (`exclude_job_board: ["linkedin"]`).
  Tier 3 (optional fallback, default OFF): `crawl4ai.jobs.search`, only when
                    --allow-aggregator-fallback is set and direct tiers yield
                    fewer than 25 fresh roles.

Reads credentials from FDE_TREG_CONFIG or ~/.treg/config.json. Never prints,
logs, or commits tokens. Stores spend ledger and cursors under .autopilot/.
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
import urllib.error
import urllib.parse
import urllib.request
import uuid
from datetime import date, datetime, timedelta, timezone
from pathlib import Path
from typing import Any

import validate_content as gate
from validate_content import ROOT, require

STATE = ROOT / ".autopilot"
LEDGER_PATH = STATE / "treg_jobs_ledger.jsonl"
JOBSPIPE_STATE_PATH = STATE / "jobspipe_state.json"
BOARDS_MANIFEST_PATH = "content/fde_ats_boards.json"
TAXONOMY_PATH = "content/taxonomy.json"
INDEX_PUBLIC_PATH = "public/api/index.json"
JOBS_CONTENT = "content/jobs.json"
JOBS_PUBLIC = "public/api/jobs.json"

USER_AGENT = "fdestories-jobs-sync/2.0 (+https://fdestories.com/jobs)"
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
    "teamtailor.com": "teamtailor",
    "pinpointhq.com": "pinpoint",
    "breezy.hr": "breezy",
}
DIRECT_ATS_NAMES = set(DIRECT_ATS_HOSTS.values()) | {"direct"}
JOBSPIPE_DIRECT_SOURCES = [
    "greenhouse", "ashby", "lever", "workday", "workable",
    "smartrecruiters", "breezy", "teamtailor", "pinpoint", "ycombinator",
]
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
    "jobgether", "talent solutions", "sd solutions", "micro1", "turing.com",
)
BAD_FDE_TERMS = re.compile(
    r"\b(?:front desk|field dental|full disk encryption|flight data|food delivery|federal deposit)\b",
    re.I,
)
SALES_EXCLUDE_RE = re.compile(
    r"\b(?:account executive|sales development|business development representative|bdr|sdr|"
    r"customer support representative|customer care|help desk technician|call center agent|"
    r"recruiter|talent acquisition)\b",
    re.I,
)
FDE_FULL_RE = re.compile(r"\bforward[- ]deployed\b|\bforward[- ]deployment\b", re.I)
FDE_ABBR_RE = re.compile(r"\bfde\b", re.I)
FDE_ROLE_HINT_RE = re.compile(
    r"\b(?:engineer|ai|ml|software|solutions|architect|data|technical|deployment|scientist|developer|strategist)\b",
    re.I,
)
DEPLOYMENT_STRATEGIST_RE = re.compile(r"\bdeployment strategist\b", re.I)
ADJACENT_TITLE_RE = re.compile(
    r"\b(?:ai deployment engineer|applied ai engineer|field ai engineer|"
    r"solutions? engineer|solutions? architect|customer engineer|"
    r"forward[- ]deployed)\b",
    re.I,
)
AI_TERM_RE = re.compile(
    r"\b(?:llm|llms|large language model|generative ai|gen ?ai|machine learning|rag\b|"
    r"agentic|ai agents?|foundation model|ai platform|inference|copilot|nlp|openai|anthropic|claude)\b",
    re.I,
)
DELIVERY_TERM_RE = re.compile(
    r"\b(?:customer|customers|client|clients|enterprise deployment|production rollout|"
    r"implementation|field|integration|integrations|forward[- ]deployed|pilot|pilots|onboarding)\b",
    re.I,
)
CLOSED_MARKERS = (
    "job not found",
    "no longer accepting applications",
    "this job has been closed",
    "position has been filled",
    "sorry, this job is closed",
)
ATS_CHECK_HOSTS = (
    "greenhouse.io", "lever.co", "ashbyhq.com", "workable.com", "smartrecruiters.com",
)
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

# Controlled platform alias -> canonical taxonomy.json platform slug.
PLATFORM_ALIASES: list[tuple[str, str]] = sorted([
    ("palantir foundry", "palantir-foundry"),
    ("foundry", "palantir-foundry"),
    ("palantir aip", "palantir-aip"),
    ("palantir gotham", "palantir-gotham"),
    ("openai whisper", "openai-whisper"),
    ("openai codex", "openai-codex"),
    ("openai", "openai"),
    ("chatgpt", "openai"),
    ("gpt-4", "openai"),
    ("gpt-5", "openai"),
    ("anthropic", "anthropic-claude"),
    ("claude code", "anthropic-claude"),
    ("claude", "anthropic-claude"),
    ("cohere north", "cohere-north"),
    ("cohere command", "cohere-command"),
    ("azure databricks", "azure-databricks"),
    ("azure gov openai", "azure-gov-openai"),
    ("databricks genie", "databricks-genie"),
    ("databricks apps", "databricks-apps"),
    ("databricks", "databricks"),
    ("snowflake cortex", "snowflake-cortex"),
    ("snowflake", "snowflake"),
    ("langgraph", "langgraph"),
    ("langsmith", "langsmith"),
    ("langchain", "langchain"),
    ("aws bedrock agentcore", "aws-bedrock-agentcore"),
    ("aws bedrock", "aws-bedrock"),
    ("amazon bedrock", "aws-bedrock"),
    ("bedrock", "aws-bedrock"),
    ("aws eks", "aws-eks"),
    ("amazon eks", "aws-eks"),
    ("aws lambda", "aws-lambda"),
    ("aws textract", "aws-textract"),
    ("aws transform", "aws-transform"),
    ("amazon msk", "amazon-msk"),
    ("opensearch", "amazon-opensearch-serverless"),
    ("strands agents", "strands-agents"),
    ("microsoft azure", "azure"),
    ("azure", "azure"),
    ("salesforce data cloud", "salesforce-data-cloud"),
    ("salesforce", "salesforce"),
    ("agentforce", "salesforce"),
    ("sap s/4hana", "sap-s4hana"),
    ("s/4hana", "sap-s4hana"),
    ("sap btp", "sap-btp"),
    ("sap ariba", "sap-ariba"),
    ("sap ecc", "sap-ecc"),
    ("sap document ai", "sap-document-ai"),
    ("microsoft fabric", "microsoft-fabric"),
    ("microsoft teams", "microsoft-teams"),
    ("ms teams", "microsoft-teams"),
    ("microsoft sharepoint", "microsoft-sharepoint"),
    ("sharepoint", "microsoft-sharepoint"),
    ("microsoft onedrive", "microsoft-onedrive"),
    ("power automate", "power-automate"),
    ("power platform", "microsoft-power-platform"),
    ("copilot studio", "microsoft-copilot-studio"),
    ("m365 copilot", "microsoft-365-copilot"),
    ("microsoft 365 copilot", "microsoft-365-copilot"),
    ("microsoft sentinel", "microsoft-sentinel"),
    ("microsoft purifier", "microsoft-purview"),
    ("microsoft purview", "microsoft-purview"),
    ("security copilot", "microsoft-security-copilot"),
    ("microsoft defender", "microsoft-defender-xdr"),
    ("dynamics 365", "dynamics-365-finance"),
    ("dataverse", "dataverse"),
    ("google gemini", "google-gemini"),
    ("gemini", "google-gemini"),
    ("google cloud run", "google-cloud-run"),
    ("cloud run", "google-cloud-run"),
    ("google cloud sql", "google-cloud-sql"),
    ("google cloud storage", "google-cloud-storage"),
    ("vertex ai", "vertex-ai"),
    ("vertex-ai", "vertex-ai"),
    ("bigquery", "bigquery"),
    ("redshift", "redshift"),
    ("servicenow", "servicenow"),
    ("workday financials", "workday-financials"),
    ("workday adaptive", "workday-adaptive-planning"),
    ("workday", "workday"),
    ("netsuite", "netsuite"),
    ("oracle", "oracle"),
    ("slack", "slack"),
    ("jira", "jira"),
    ("confluence", "confluence"),
    ("bitbucket", "bitbucket"),
    ("atlassian rovo", "atlassian-rovo"),
    ("freshdesk", "freshdesk"),
    ("zendesk", "zendesk"),
    ("intercom", "intercom"),
    ("hubspot", "hubspot"),
    ("quickbooks", "quickbooks"),
    ("bill.com", "bill-com"),
    ("stripe", "stripe"),
    ("shopify", "shopify"),
    ("greenhouse", "greenhouse"),
    ("linear", "linear"),
    ("github", "github"),
    ("whatsapp", "whatsapp"),
    ("notion ai", "notion-ai"),
    ("postgresql", "postgres"),
    ("pgvector", "postgres"),
    ("postgres", "postgres"),
    ("kubernetes", "kubernetes"),
    ("model context protocol", "mcp"),
    ("mcp", "mcp"),
    ("glean", "glean"),
    ("sierra agent os", "sierra-agent-os"),
    ("vapi", "vapi"),
    ("datadog", "datadog"),
    ("splunk soar", "splunk-soar"),
    ("splunk", "splunk-enterprise-security"),
    ("crowdstrike", "crowdstrike-falcon"),
    ("guidewire", "guidewire"),
    ("duck creek", "duck-creek"),
    ("hl7 fhir", "hl7-fhir"),
    ("fhir", "hl7-fhir"),
    ("epic", "epic"),
    ("ironclad", "ironclad"),
    ("coupa", "coupa"),
    ("snorkel", "snorkel"),
    ("dataiku", "dataiku"),
    ("braintrust", "braintrust"),
    ("fiddler ai", "fiddler-ai"),
    ("cursor", "cursor"),
    ("replit", "replit"),
    ("railway", "railway"),
    ("docker", "docker"),
    ("playwright", "playwright"),
    ("pipecat", "pipecat"),
    ("livekit", "livekit"),
    ("twilio", "twilio"),
    ("deepgram", "deepgram"),
    ("elevenlabs", "elevenlabs"),
    ("autogen", "autogen"),
    ("crewai", "crewai"),
    ("llamaindex", "llamaindex"),
    ("dspy", "dspy"),
    ("pydantic ai", "pydantic-ai"),
    ("pydantic-ai", "pydantic-ai"),
    ("haystack", "haystack"),
    ("vllm", "vllm"),
    ("ollama", "ollama"),
    ("huggingface", "huggingface"),
    ("hugging face", "huggingface"),
    ("supabase", "supabase"),
    ("pinecone", "pinecone"),
    ("weaviate", "weaviate"),
    ("qdrant", "qdrant"),
    ("elasticsearch", "elasticsearch"),
    ("bm25", "bm25"),
    ("dbt", "dbt"),
    ("airflow", "airflow"),
    ("kafka", "kafka"),
    ("n8n", "n8n"),
    ("zapier", "zapier"),
    ("harvey", "harvey"),
    ("box", "box"),
    ("git", "git"),
], key=lambda item: len(item[0]), reverse=True)

# Normalized engineering/AI skill aliases (lowercase match -> display label).
SKILL_ALIASES: list[tuple[str, str]] = sorted([
    ("python", "Python"),
    ("typescript", "TypeScript"),
    ("javascript", "JavaScript"),
    ("golang", "Go"),
    ("rust", "Rust"),
    ("java", "Java"),
    ("c++", "C++"),
    ("sql", "SQL"),
    ("rag", "RAG"),
    ("retrieval-augmented generation", "RAG"),
    ("retrieval augmented generation", "RAG"),
    ("llm evaluation", "LLM Evaluation"),
    ("evaluations", "Evals"),
    ("evals", "Evals"),
    ("prompt engineering", "Prompt Engineering"),
    ("fine-tuning", "Fine-tuning"),
    ("fine tuning", "Fine-tuning"),
    ("agentic", "Agents"),
    ("ai agents", "Agents"),
    ("multi-agent", "Multi-Agent"),
    ("tool calling", "Tool Calling"),
    ("function calling", "Tool Calling"),
    ("observability", "Observability"),
    ("terraform", "Terraform"),
    ("ci/cd", "CI/CD"),
    ("rest api", "APIs"),
    ("graphql", "GraphQL"),
    ("grpc", "gRPC"),
    ("fastapi", "FastAPI"),
    ("react", "React"),
    ("next.js", "Next.js"),
    ("node.js", "Node.js"),
    ("pytorch", "PyTorch"),
    ("voice ai", "Voice AI"),
    ("sso", "SSO/RBAC"),
    ("rbac", "SSO/RBAC"),
    ("oauth", "OAuth"),
    ("soc 2", "SOC 2"),
    ("hipaa", "HIPAA"),
    ("fedramp", "FedRAMP"),
    ("etl", "ETL"),
    ("spark", "Spark"),
    ("machine learning", "ML"),
    ("vector database", "Vector DB"),
    ("embeddings", "Embeddings"),
    ("semantic search", "Search"),
    ("docker", "Docker"),
    ("kubernetes", "Kubernetes"),
], key=lambda item: len(item[0]), reverse=True)

# Sector weighted phrases mapped to canonical 13 taxonomy.json industries.
SECTOR_RULES: dict[str, list[str]] = {
    "financial-services": ["financial services", "fintech", "banking", "hedge fund", "asset management", "payments", "capital markets", "accounts payable", "reconciliation", "cfo", "trading"],
    "healthcare": ["healthcare", "hospital", "clinical", "patient", "physician", "ehr", "emr", "hipaa", "medical", "health system"],
    "life-sciences": ["life sciences", "biotech", "pharmaceutical", "pharma", "clinical trial", "drug discovery", "therapeutics"],
    "defense-gov": ["defense", "federal", "government", "public sector", "dod", "fedramp", "il5", "il6", "national security", "intelligence community"],
    "legal": ["legal", "law firm", "attorney", "litigation", "ediscovery", "contract review", "general counsel"],
    "manufacturing": ["manufacturing", "factory", "industrial", "supply plant", "robotics", "assembly line", "quality inspection"],
    "logistics-supply-chain": ["logistics", "supply chain", "freight", "shipping", "warehouse", "fleet", "customs", "carrier"],
    "retail-ecommerce": ["retail", "e-commerce", "ecommerce", "shopify", "merchant", "checkout", "storefront", "consumer brands"],
    "telecom": ["telecom", "telecommunications", "telco", "5g", "network operator", "wireless carrier"],
    "energy-utilities": ["energy", "utilities", "power grid", "oil and gas", "renewable", "solar", "nuclear"],
    "media-entertainment": ["media", "entertainment", "streaming", "publishing", "broadcast", "gaming", "audio synthesis"],
    "insurance": ["insurance", "insurer", "underwriting", "claims", "policyholder", "actuarial"],
}

PROBLEM_KEYWORD_MAP: dict[str, tuple[str, ...]] = {
    "evaluation-measurement": ("eval", "evaluation", "benchmark", "regression", "golden set", "accuracy"),
    "hallucination-reliability": ("hallucination", "grounding", "reliability", "accuracy", "verification"),
    "latency-cost": ("latency", "cost", "throughput", "inference", "optimization", "token"),
    "data-quality-silos": ("data quality", "pipeline", "etl", "silo", "ingestion", "snowflake", "databricks"),
    "security-compliance-rbac": ("security", "rbac", "acl", "soc 2", "hipaa", "fedramp", "compliance", "permissions"),
    "production-monitoring-drift": ("observability", "monitoring", "tracing", "telemetry", "drift"),
    "workflow-orchestration": ("workflow", "orchestration", "agentic", "agents", "multi-step", "automation"),
    "legacy-integration": ("legacy", "erp", "integration", "mainframe", "on-prem", "sap", "netsuite"),
    "unstructured-documents": ("pdf", "document", "ocr", "extraction", "parsing", "unstructured"),
    "agent-excessive-agency": ("guardrails", "approval", "human-in-the-loop", "permissions", "tool calling"),
}

BOILERPLATE_RE = re.compile(
    r"\b(?:equal opportunity employer|we do not discriminate|all qualified applicants|"
    r"reasonable accommodation|california privacy notice|e-verify|benefits include|"
    r"compensation philosophy|pay transparency)\b",
    re.I,
)


class BudgetExceededError(RuntimeError):
    """Raised before making a call that would exceed --max-budget."""


def treg_config_path() -> Path:
    override = os.environ.get("FDE_TREG_CONFIG", "").strip()
    return Path(override) if override else (Path.home() / ".treg" / "config.json")


def utc_today_str() -> str:
    return datetime.now(timezone.utc).strftime("%Y-%m-%d")


def utc_now_iso() -> str:
    return datetime.now(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z")


def is_fde_role(title: str, description: str = "", lane: str = "explicit") -> bool:
    t = " ".join(str(title or "").split()).strip()
    if not t or BAD_FDE_TERMS.search(t) or SALES_EXCLUDE_RE.search(t):
        return False
    if FDE_FULL_RE.search(t):
        return True
    if FDE_ABBR_RE.search(t) and FDE_ROLE_HINT_RE.search(t):
        return True
    if DEPLOYMENT_STRATEGIST_RE.search(t):
        hay = f"{t} {description or ''}"
        if AI_TERM_RE.search(hay) or lane == "explicit":
            return bool(AI_TERM_RE.search(hay) or "palantir" in hay.lower() or "software" in hay.lower())
    if lane == "adjacent" and ADJACENT_TITLE_RE.search(t):
        hay = f"{t} {description or ''}"
        return bool(AI_TERM_RE.search(hay) and DELIVERY_TERM_RE.search(hay))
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


def strip_html_text(raw: Any, max_len: int = 8000) -> str:
    s = str(raw or "")
    s = re.sub(r"<(script|style)\b[^>]*>.*?</\1>", " ", s, flags=re.I | re.S)
    s = html.unescape(s)
    s = re.sub(r"<[^>]+>", " ", s)
    s = re.sub(r"[\x00-\x1f\x7f\u202a-\u202e\u2066-\u2069]", " ", s)
    s = " ".join(s.split()).strip()
    if len(s) > max_len:
        s = s[:max_len].rsplit(" ", 1)[0].strip()
    return s


def strip_text(raw: Any, max_len: int = 160) -> str:
    s = strip_html_text(raw, max_len=max_len + 80)
    if len(s) > max_len:
        s = s[:max_len].rsplit(" ", 1)[0].strip()
    return s


def sanitize_summary(raw_summary: str, raw_description: str, title: str, company: str = "", max_len: int = 260) -> str:
    """Extract 1-2 clean plain-text sentences safe for validate_content.clean()."""
    source = raw_summary.strip() if raw_summary and raw_summary.strip() else raw_description
    text = strip_html_text(source, max_len=2400)
    if not text:
        return ""
    text = re.sub(r"https?://\S+|www\.\S+", " ", text)
    text = re.sub(r"\S+@\S+\.\S+", " ", text)
    if company:
        comp_re = re.escape(" ".join(company.split()))
        text = re.sub(rf"^(?:about\s+{comp_re}|about\s+the\s+(?:role|team|company))\s*[:\-–—]?\s*", "", text, flags=re.I)
    text = re.sub(r"\b(?:about us|role overview|overview|job description|the role|what you will do)\s*:?\s*", "", text, flags=re.I)
    text = re.sub(r"^about\s+(?=[A-Z])", "", text)
    text = " ".join(text.split()).strip()
    title_low = " ".join(title.lower().split())
    if title_low and text.lower().startswith(title_low):
        text = text[len(title_low):].lstrip(" -:.,|")

    sentences = re.split(r"(?<=[.!?])\s+", text)
    picked: list[str] = []
    total = 0
    for sent in sentences:
        sent = sent.strip(" -*•|:")
        if len(sent) < 28:
            continue
        if BOILERPLATE_RE.search(sent):
            continue
        if total + len(sent) + (1 if picked else 0) > max_len:
            if not picked:
                clipped = sent[:max_len].rsplit(" ", 1)[0].rstrip(",;:- ")
                if clipped:
                    picked.append(clipped + "…")
            break
        picked.append(sent)
        total += len(sent) + 1
        if len(picked) >= 2 or total >= 165:
            break
    candidate = " ".join(picked).strip()
    if not candidate:
        return ""
    # Strip patterns that validate_content.py clean() forbids in external text.
    candidate = re.sub(r"\bwave\s*[1-9]\b", "phase", candidate, flags=re.I)
    candidate = re.sub(r"\bintake/", "submissions/", candidate, flags=re.I)
    candidate = re.sub(r"\bsource excerpt\b", "posting note", candidate, flags=re.I)
    candidate = re.sub(r"\bdata:", "info:", candidate, flags=re.I)
    try:
        gate.clean(candidate)
    except Exception:
        return ""
    return candidate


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
        m_li = re.match(r"^https://(?:www\.)?linkedin\.com/jobs/view/(?:[^/]*-)?(\d+)/?$", cleaned, re.I)
        if m_li:
            cleaned = f"https://www.linkedin.com/jobs/view/{m_li.group(1)}"
        gate.canonical(cleaned)
        gate.clean(cleaned)
        return cleaned
    except Exception:
        return ""


def detect_ats(apply_url: str, hint: str = "") -> tuple[str, bool, str]:
    host = (urllib.parse.urlsplit(apply_url).hostname or "").lower().removeprefix("www.")
    for suffix, name in AGGREGATOR_HOSTS.items():
        if host == suffix or host.endswith("." + suffix):
            return name, False, "aggregator"
    for suffix, name in DIRECT_ATS_HOSTS.items():
        if host == suffix or host.endswith("." + suffix):
            return name, True, "direct_ats"
    h = strip_text(hint, 40).lower()
    if h in AGGREGATOR_HOSTS.values():
        return h, False, "aggregator"
    if h in DIRECT_ATS_NAMES:
        return h, True, "direct_ats"
    return "direct", True, "employer_site"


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
    if "metropolitan area" in low and any(
        c in low for c in ("new york", "san francisco", "seattle", "austin", "boston", "chicago", "los angeles", "atlanta", "denver")
    ):
        return "US"
    return ""


def normalize_work_mode(raw: Any, title: str = "", location: str = "", remote_flag: Any = None) -> str:
    if remote_flag is True:
        return "Remote"
    raw_low = str(raw or "").strip().lower()
    if "remote" in raw_low:
        return "Remote"
    if "hybrid" in raw_low:
        return "Hybrid"
    if "on-site" in raw_low or "onsite" in raw_low or "in-person" in raw_low:
        return "On-site"
    text = f"{raw or ''} {title or ''} {location or ''}".lower()
    if re.search(r"\bremote\b", text) and not re.search(r"\bhybrid\b", text):
        return "Remote"
    if re.search(r"\bhybrid\b", text):
        return "Hybrid"
    if re.search(r"\b(?:on-site|onsite|in-office|in office)\b", text):
        return "On-site"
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


def normalize_seniority(title: str, explicit: Any = "") -> str:
    t = str(title or "").lower()
    if re.search(r"\b(?:head of|director|vp\b|vice president|manager|lead\b|tech lead|team lead)\b", t):
        return "Lead/Manager"
    if re.search(r"\b(?:staff|principal|distinguished|fellow|architect)\b", t):
        return "Staff/Principal"
    if re.search(r"\b(?:senior|sr\.?)\b", t):
        return "Senior"
    if re.search(r"\b(?:junior|jr\.?|entry[- ]level|associate|new grad|graduate|intern)\b", t):
        return "Junior"
    if re.search(r"\b(?:mid[- ]level|engineer ii\b|level 2\b|l4\b)\b", t):
        return "Mid"

    ex = str(explicit or "").strip().lower()
    if not ex:
        return "Unspecified"
    if any(k in ex for k in ("executive", "director", "manager", "lead", "head")):
        return "Lead/Manager"
    if any(k in ex for k in ("staff", "principal")):
        return "Staff/Principal"
    if "senior" in ex:
        return "Senior"
    if any(k in ex for k in ("junior", "entry", "associate", "intern")):
        return "Junior"
    if "mid" in ex:
        return "Mid"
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
        period = str(raw.get("period") or raw.get("interval") or "yearly").lower()
        lo = raw.get("min")
        hi = raw.get("max")
        lo_n = int(round(float(lo))) if isinstance(lo, (int, float)) and lo > 0 else None
        hi_n = int(round(float(hi))) if isinstance(hi, (int, float)) and hi > 0 else None
        if not lo_n and not hi_n:
            return "", None, None
        suffix = "/hr" if "hour" in period else ("/mo" if "month" in period else "")
        if lo_n and hi_n and lo_n != hi_n:
            disp = f"{_fmt_money(lo_n, cur)}–{_fmt_money(hi_n, cur)}{suffix}"
        else:
            val = hi_n or lo_n or 0
            disp = f"{_fmt_money(val, cur)}{suffix}"
        sort_lo = lo_n if period.startswith("year") or "annual" in period else None
        sort_hi = hi_n if period.startswith("year") or "annual" in period else None
        return disp, sort_lo, sort_hi
    if isinstance(raw, str):
        disp = strip_text(raw, 60)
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
    if isinstance(raw, (int, float)) and raw > 1_000_000_000:
        try:
            sec = raw / 1000.0 if raw > 10_000_000_000 else raw
            return datetime.fromtimestamp(sec, tz=timezone.utc).strftime("%Y-%m-%d")
        except (OSError, ValueError, OverflowError):
            return ""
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


def load_taxonomy_sets(root: Path = ROOT) -> tuple[set[str], set[str]]:
    path = root / TAXONOMY_PATH
    if not path.is_file():
        return set(), set()
    try:
        tax = json.loads(path.read_text(encoding="utf-8"))
        return set(tax.get("platforms_used") or []), set(tax.get("industries") or [])
    except Exception:
        return set(), set()


def load_story_index(root: Path = ROOT) -> list[dict[str, Any]]:
    path = root / INDEX_PUBLIC_PATH
    if not path.is_file():
        return []
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
        stories = data.get("stories") or []
        return [s for s in stories if isinstance(s, dict) and s.get("id") and s.get("title")]
    except Exception:
        return []


def _alias_in_text(alias: str, text_low: str) -> bool:
    if any(ch in alias for ch in ("+", "/", ".")):
        return bool(re.search(r"(?<![a-z0-9])" + re.escape(alias) + r"(?![a-z0-9])", text_low))
    return bool(re.search(r"\b" + re.escape(alias) + r"\b", text_low))


def extract_platforms_and_skills(
    title: str,
    description: str,
    raw_skills: list[Any],
    valid_platforms: set[str],
) -> tuple[list[str], list[str]]:
    # Cut boilerplate tail to avoid matching unrelated benefit/legal words.
    desc_clean = strip_html_text(description, max_len=5000)
    desc_cut = BOILERPLATE_RE.split(desc_clean, maxsplit=1)[0]
    hint_text = " ".join(str(x) for x in raw_skills if x)
    text_low = f"{title} {hint_text} {desc_cut}".lower()

    platforms: list[str] = []
    seen_p: set[str] = set()
    for alias, slug in PLATFORM_ALIASES:
        if valid_platforms and slug not in valid_platforms:
            continue
        if slug in seen_p:
            continue
        if _alias_in_text(alias, text_low):
            seen_p.add(slug)
            platforms.append(slug)
            if len(platforms) >= 8:
                break

    skills: list[str] = []
    seen_s: set[str] = set()
    # Keep normalized raw technology slugs first if recognizable, else alias map.
    for item in raw_skills:
        s = strip_text(item, 36)
        if not s:
            continue
        sl = s.lower().replace("-", " ")
        mapped = None
        for alias, label in SKILL_ALIASES:
            if sl == alias:
                mapped = label
                break
        if mapped and mapped.lower() not in seen_s:
            seen_s.add(mapped.lower())
            skills.append(mapped)
    for alias, label in SKILL_ALIASES:
        if len(skills) >= 10:
            break
        if label.lower() in seen_s:
            continue
        if _alias_in_text(alias, text_low):
            seen_s.add(label.lower())
            skills.append(label)
    return platforms, skills[:10]


def infer_sector(
    title: str,
    description: str,
    raw_sector: str,
    sector_hint: str,
    valid_industries: set[str],
) -> str:
    if sector_hint and (not valid_industries or sector_hint in valid_industries):
        return sector_hint
    raw_norm = re.sub(r"[^a-z0-9]+", "-", str(raw_sector or "").strip().lower()).strip("-")
    if raw_norm and (not valid_industries or raw_norm in valid_industries):
        return raw_norm
    hay_title = str(title or "").lower()
    hay_desc = BOILERPLATE_RE.split(strip_html_text(description, max_len=2500), maxsplit=1)[0].lower()
    scores: list[tuple[int, str]] = []
    for ind, phrases in SECTOR_RULES.items():
        if valid_industries and ind not in valid_industries:
            continue
        pts = 0
        for p in phrases:
            if p in hay_title:
                pts += 3
            elif p in hay_desc:
                pts += 2
        if pts > 0:
            scores.append((pts, ind))
    if not scores:
        return ""
    scores.sort(reverse=True)
    top_pts, top_ind = scores[0]
    runner_pts = scores[1][0] if len(scores) > 1 else 0
    if top_pts >= 3 and (top_pts - runner_pts) >= 2:
        return top_ind
    return ""


def _parse_tier_num(tier_str: Any) -> int:
    m = re.match(r"^T([1-5])$", str(tier_str or "").strip().upper())
    return int(m.group(1)) if m else 0


def match_stories_and_problems(
    platforms: list[str],
    sector: str,
    skills: list[str],
    description: str,
    stories: list[dict[str, Any]],
) -> tuple[list[dict[str, Any]], list[str]]:
    if not stories:
        return [], []
    plat_set = set(platforms)
    text_low = f"{' '.join(skills)} {strip_html_text(description, max_len=1600)}".lower()
    inferred_problems: list[str] = []
    for prob, kws in PROBLEM_KEYWORD_MAP.items():
        if any(kw in text_low for kw in kws):
            inferred_problems.append(prob)
    prob_set = set(inferred_problems)

    scored: list[tuple[float, str, dict[str, Any], list[str]]] = []
    for st in stories:
        pts = 0.0
        reasons: list[str] = []
        st_plats = set(st.get("platforms_used") or [])
        shared_plats = sorted(plat_set & st_plats)
        if shared_plats:
            pts += 3.0 * len(shared_plats)
            reasons.append(shared_plats[0].replace("-", " "))
        st_probs = set(st.get("problem_types") or [])
        shared_probs = sorted(prob_set & st_probs)
        if shared_probs:
            pts += 2.0 * min(len(shared_probs), 2)
            if not reasons:
                reasons.append(shared_probs[0].replace("-", " "))
        st_inds = set(st.get("industries") or [])
        if sector and sector != "horizontal-enterprise" and sector in st_inds:
            pts += 2.0
            if not reasons:
                reasons.append(sector.replace("-", " "))
        if pts < 3.0 or not (shared_plats or shared_probs):
            continue
        tier_num = _parse_tier_num(st.get("evidence_tier"))
        tier_boost = 1.2 if tier_num in (1, 2) else (0.5 if tier_num == 3 else 0.0)
        scored.append((pts + tier_boost, str(st["id"]), st, shared_probs))

    scored.sort(key=lambda item: (-item[0], item[1]))
    matched_stories: list[dict[str, Any]] = []
    matched_problems: list[str] = []
    seen_p: set[str] = set()
    for _, sid, st, shared_probs in scored[:2]:
        shared_plats = sorted(plat_set & set(st.get("platforms_used") or []))
        if shared_plats:
            reason = f"Stack: {', '.join(p.replace('-', ' ') for p in shared_plats[:2])}"
        elif shared_probs:
            reason = f"Problem: {shared_probs[0].replace('-', ' ')}"
        else:
            reason = f"Sector: {sector.replace('-', ' ')}"
        try:
            gate.clean(reason)
        except Exception:
            reason = "Matched deployment"
        matched_stories.append({
            "id": sid,
            "title": strip_text(st.get("title"), 120),
            "tier": _parse_tier_num(st.get("evidence_tier")),
            "reason": strip_text(reason, 80),
        })
        for p in shared_probs:
            if p not in seen_p:
                seen_p.add(p)
                matched_problems.append(p)
    return matched_stories, matched_problems[:3]


def enrich_and_sanitize_job(
    row: dict[str, Any],
    valid_platforms: set[str],
    valid_industries: set[str],
    stories: list[dict[str, Any]],
) -> tuple[dict[str, Any] | None, str]:
    """Return (job, '') if valid and kept, else (None, reason)."""
    apply_url = clean_apply_url(str(row.get("apply_url") or ""))
    if not apply_url:
        return None, "invalid_url"
    title = strip_text(row.get("title"), 140)
    company = strip_text(row.get("company"), 80)
    if not title:
        return None, "missing_title"
    if not company:
        return None, "missing_company"
    desc_raw = str(row.get("description") or "")
    lane = str(row.get("_lane") or "explicit")
    if not is_fde_role(title, desc_raw, lane=lane):
        return None, "non_fde_role"
    if is_recruiter_noise(company, recruiter_agency=bool(row.get("recruiter_agency"))):
        return None, "recruiter_noise"
    if "on behalf of a partner company" in desc_raw.lower():
        return None, "recruiter_noise"

    ats, direct_ats, source_kind = detect_ats(apply_url, str(row.get("ats") or ""))
    if row.get("source_kind") in {"direct_ats", "employer_site", "aggregator"}:
        source_kind = str(row["source_kind"])
    if source_kind == "direct_ats":
        direct_ats = True

    platforms, skills = extract_platforms_and_skills(
        title, desc_raw, list(row.get("skills") or []), valid_platforms
    )
    sector = infer_sector(
        title,
        desc_raw,
        str(row.get("sector") or ""),
        str(row.get("sector_hint") or ""),
        valid_industries,
    )
    summary = sanitize_summary(str(row.get("requirements_summary") or ""), desc_raw, title, company=company)
    seniority = normalize_seniority(title, row.get("seniority"))
    matched_stories, matched_problems = match_stories_and_problems(
        platforms, sector, skills, desc_raw, stories
    )

    ghost_raw = row.get("ghost_score")
    ghost_score: float | None = None
    ghost_provider = ""
    if isinstance(ghost_raw, (int, float)) and not isinstance(ghost_raw, bool):
        ghost_score = round(float(ghost_raw), 2)
        ghost_provider = strip_text(row.get("ghost_score_provider"), 32).lower()

    verified_ats_at = normalize_date(row.get("verified_ats_at")) or ""
    last_seen_at = str(row.get("last_seen_at") or utc_now_iso())

    cleaned: dict[str, Any] = {
        "id": hashlib.sha256(gate.canonical(apply_url).encode("utf-8")).hexdigest()[:12],
        "title": title,
        "company": company,
        "company_domain": strip_text(row.get("company_domain"), 80).lower().removeprefix("www."),
        "location": strip_text(row.get("location"), 100),
        "country": strip_text(row.get("country"), 2).upper(),
        "work_mode": row.get("work_mode") if row.get("work_mode") in {"Remote", "Hybrid", "On-site", "Unspecified"} else "Unspecified",
        "employment_type": row.get("employment_type") if row.get("employment_type") in {"Full-time", "Contract", "Intern", "Part-time", "Unspecified"} else "Unspecified",
        "seniority": seniority,
        "salary_display": strip_text(row.get("salary_display"), 50),
        "salary_min": row.get("salary_min") if isinstance(row.get("salary_min"), int) else None,
        "salary_max": row.get("salary_max") if isinstance(row.get("salary_max"), int) else None,
        "posted_at": normalize_date(row.get("posted_at")),
        "last_seen_at": last_seen_at,
        "verified_ats_at": verified_ats_at,
        "ats": ats,
        "direct_ats": bool(direct_ats),
        "source_kind": source_kind,
        "apply_url": apply_url,
        "skills": skills,
        "platforms": platforms,
        "sector": sector,
        "summary": summary,
        "ghost_score": ghost_score,
        "ghost_score_provider": ghost_provider,
        "matched_stories": matched_stories,
        "matched_problems": matched_problems,
        "source": strip_text(row.get("source"), 36),
    }
    try:
        for k in ("title", "company", "company_domain", "location", "salary_display", "sector", "ats", "source", "summary", "ghost_score_provider"):
            if cleaned[k]:
                gate.clean(cleaned[k])
        for sk in cleaned["skills"]:
            gate.clean(sk)
    except Exception:
        return None, "clean_rejected"
    return cleaned, ""


def sanitize_job(row: dict[str, Any]) -> dict[str, Any] | None:
    """Backward-compatible wrapper around enrich_and_sanitize_job()."""
    job, _ = enrich_and_sanitize_job(row, set(), set(), [])
    return job


def dedupe_jobs(raw_rows: list[dict[str, Any]]) -> list[dict[str, Any]]:
    by_url: dict[str, dict[str, Any]] = {}
    by_key: dict[tuple[str, str, str], dict[str, Any]] = {}

    def rank(item: dict[str, Any]) -> tuple[int, int, int]:
        sk = item.get("source_kind")
        return (
            2 if sk == "direct_ats" else (1 if sk == "employer_site" else 0),
            1 if item.get("verified_ats_at") else 0,
            1 if item.get("salary_max") is not None else 0,
        )

    def merge(keep: dict[str, Any], other: dict[str, Any]) -> dict[str, Any]:
        if rank(other) > rank(keep):
            winner, loser = dict(other), keep
        else:
            winner, loser = dict(keep), other
        for fld in ("company_domain", "location", "country", "salary_display", "posted_at", "sector", "summary", "verified_ats_at", "ghost_score_provider"):
            if not winner.get(fld) and loser.get(fld):
                winner[fld] = loser[fld]
        for fld in ("salary_min", "salary_max"):
            if winner.get(fld) is None and loser.get(fld) is not None:
                winner[fld] = loser[fld]
        if winner.get("ghost_score") is None and loser.get("ghost_score") is not None:
            winner["ghost_score"] = loser["ghost_score"]
        if winner.get("work_mode") == "Unspecified" and loser.get("work_mode") != "Unspecified":
            winner["work_mode"] = loser["work_mode"]
        if winner.get("employment_type") == "Unspecified" and loser.get("employment_type") != "Unspecified":
            winner["employment_type"] = loser["employment_type"]
        if winner.get("seniority") == "Unspecified" and loser.get("seniority") != "Unspecified":
            winner["seniority"] = loser["seniority"]
        winner["skills"] = list(dict.fromkeys([*(winner.get("skills") or []), *(loser.get("skills") or [])]))[:10]
        winner["platforms"] = list(dict.fromkeys([*(winner.get("platforms") or []), *(loser.get("platforms") or [])]))[:8]
        if not winner.get("matched_stories") and loser.get("matched_stories"):
            winner["matched_stories"] = loser["matched_stories"]
        if not winner.get("matched_problems") and loser.get("matched_problems"):
            winner["matched_problems"] = loser["matched_problems"]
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
            0 if j.get("direct_ats") else 1,
            -(int(j["posted_at"].replace("-", "")) if j.get("posted_at") else 0),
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
            if resp.status in (404, 410):
                return False
            sample = resp.read(25000).decode("utf-8", errors="replace").lower()
            if len(sample) < 12000 and any(m in sample for m in CLOSED_MARKERS):
                return False
            return True
    except urllib.error.HTTPError as exc:
        if exc.code in (404, 410):
            return False
        return True
    except Exception:
        return True


def prune_closed_ats(jobs: list[dict[str, Any]]) -> tuple[list[dict[str, Any]], int]:
    targets = [
        j for j in jobs
        if not j.get("verified_ats_at")
        and any(h in (urllib.parse.urlsplit(j["apply_url"]).hostname or "").lower() for h in ATS_CHECK_HOSTS)
    ]
    if not targets:
        return jobs, 0
    dead: set[str] = set()
    live: set[str] = set()
    with concurrent.futures.ThreadPoolExecutor(max_workers=12) as pool:
        futs = {pool.submit(_check_ats_live, j["apply_url"]): j["id"] for j in targets}
        for fut in concurrent.futures.as_completed(futs):
            jid = futs[fut]
            try:
                if fut.result():
                    live.add(jid)
                else:
                    dead.add(jid)
            except Exception:
                continue
    today = utc_today_str()
    out: list[dict[str, Any]] = []
    for j in jobs:
        if j["id"] in dead:
            continue
        if j["id"] in live:
            j = dict(j)
            j["verified_ats_at"] = today
        out.append(j)
    return out, len(dead)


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


def sum_utc_day_spend(ledger_path: Path, utc_day: str) -> float:
    if not ledger_path.is_file():
        return 0.0
    total = 0.0
    for line in ledger_path.read_text(encoding="utf-8", errors="replace").splitlines():
        line = line.strip()
        if not line:
            continue
        try:
            rec = json.loads(line)
        except json.JSONDecodeError:
            continue
        day = str(rec.get("utc_day") or str(rec.get("at") or "")[:10])
        if day == utc_day:
            try:
                total += max(0.0, float(rec.get("cost_usd") or 0.0))
            except (TypeError, ValueError):
                pass
    return round(total, 6)


class TregClient:
    def __init__(
        self,
        cfg_path: Path,
        max_budget_usd: float,
        dry_run: bool,
        ledger_path: Path = LEDGER_PATH,
    ) -> None:
        cfg = json.loads(cfg_path.read_text(encoding="utf-8"))
        self.base_url = str(cfg.get("base_url") or "https://treg.to").rstrip("/")
        token = str(cfg.get("token") or "").strip()
        require(bool(token), "treg config missing token")
        self._token = token
        self.max_budget = float(max_budget_usd)
        self.dry_run = dry_run
        self.ledger_path = ledger_path
        self.utc_day = utc_today_str()
        self.run_id = uuid.uuid4().hex[:10]
        self.prior_day_spend = sum_utc_day_spend(ledger_path, self.utc_day)
        self.spend = 0.0

    @property
    def remaining_budget(self) -> float:
        return max(0.0, self.max_budget - self.prior_day_spend - self.spend)

    def log_event(self, rec: dict[str, Any]) -> None:
        if self.dry_run:
            return
        self.ledger_path.parent.mkdir(parents=True, exist_ok=True)
        with self.ledger_path.open("a", encoding="utf-8") as fh:
            fh.write(json.dumps(rec, ensure_ascii=False) + "\n")

    def post(
        self,
        tool_id: str,
        payload: dict[str, Any],
        est_usd: float,
        max_cost_usd: float | None = None,
        tier: str = "tier2",
        idempotency_key: str | None = None,
    ) -> tuple[dict[str, Any], float, str, int]:
        is_free_call = (est_usd == 0.0 and max_cost_usd == 0.0)
        if not is_free_call and (self.prior_day_spend + self.spend + est_usd > self.max_budget):
            raise BudgetExceededError(
                f"UTC-day budget cap reached before {tool_id}: prior=${self.prior_day_spend:.5f} "
                f"run=${self.spend:.5f} est=${est_usd:.5f} cap=${self.max_budget:.2f}"
            )
        headers = {
            "X-Treg-Token": self._token,
            "Content-Type": "application/json",
            "Accept": "application/json",
            "User-Agent": USER_AGENT,
        }
        if max_cost_usd is not None:
            headers["X-Treg-Route-Max-Cost"] = f"{max_cost_usd:.4f}"
        if idempotency_key:
            headers["Idempotency-Key"] = idempotency_key
        req = urllib.request.Request(
            f"{self.base_url}/call/{tool_id}",
            data=json.dumps(payload, ensure_ascii=False).encode("utf-8"),
            headers=headers,
            method="POST",
        )
        with urllib.request.urlopen(req, timeout=45) as resp:
            body = json.loads(resp.read().decode("utf-8", errors="replace"))
            cost = _extract_cost_usd(dict(resp.headers.items()), est_usd)
            treg_meta = body.get("_treg") if isinstance(body, dict) and isinstance(body.get("_treg"), dict) else {}
            served_by = str(treg_meta.get("served_by") or tool_id)
            self.spend += cost
            return body, cost, served_by, resp.status


def _extract_location_text(raw_loc: Any) -> str:
    if isinstance(raw_loc, str):
        return raw_loc.strip()
    if isinstance(raw_loc, dict):
        parts = [str(raw_loc.get(k) or "").strip() for k in ("name", "city", "region", "country")]
        if parts[0]:
            return parts[0]
        return ", ".join(p for p in parts[1:] if p)
    return ""


def parse_ats_board_rows(payload: Any, board_entry: dict[str, Any]) -> tuple[list[dict[str, Any]], int]:
    """Parse Greenhouse, Ashby, Lever, Workable, or SmartRecruiters board responses."""
    ats = str(board_entry.get("ats") or "").lower()
    raw_list: list[Any] = []
    if isinstance(payload, list):
        raw_list = payload
    elif isinstance(payload, dict):
        out_obj = payload.get("output") if isinstance(payload.get("output"), dict) else {}
        for candidate in (
            out_obj.get("jobs"),
            payload.get("jobs"),
            payload.get("jobPostings"),
            payload.get("results"),
            payload.get("content"),
        ):
            if isinstance(candidate, list):
                raw_list = candidate
                break
        if not raw_list and isinstance(payload.get("raw"), dict):
            raw_obj = payload["raw"]
            for candidate in (raw_obj.get("jobs"), raw_obj.get("jobPostings"), raw_obj.get("results"), raw_obj.get("content")):
                if isinstance(candidate, list):
                    raw_list = candidate
                    break
        if not raw_list and isinstance(payload.get("raw"), list):
            raw_list = payload["raw"]

    out: list[dict[str, Any]] = []
    invalid_count = 0
    company = str(board_entry.get("company_name") or "").strip()
    domain = str(board_entry.get("company_domain") or "").strip()
    sector_hint = str(board_entry.get("sector") or "").strip()
    today = utc_today_str()

    for j in raw_list:
        if not isinstance(j, dict):
            invalid_count += 1
            continue
        title = str(j.get("title") or j.get("text") or j.get("name") or j.get("job_title") or "").strip()
        apply_url = str(
            j.get("absolute_url")
            or j.get("applyUrl")
            or j.get("jobUrl")
            or j.get("hostedUrl")
            or j.get("application_link")
            or j.get("url")
            or j.get("shortcode_url")
            or ""
        ).strip()
        if not apply_url and ats == "smartrecruiters" and j.get("id"):
            apply_url = f"https://jobs.smartrecruiters.com/{board_entry.get('board')}/{j.get('id')}"
        if not apply_url and ats == "workable" and j.get("shortcode"):
            apply_url = f"https://apply.workable.com/{board_entry.get('board')}/j/{j.get('shortcode')}/"
        if not title or not apply_url:
            invalid_count += 1
            continue

        loc = _extract_location_text(j.get("location"))
        if not loc and isinstance(j.get("categories"), dict):
            loc = _extract_location_text(j["categories"].get("location"))
        if not loc and j.get("city"):
            loc = ", ".join(p for p in [str(j.get("city") or "").strip(), str(j.get("region") or "").strip(), str(j.get("country") or "").strip()] if p)
        country = infer_country(loc, str(j.get("country") or (j.get("location", {}).get("country") if isinstance(j.get("location"), dict) else "")))

        desc = str(
            j.get("descriptionPlain")
            or j.get("description")
            or j.get("content")
            or j.get("descriptionHtml")
            or ""
        )
        if not desc and isinstance(j.get("lists"), list):
            desc = " ".join(str(x.get("content") or "") for x in j["lists"] if isinstance(x, dict))

        work_raw = j.get("workplaceType") or j.get("workplace_type") or j.get("location_type") or ""
        remote_flag = True if j.get("isRemote") is True or j.get("remote") is True else None
        sal_raw = j.get("compensation") or j.get("salary") or j.get("salary_range")
        if isinstance(sal_raw, dict) and sal_raw.get("compensationTierSummary"):
            sal_disp, sal_min, sal_max = normalize_salary(str(sal_raw["compensationTierSummary"]))
        else:
            sal_disp, sal_min, sal_max = normalize_salary(sal_raw)

        posted_raw = j.get("updated_at") or j.get("publishedAt") or j.get("createdAt") or j.get("releasedDate") or j.get("published_on") or j.get("posted_at")

        out.append({
            "title": title,
            "company": company,
            "company_domain": domain,
            "location": loc,
            "country": country,
            "work_mode": normalize_work_mode(work_raw, title, loc, remote_flag),
            "employment_type": normalize_employment_type(j.get("employmentType") or j.get("employment_type") or (j.get("categories", {}).get("commitment") if isinstance(j.get("categories"), dict) else "")),
            "salary_display": sal_disp,
            "salary_min": sal_min,
            "salary_max": sal_max,
            "posted_at": posted_raw,
            "ats": ats,
            "direct_ats": True,
            "source_kind": "direct_ats",
            "verified_ats_at": today,
            "apply_url": apply_url,
            "skills": [],
            "sector": "",
            "sector_hint": sector_hint,
            "description": desc,
            "source": f"ats-{ats}",
            "_lane": "adjacent",
        })
    return out, invalid_count


def parse_jobspipe_rows(payload: dict[str, Any]) -> tuple[list[dict[str, Any]], int, str | None]:
    """Parse direct jobspipe.jobs.search or routed output.jobs payload."""
    rows: list[Any] = []
    meta = payload.get("metadata") if isinstance(payload.get("metadata"), dict) else {}
    if isinstance(payload.get("data"), list):
        rows = payload["data"]
    elif isinstance((payload.get("output") or {}).get("jobs"), list):
        rows = payload["output"]["jobs"]
    elif isinstance(payload.get("raw"), dict) and isinstance(payload["raw"].get("data"), list):
        rows = payload["raw"]["data"]
        meta = payload["raw"].get("metadata") if isinstance(payload["raw"].get("metadata"), dict) else meta

    next_delta_cursor = meta.get("next_delta_cursor") if isinstance(meta.get("next_delta_cursor"), str) else None
    out: list[dict[str, Any]] = []
    invalid_count = 0

    for j in rows:
        if not isinstance(j, dict):
            invalid_count += 1
            continue
        company = str(j.get("company") or j.get("company_name") or "").strip()
        title = str(j.get("job_title") or j.get("title") or "").strip()
        apply_url = str(j.get("final_url") or j.get("application_link") or j.get("url") or "").strip()
        if not company or not title or not apply_url:
            invalid_count += 1
            continue
        loc = str(j.get("location") or "").strip()
        sal_lo = j.get("min_annual_salary_usd")
        sal_hi = j.get("max_annual_salary_usd")
        sal_disp, sal_min, sal_max = ("", None, None)
        if sal_lo or sal_hi:
            sal_disp, sal_min, sal_max = normalize_salary({"min": sal_lo, "max": sal_hi, "currency": "USD", "period": "yearly"})
        sources_list = j.get("sources") if isinstance(j.get("sources"), list) else []
        ats_hint = ""
        if sources_list and isinstance(sources_list[0], dict):
            ats_hint = str(sources_list[0].get("provider") or "")
        ats, direct_ats, source_kind = detect_ats(apply_url, ats_hint)
        tech_slugs = j.get("technology_slugs") if isinstance(j.get("technology_slugs"), list) else []
        ghost = j.get("ghost_score")
        out.append({
            "title": title,
            "company": company,
            "company_domain": str(j.get("company_domain") or ""),
            "location": loc,
            "country": infer_country(loc, str(j.get("country_code") or "")),
            "work_mode": normalize_work_mode(j.get("work_arrangement"), title, loc, j.get("remote")),
            "employment_type": "Unspecified",
            "seniority": j.get("seniority") or "",
            "salary_display": sal_disp,
            "salary_min": sal_min,
            "salary_max": sal_max,
            "posted_at": j.get("date_posted"),
            "ats": ats,
            "direct_ats": direct_ats,
            "source_kind": source_kind,
            "apply_url": apply_url,
            "skills": list(tech_slugs),
            "sector": "",
            "description": str(j.get("description") or ""),
            "ghost_score": ghost if isinstance(ghost, (int, float)) else None,
            "ghost_score_provider": "jobspipe" if isinstance(ghost, (int, float)) else "",
            "source": "jobspipe-jobs",
            "_lane": "explicit",
        })
    return out, invalid_count, next_delta_cursor


def parse_hirebase_rows(payload: dict[str, Any]) -> tuple[list[dict[str, Any]], int]:
    """Parse direct hirebase.jobs.search or routed output.jobs payload."""
    rows: list[Any] = []
    if isinstance(payload.get("jobs"), list):
        rows = payload["jobs"]
    elif isinstance((payload.get("output") or {}).get("jobs"), list):
        rows = payload["output"]["jobs"]
    elif isinstance(payload.get("raw"), dict) and isinstance(payload["raw"].get("jobs"), list):
        rows = payload["raw"]["jobs"]

    out: list[dict[str, Any]] = []
    invalid_count = 0
    for j in rows:
        if not isinstance(j, dict):
            invalid_count += 1
            continue
        company = str(j.get("company_name") or "").strip()
        title = str(j.get("job_title_en") or j.get("job_title") or "").strip()
        apply_url = str(j.get("application_link") or "").strip()
        if not company or not title or not apply_url:
            invalid_count += 1
            continue
        loc = str(j.get("location_raw") or "").strip()
        ats, direct_ats, source_kind = detect_ats(apply_url, str(j.get("job_board") or ""))
        sal_disp, sal_min, sal_max = normalize_salary(j.get("salary_range"))
        skills = [*(j.get("technologies") or []), *(j.get("skills") or [])]
        cats = j.get("job_categories") or []
        out.append({
            "title": title,
            "company": company,
            "company_domain": str(j.get("company_link") or ""),
            "location": loc,
            "country": infer_country(loc, ""),
            "work_mode": normalize_work_mode(j.get("location_type"), title, loc),
            "employment_type": normalize_employment_type(j.get("job_type")),
            "seniority": j.get("experience_level") or "",
            "salary_display": sal_disp,
            "salary_min": sal_min,
            "salary_max": sal_max,
            "posted_at": j.get("date_posted"),
            "ats": ats,
            "direct_ats": direct_ats,
            "source_kind": source_kind,
            "apply_url": apply_url,
            "skills": skills,
            "sector": cats[0] if cats else "",
            "requirements_summary": str(j.get("requirements_summary") or ""),
            "description": str(j.get("description") or ""),
            "recruiter_agency": j.get("recruiter_agency") is True,
            "source": "hirebase-jobs",
            "_lane": "explicit",
        })
    return out, invalid_count


def parse_crawl4ai_rows(payload: dict[str, Any]) -> tuple[list[dict[str, Any]], int]:
    rows: list[Any] = []
    if isinstance(payload.get("rows"), list):
        rows = payload["rows"]
    elif isinstance((payload.get("output") or {}).get("jobs"), list):
        rows = payload["output"]["jobs"]
    out: list[dict[str, Any]] = []
    invalid_count = 0
    for j in rows:
        if not isinstance(j, dict):
            invalid_count += 1
            continue
        company = str(j.get("company") or "").strip()
        title = str(j.get("title") or "").strip()
        apply_url = str(j.get("url") or "").strip()
        if not company or not title or not apply_url:
            invalid_count += 1
            continue
        location = str(j.get("location") or "").strip()
        ats, direct_ats, source_kind = detect_ats(apply_url, str(j.get("source") or ""))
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
            "source_kind": source_kind,
            "apply_url": apply_url,
            "skills": [],
            "sector": "",
            "description": "",
            "source": "crawl4ai-jobs",
            "_lane": "explicit",
        })
    return out, invalid_count


def parse_routed_rows(payload: dict[str, Any]) -> tuple[list[dict[str, Any]], int, str]:
    """Dispatch routed `treg.companies.jobs.search` responses by `_treg.served_by` or row keys."""
    meta = payload.get("_treg") if isinstance(payload.get("_treg"), dict) else {}
    served_by = str(meta.get("served_by") or "").lower()
    if "jobspipe" in served_by:
        rows, inv, _ = parse_jobspipe_rows(payload)
        return rows, inv, served_by
    if "hirebase" in served_by:
        rows, inv = parse_hirebase_rows(payload)
        return rows, inv, served_by
    if "crawl4ai" in served_by:
        rows, inv = parse_crawl4ai_rows(payload)
        return rows, inv, served_by
    # Row-key sniffing fallback when served_by is absent.
    sample_list = (payload.get("output") or {}).get("jobs") or []
    sample = sample_list[0] if isinstance(sample_list, list) and sample_list and isinstance(sample_list[0], dict) else {}
    if "final_url" in sample or "job_title" in sample and "company" in sample:
        rows, inv, _ = parse_jobspipe_rows(payload)
        return rows, inv, served_by or "jobspipe-inferred"
    if "company_name" in sample or "application_link" in sample:
        rows, inv = parse_hirebase_rows(payload)
        return rows, inv, served_by or "hirebase-inferred"
    rows, inv = parse_crawl4ai_rows(payload)
    return rows, inv, served_by or "unknown"


def _raw_row_count(payload: Any) -> int:
    if isinstance(payload, list):
        return len(payload)
    if not isinstance(payload, dict):
        return 0
    for key in ("data", "jobs", "rows", "jobPostings", "results", "content"):
        val = payload.get(key)
        if isinstance(val, list):
            return len(val)
    out_obj = payload.get("output")
    if isinstance(out_obj, dict) and isinstance(out_obj.get("jobs"), list):
        return len(out_obj["jobs"])
    return 0


def load_boards_manifest(path: Path) -> dict[str, Any]:
    if not path.is_file():
        return {"version": "1.0", "boards": []}
    return json.loads(path.read_text(encoding="utf-8"))


def save_boards_manifest(path: Path, manifest: dict[str, Any]) -> None:
    gate.write(path, json.dumps(manifest, ensure_ascii=False, indent=2) + "\n")


def probe_boards(client: TregClient, manifest_path: Path, force_reprobe: bool = False) -> dict[str, Any]:
    manifest = load_boards_manifest(manifest_path)
    boards = manifest.get("boards") or []
    targets = [
        b for b in boards
        if force_reprobe or b.get("status") == "pending_probe"
    ]
    today = utc_today_str()
    verified_n = 0
    failed_n = 0
    total_cost = 0.0

    def _probe_one(board: dict[str, Any]) -> tuple[dict[str, Any], bool, int, float, str]:
        try:
            body, cost, served_by, status = client.post(
                "treg.companies.jobs:free",
                {"ats": board["ats"], "board": board["board"]},
                est_usd=0.0,
                max_cost_usd=0.0,
                tier="tier1-probe",
            )
            if cost > 0.0:
                return board, False, 0, cost, f"unexpected_charge:{cost}"
            rows, inv = parse_ats_board_rows(body, board)
            raw_n = _raw_row_count(body)
            ok = status == 200 and (len(rows) > 0 or (raw_n == 0 and inv == 0 and not (isinstance(body, dict) and body.get("error"))))
            note = f"{served_by}:raw={raw_n},parsed={len(rows)}"
            return board, ok, len(rows), cost, note
        except Exception as exc:
            return board, False, 0, 0.0, f"{type(exc).__name__}:{str(exc)[:80]}"

    with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
        for board, ok, parsed_n, cost, note in pool.map(_probe_one, targets):
            total_cost += cost
            board["verified_at"] = today
            board["last_probe_note"] = note
            if ok and parsed_n > 0:
                board["status"] = "verified"
                board["enabled"] = True
                board["last_board_count"] = parsed_n
                verified_n += 1
            else:
                board["status"] = "probe_failed" if not ok else "verified_empty"
                board["enabled"] = bool(ok and parsed_n == 0)
                board["last_board_count"] = parsed_n
                if not ok:
                    failed_n += 1
            client.log_event({
                "at": utc_now_iso(),
                "utc_day": client.utc_day,
                "run_id": client.run_id,
                "tool_id": "treg.companies.jobs:free",
                "served_by": f"{board['ats']}:{board['board']}",
                "tier": "tier1-probe",
                "status": "ok" if ok else "failed",
                "cost_usd": round(cost, 6),
                "run_total_usd": round(client.spend, 6),
                "utc_day_total_usd": round(client.prior_day_spend + client.spend, 6),
                "raw_count": parsed_n,
                "note": note,
            })

    save_boards_manifest(manifest_path, manifest)
    return {
        "status": "probe_complete",
        "probed": len(targets),
        "verified": verified_n,
        "failed": failed_n,
        "spend_usd": round(total_cost, 6),
    }


def load_jobspipe_state() -> dict[str, Any]:
    if not JOBSPIPE_STATE_PATH.is_file():
        return {}
    try:
        return json.loads(JOBSPIPE_STATE_PATH.read_text(encoding="utf-8"))
    except Exception:
        return {}


def save_jobspipe_state(state: dict[str, Any]) -> None:
    STATE.mkdir(exist_ok=True)
    gate.write(JOBSPIPE_STATE_PATH, json.dumps(state, ensure_ascii=False, indent=2) + "\n")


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
        "updated_at": utc_now_iso(),
        "window_days": int(window_days),
        "sources": sources,
        "total_count": len(jobs),
        "company_count": len(companies),
        "remote_count": sum(1 for j in jobs if j["work_mode"] == "Remote"),
        "salary_count": sum(1 for j in jobs if bool(j["salary_display"])),
        "direct_ats_count": sum(1 for j in jobs if j["direct_ats"]),
        "skills_count": sum(1 for j in jobs if bool(j.get("skills") or j.get("platforms"))),
        "seniority_count": sum(1 for j in jobs if j.get("seniority") and j["seniority"] != "Unspecified"),
        "sector_count": sum(1 for j in jobs if bool(j.get("sector"))),
        "verified_ats_count": sum(1 for j in jobs if bool(j.get("verified_ats_at"))),
        "jobs": jobs,
    }


def _reconcile_batch(
    raw_count: int,
    invalid_count: int,
    parsed_rows: list[dict[str, Any]],
    valid_platforms: set[str],
    valid_industries: set[str],
    stories: list[dict[str, Any]],
    cutoff: str,
    lane_override: str | None = None,
) -> tuple[list[dict[str, Any]], int, int, dict[str, int]]:
    kept: list[dict[str, Any]] = []
    rejected = 0
    reasons: dict[str, int] = {}
    for row in parsed_rows:
        if lane_override:
            row = dict(row)
            row["_lane"] = lane_override
        job, err = enrich_and_sanitize_job(row, valid_platforms, valid_industries, stories)
        if not job:
            rejected += 1
            reasons[err] = reasons.get(err, 0) + 1
            continue
        if job["posted_at"] and job["posted_at"] < cutoff:
            rejected += 1
            reasons["older_than_window"] = reasons.get("older_than_window", 0) + 1
            continue
        kept.append(job)
    # Track any extra unparsed raw items cleanly so raw_count reconciles.
    unaccounted = max(0, raw_count - (invalid_count + len(parsed_rows)))
    invalid_total = invalid_count + unaccounted
    return kept, invalid_total, rejected, reasons


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--days", type=int, default=30)
    parser.add_argument("--limit", type=int, default=60, help="Jobspipe explicit lane limit")
    parser.add_argument("--max-budget", type=float, default=0.25, help="Hard UTC-day spend cap in USD")
    parser.add_argument("--max-age-hours", type=float, default=24.0)
    parser.add_argument("--allow-aggregator-fallback", action="store_true")
    parser.add_argument("--probe-boards", action="store_true", help="Run free $0 probes on pending boards in content/fde_ats_boards.json")
    parser.add_argument("--force-reprobe", action="store_true")
    parser.add_argument("--no-verify-ats", action="store_true")
    parser.add_argument("--dry-run", action="store_true")
    parser.add_argument("--force", action="store_true")
    args = parser.parse_args(argv)

    cfg_path = treg_config_path()
    if not cfg_path.is_file():
        print(json.dumps({"status": "disabled", "reason": "treg_config_missing"}))
        return 0

    if args.probe_boards:
        client = TregClient(cfg_path, args.max_budget, args.dry_run)
        result = probe_boards(client, ROOT / BOARDS_MANIFEST_PATH, force_reprobe=args.force_reprobe)
        print(json.dumps(result, ensure_ascii=False))
        return 0

    out_content = ROOT / JOBS_CONTENT
    out_public = ROOT / JOBS_PUBLIC
    if not args.force and not args.dry_run and is_fresh(out_content, args.max_age_hours):
        print(json.dumps({"status": "fresh_skip", "max_age_hours": args.max_age_hours}))
        return 0

    valid_platforms, valid_industries = load_taxonomy_sets(ROOT)
    stories = load_story_index(ROOT)
    cutoff = (date.today() - timedelta(days=max(1, args.days))).isoformat()

    client = TregClient(cfg_path, args.max_budget, args.dry_run)
    sanitized: list[dict[str, Any]] = []
    sources_used: list[str] = []
    alerts: list[str] = []
    providers_succeeded = 0

    # --- Tier 1 ($0 FREE): Verified direct ATS boards ---
    manifest = load_boards_manifest(ROOT / BOARDS_MANIFEST_PATH)
    enabled_boards = [b for b in (manifest.get("boards") or []) if b.get("enabled") is True]
    if enabled_boards:
        def _fetch_board(b: dict[str, Any]) -> tuple[dict[str, Any], list[dict[str, Any]], int, int, str]:
            try:
                body, cost, served_by, status = client.post(
                    "treg.companies.jobs:free",
                    {"ats": b["ats"], "board": b["board"]},
                    est_usd=0.0,
                    max_cost_usd=0.0,
                    tier="tier1-board",
                )
                if status != 200 or cost > 0.0:
                    return b, [], 0, 0, f"err_status_{status}_cost_{cost}"
                rows, inv = parse_ats_board_rows(body, b)
                return b, rows, inv, _raw_row_count(body), served_by
            except Exception as exc:
                return b, [], 0, 0, f"err_{type(exc).__name__}"

        t1_kept_total = 0
        with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
            for b, rows, inv, raw_n, served_by in pool.map(_fetch_board, enabled_boards):
                if served_by.startswith("err_"):
                    continue
                providers_succeeded += 1
                kept, inv_t, rej, _ = _reconcile_batch(raw_n, inv, rows, valid_platforms, valid_industries, stories, cutoff)
                sanitized.extend(kept)
                t1_kept_total += len(kept)
                if "treg.companies.jobs:free" not in sources_used:
                    sources_used.append("treg.companies.jobs:free")
                client.log_event({
                    "at": utc_now_iso(),
                    "utc_day": client.utc_day,
                    "run_id": client.run_id,
                    "tool_id": "treg.companies.jobs:free",
                    "served_by": f"{b['ats']}:{b['board']}",
                    "tier": "tier1-board",
                    "status": "ok",
                    "cost_usd": 0.0,
                    "run_total_usd": round(client.spend, 6),
                    "utc_day_total_usd": round(client.prior_day_spend + client.spend, 6),
                    "raw_count": raw_n,
                    "invalid_count": inv_t,
                    "rejected_count": rej,
                    "kept_count": len(kept),
                })

    # --- Tier 2 (Paid Direct-ATS Discovery): jobspipe.jobs.search + hirebase backfill ---
    jp_state = load_jobspipe_state()
    jp_lanes = [
        (
            "explicit",
            {
                "job_title_or": [
                    "Forward Deployed Engineer",
                    "Forward Deployment Engineer",
                    "Forward Deployed AI Engineer",
                    "Deployment Strategist",
                ],
                "source_or": JOBSPIPE_DIRECT_SOURCES,
                "include_technologies": True,
                "status": "active",
                "posted_at_max_age_days": max(1, min(365, args.days)),
                "limit": max(1, min(100, args.limit)),
            },
        ),
        (
            "adjacent",
            {
                "job_title_or": [
                    "AI Deployment Engineer",
                    "Applied AI Engineer",
                    "Solutions Engineer",
                    "Solutions Architect",
                ],
                "description_or": [
                    "forward deployed",
                    "enterprise AI deployment",
                    "production LLM",
                ],
                "source_or": JOBSPIPE_DIRECT_SOURCES,
                "include_technologies": True,
                "status": "active",
                "posted_at_max_age_days": max(1, min(365, args.days)),
                "limit": 40,
            },
        ),
    ]
    for lane_name, jp_payload in jp_lanes:
        # Worst-case reservation at $0.00392/row (2 credits when include_technologies=True).
        max_rows_affordable = int(client.remaining_budget // 0.00392)
        if max_rows_affordable < 5:
            break
        jp_payload["limit"] = min(jp_payload["limit"], max_rows_affordable)
        est_usd = round(jp_payload["limit"] * 0.00392, 5)
        idem = hashlib.sha256(f"{client.utc_day}:jobspipe:{lane_name}:{json.dumps(jp_payload, sort_keys=True)}".encode()).hexdigest()[:24]
        try:
            body, cost, served_by, status = client.post(
                "jobspipe.jobs.search",
                jp_payload,
                est_usd=est_usd,
                max_cost_usd=min(client.remaining_budget, max(0.02, est_usd + 0.01)),
                tier=f"tier2-jobspipe-{lane_name}",
                idempotency_key=idem,
            )
            providers_succeeded += 1
            rows, inv, next_cursor = parse_jobspipe_rows(body)
            raw_n = _raw_row_count(body)
            if raw_n > 0 and len(rows) == 0:
                alerts.append(f"ALERT: jobspipe {lane_name} returned raw={raw_n} but 0 normalized rows")
            kept, inv_t, rej, reasons = _reconcile_batch(
                raw_n, inv, rows, valid_platforms, valid_industries, stories, cutoff, lane_override=lane_name
            )
            sanitized.extend(kept)
            if "jobspipe.jobs.search" not in sources_used:
                sources_used.append("jobspipe.jobs.search")
            if next_cursor and not args.dry_run:
                jp_state[lane_name] = {"next_delta_cursor": next_cursor, "updated_at": utc_now_iso()}
                save_jobspipe_state(jp_state)
            client.log_event({
                "at": utc_now_iso(),
                "utc_day": client.utc_day,
                "run_id": client.run_id,
                "tool_id": "jobspipe.jobs.search",
                "served_by": served_by,
                "tier": f"tier2-jobspipe-{lane_name}",
                "status": status,
                "cost_usd": round(cost, 6),
                "run_total_usd": round(client.spend, 6),
                "utc_day_total_usd": round(client.prior_day_spend + client.spend, 6),
                "raw_count": raw_n,
                "invalid_count": inv_t,
                "rejected_count": rej,
                "kept_count": len(kept),
                "rejection_reasons": reasons,
            })
        except BudgetExceededError as exc:
            print(f"[budget] {exc}", file=sys.stderr)
            break
        except Exception as exc:
            print(f"[warn] jobspipe {lane_name} failed: {type(exc).__name__}: {exc}", file=sys.stderr)

    # Measured Hirebase backfill (career pages only, excluding LinkedIn).
    deduped_so_far = dedupe_jobs(sanitized)
    if len(deduped_so_far) < 70 and client.remaining_budget >= 0.05:
        hb_limit = min(40, int(client.remaining_budget // 0.00175))
        if hb_limit >= 10:
            hb_payload = {
                "job_titles": ["Forward Deployed Engineer", "Forward Deployed AI Engineer"],
                "exclude_job_board": ["linkedin"],
                "days_ago": max(1, min(90, args.days)),
                "sort_by": "first_ingested",
                "limit": hb_limit,
            }
            hb_est = round(hb_limit * 0.00175, 5)
            idem = hashlib.sha256(f"{client.utc_day}:hirebase:{json.dumps(hb_payload, sort_keys=True)}".encode()).hexdigest()[:24]
            try:
                body, cost, served_by, status = client.post(
                    "hirebase.jobs.search",
                    hb_payload,
                    est_usd=hb_est,
                    max_cost_usd=min(client.remaining_budget, max(0.02, hb_est + 0.01)),
                    tier="tier2-hirebase",
                    idempotency_key=idem,
                )
                providers_succeeded += 1
                rows, inv = parse_hirebase_rows(body)
                raw_n = _raw_row_count(body)
                if raw_n > 0 and len(rows) == 0:
                    alerts.append(f"ALERT: hirebase returned raw={raw_n} but 0 normalized rows")
                kept, inv_t, rej, reasons = _reconcile_batch(
                    raw_n, inv, rows, valid_platforms, valid_industries, stories, cutoff, lane_override="explicit"
                )
                sanitized.extend(kept)
                if "hirebase.jobs.search" not in sources_used:
                    sources_used.append("hirebase.jobs.search")
                client.log_event({
                    "at": utc_now_iso(),
                    "utc_day": client.utc_day,
                    "run_id": client.run_id,
                    "tool_id": "hirebase.jobs.search",
                    "served_by": served_by,
                    "tier": "tier2-hirebase",
                    "status": status,
                    "cost_usd": round(cost, 6),
                    "run_total_usd": round(client.spend, 6),
                    "utc_day_total_usd": round(client.prior_day_spend + client.spend, 6),
                    "raw_count": raw_n,
                    "invalid_count": inv_t,
                    "rejected_count": rej,
                    "kept_count": len(kept),
                    "rejection_reasons": reasons,
                })
            except BudgetExceededError as exc:
                print(f"[budget] {exc}", file=sys.stderr)
            except Exception as exc:
                print(f"[warn] hirebase backfill failed: {type(exc).__name__}: {exc}", file=sys.stderr)

    # --- Tier 3 (Optional aggregator supplement, default OFF) ---
    direct_deduped = dedupe_jobs(sanitized)
    if args.allow_aggregator_fallback and len(direct_deduped) < 25 and client.remaining_budget >= 0.001:
        max_agg = max(1, int(len(direct_deduped) * 0.25))
        agg_kept: list[dict[str, Any]] = []
        try:
            body, cost, served_by, status = client.post(
                "crawl4ai.jobs.search",
                {"query": "Forward Deployed Engineer", "posted": "week", "limit": 50},
                est_usd=0.00015,
                tier="tier3-crawl4ai",
            )
            providers_succeeded += 1
            rows, inv = parse_crawl4ai_rows(body)
            raw_n = _raw_row_count(body)
            kept, inv_t, rej, reasons = _reconcile_batch(
                raw_n, inv, rows, valid_platforms, valid_industries, stories, cutoff, lane_override="explicit"
            )
            agg_kept = kept[:max_agg]
            sanitized.extend(agg_kept)
            sources_used.append("crawl4ai.jobs.search")
            client.log_event({
                "at": utc_now_iso(),
                "utc_day": client.utc_day,
                "run_id": client.run_id,
                "tool_id": "crawl4ai.jobs.search",
                "served_by": served_by,
                "tier": "tier3-crawl4ai",
                "status": status,
                "cost_usd": round(cost, 6),
                "run_total_usd": round(client.spend, 6),
                "utc_day_total_usd": round(client.prior_day_spend + client.spend, 6),
                "raw_count": raw_n,
                "invalid_count": inv_t,
                "rejected_count": rej,
                "kept_count": len(agg_kept),
                "rejection_reasons": reasons,
            })
        except Exception as exc:
            print(f"[warn] crawl4ai supplement failed: {type(exc).__name__}", file=sys.stderr)

    # Guard against wiping published live jobs on complete outage.
    if providers_succeeded == 0 and out_content.is_file():
        print(json.dumps({"status": "outage_preserved", "spend_usd": round(client.spend, 6), "alerts": alerts}))
        return 1

    deduped = dedupe_jobs(sanitized)
    pruned = 0
    if not args.no_verify_ats:
        deduped, pruned = prune_closed_ats(deduped)
    jobs = sort_jobs(deduped)
    feed = build_feed(jobs, args.days, sources_used)

    if not args.dry_run and jobs:
        encoded = json.dumps(feed, ensure_ascii=False, indent=2) + "\n"
        gate.write(out_content, encoded)
        gate.write(out_public, encoded)

    summary = {
        "status": "ok" if jobs else "empty",
        "dry_run": args.dry_run,
        "providers_succeeded": providers_succeeded,
        "enabled_boards": len(enabled_boards),
        "sanitized_before_dedupe": len(sanitized),
        "pruned_closed_ats": pruned,
        "total_count": feed["total_count"],
        "company_count": feed["company_count"],
        "remote_count": feed["remote_count"],
        "salary_count": feed["salary_count"],
        "direct_ats_count": feed["direct_ats_count"],
        "skills_count": feed["skills_count"],
        "seniority_count": feed["seniority_count"],
        "sector_count": feed["sector_count"],
        "verified_ats_count": feed["verified_ats_count"],
        "spend_usd": round(client.spend, 6),
        "utc_day_total_usd": round(client.prior_day_spend + client.spend, 6),
        "alerts": alerts,
    }
    print(json.dumps(summary, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
