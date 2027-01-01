interface WeightedRule {
  slug: string;
  primary: RegExp;
  secondary?: RegExp;
}

const INDUSTRY_RULES: WeightedRule[] = [
  {
    slug: 'life-sciences',
    primary: /\b(life[- ]?sciences?|pharma(?:ceuticals?|cy|ceutic\w*)?|biotech\w*|clinical trials?|pharmacovigilance|fda\b|gxp\b|gmp\b|serialization|track[- ]?and[- ]?trace|drug discovery|therapeutics|biopharma)\b/gi,
    secondary: /\b(clinical data|regulatory submissions?|batch release|cold chain|dscsa\b|cro\b|edc\b)\b/gi,
  },
  {
    slug: 'healthcare',
    primary: /\b(health(?:care)?|hospitals?|clinics?|clinical notes?|nurses?|doctors?|physicians?|ehr\b|emr\b|epic (?:ehr|emr|systems?)|hipaa|medical|sepsis|dosing|medicaid|medicare)\b/gi,
    secondary: /\b(patients?|clinical|hl7|fhir|triage|radiology|providers?|care teams?)\b/gi,
  },
  {
    slug: 'financial-services',
    primary: /\b(banks?|banking|fintechs?|cfo\b|month[- ]?end(?: close)?|quarter[- ]?end close|financial close|journal entr\w*|netsuite|accounts payable|accounts receivable|wealth management|brokerage|financial services?|treasury|commercial lending|mortgages?|credit unions?|investment bank\w*)\b/gi,
    secondary: /\b(finance|financial|ledger|reconcil\w*|invoices?|erp\b|payments?|trading|tax(?:es)?)\b/gi,
  },
  {
    slug: 'insurance',
    primary: /\b(insurance|insurers?|policyholders?|deductibles?|actuar\w*|adjusters?|underwrit\w*|insurance claims?|claims? intake|claims? processing)\b/gi,
    secondary: /\b(claims?|coverage|brokers?|subrogation|loss runs?|fnol\b)\b/gi,
  },
  {
    slug: 'retail-ecommerce',
    primary: /\b(retail(?:ers?)?|e-?commerce|shopify|storefronts?|merchants?|skus?|marketplaces?|merchandising|omnichannel)\b/gi,
    secondary: /\b(checkout|cart|catalogs?|inventory|refunds?|returns?|orders?|store ops|point of sale)\b/gi,
  },
  {
    slug: 'manufacturing',
    primary: /\b(manufactur\w*|factories|factory|metallurg\w*|cnc\b|plc\b|scada|shop[- ]?floor|industrial|mes\b|oee\b|quality control|electrical distribution)\b/gi,
    secondary: /\b(plants?|assembly|distributors?|maintenance|downtime|scrap)\b/gi,
  },
  {
    slug: 'logistics-supply-chain',
    primary: /\b(logistic\w*|supply[- ]?chain|freight|shipping|wms\b|edi\b|customs|dispatch|port terminals?|fleet|bill of lading|fulfillment centers?|warehouse (?:ops|management|floor|picking))\b/gi,
    secondary: /\b(carriers?|procurement|fulfillment|routing|3pl\b|cold chain|distributors?)\b/gi,
  },
  {
    slug: 'telecom',
    primary: /\b(telecom\w*|telco|5g\b|isp\b|network ops|broadband|subscribers?|billing disputes?)\b/gi,
    secondary: /\b(carriers?|outages?|provisioning|cell towers?|sim\b)\b/gi,
  },
  {
    slug: 'defense-gov',
    primary: /\b(defense|government|federal|public sector|army|navy|dod\b|fedramp|il[456]\b|security clearance|municipal)\b/gi,
    secondary: /\b(government agenc\w*|state agenc\w*|public agenc\w*|citizens?)\b/gi,
  },
  {
    slug: 'legal',
    primary: /\b(legal|law firms?|attorneys?|general counsel|redlin\w*|litigation|paralegals?|ediscovery|contract review)\b/gi,
    secondary: /\b(counsel|contracts?|msa\b|sow\b|compliance)\b/gi,
  },
];

const PATTERN_RULES: { slug: string; re: RegExp }[] = [
  { slug: 'rag-enterprise-search', re: /\b(rag\b|retrieval|vector|semantic search|knowledge base|wiki|policy q&a|enterprise search|sharepoint|confluence|citations?|stale polic\w*|embeddings?|chunking)\b/gi },
  { slug: 'document-extraction-idp', re: /\b(pdf|pdfs|ocr|idp|document extraction|extract(?:ing|ion)?|invoices?|intake forms?|scanned|multi-column|tables?|receipts?|contracts? parsing|unstructured doc\w*)\b/gi },
  { slug: 'customer-support-automation', re: /\b(support bot|customer support|helpdesk|ticket(?:s|ing)?|zendesk|intercom|whatsapp|voice (?:ai|bot|agent)|call center|inbound calls?|chatbot|deflection|triage)\b/gi },
  { slug: 'text-to-sql-analytics', re: /\b(text[- ]?to[- ]?sql|nl2sql|sql agent|analytics agent|warehouse|snowflake|bigquery|dbt|semantic layer|bi copilot|dashboards?)\b/gi },
  { slug: 'legacy-code-modernization', re: /\b(legacy|moderniz\w*|migration|cobol|mainframe|refactor\w*|codebase|rewrite|monolith|code generation|decommission)\b/gi },
  { slug: 'agentic-workflow', re: /\b(agent(?:ic|s)?|workflow|automat\w*|tool[- ]?call\w*|mcp\b|orchestrat\w*|reconcil\w*|journal entr\w*|multi-step|autonomous|write back|erp)\b/gi },
];

export interface PlatformAlias {
  slug: string;
  label: string;
  re: RegExp;
}

const PLATFORM_ALIASES: PlatformAlias[] = [
  // Specific SKUs before umbrellas so umbrella suppression works accurately.
  { slug: 'microsoft-copilot-studio', label: 'Copilot Studio', re: /\bcopilot\s+studio\b/i },
  { slug: 'microsoft-365-copilot', label: 'Microsoft 365 Copilot', re: /\b(?:m365|microsoft\s*365)\s+copilot\b/i },
  { slug: 'github-copilot-cli', label: 'GitHub Copilot', re: /\bgithub\s+copilot\b/i },
  { slug: 'sap-s4hana', label: 'SAP S/4HANA', re: /\bs\/?4\s*hana\b/i },
  { slug: 'sap-ecc', label: 'SAP ECC', re: /\bsap\s+ecc\b/i },
  { slug: 'sap-btp', label: 'SAP BTP', re: /\bsap\s+btp\b/i },
  { slug: 'sap-document-ai', label: 'SAP Document AI', re: /\bsap\s+document\s+ai\b/i },
  { slug: 'netsuite', label: 'NetSuite', re: /\bnetsuite\b/i },
  { slug: 'salesforce', label: 'Salesforce', re: /\b(salesforce|agentforce|sfdc)\b/i },
  { slug: 'snowflake', label: 'Snowflake', re: /\bsnowflake\b/i },
  { slug: 'sharepoint', label: 'SharePoint', re: /\bsharepoint\b/i },
  { slug: 'servicenow', label: 'ServiceNow', re: /\bservicenow\b/i },
  { slug: 'sap', label: 'SAP', re: /\bsap\b/i },
  { slug: 'epic', label: 'Epic', re: /\bepic\b/i },
  { slug: 'slack', label: 'Slack', re: /\bslack\b/i },
  { slug: 'whatsapp', label: 'WhatsApp', re: /\bwhatsapp\b/i },
  { slug: 'jira', label: 'Jira', re: /\bjira\b/i },
  { slug: 'zendesk', label: 'Zendesk', re: /\bzendesk\b/i },
  { slug: 'hubspot', label: 'HubSpot', re: /\bhubspot\b/i },
  { slug: 'confluence', label: 'Confluence', re: /\bconfluence\b/i },
  { slug: 'atlassian', label: 'Atlassian', re: /\batlassian\b/i },
  { slug: 'claude', label: 'Claude', re: /\bclaude\b|\banthropic\b/i },
  { slug: 'cursor', label: 'Cursor', re: /\bcursor\b/i },
  { slug: 'openai', label: 'OpenAI', re: /\bopenai\b|\bgpt-?[345o]\b|\bchatgpt\b/i },
  { slug: 'google-gemini', label: 'Google Gemini', re: /\bgemini\b/i },
  { slug: 'vertex-ai', label: 'Vertex AI', re: /\bvertex[- ]ai\b/i },
  { slug: 'azure', label: 'Azure', re: /\bazure\b/i },
  { slug: 'github', label: 'GitHub', re: /\bgithub\b/i },
  { slug: 'langgraph', label: 'LangGraph', re: /\blanggraph\b/i },
  { slug: 'langchain', label: 'LangChain', re: /\blangchain\b/i },
  { slug: 'langsmith', label: 'LangSmith', re: /\blangsmith\b/i },
  { slug: 'braintrust', label: 'Braintrust', re: /\bbraintrust\b/i },
  { slug: 'llamaindex', label: 'LlamaIndex', re: /\bllama[- ]?index\b/i },
  { slug: 'pydantic-ai', label: 'Pydantic AI', re: /\bpydantic[- ]?ai\b/i },
  { slug: 'dspy', label: 'DSPy', re: /\bdspy\b/i },
  { slug: 'crewai', label: 'CrewAI', re: /\bcrew[- ]?ai\b/i },
  { slug: 'autogen', label: 'AutoGen', re: /\bautogen\b/i },
  { slug: 'aws-bedrock', label: 'AWS Bedrock', re: /\bbedrock\b/i },
  { slug: 'databricks', label: 'Databricks', re: /\bdatabricks\b/i },
  { slug: 'datadog', label: 'Datadog', re: /\bdatadog\b/i },
  { slug: 'postgres', label: 'Postgres', re: /\bpostgres(?:ql)?\b|\bpgvector\b/i },
  { slug: 'bigquery', label: 'BigQuery', re: /\bbigquery\b/i },
  { slug: 'dbt', label: 'dbt', re: /\bdbt\b/i },
  { slug: 'airflow', label: 'Airflow', re: /\bairflow\b/i },
  { slug: 'kafka', label: 'Kafka', re: /\bkafka\b/i },
  { slug: 'elasticsearch', label: 'Elasticsearch', re: /\belasticsearch\b/i },
  { slug: 'pinecone', label: 'Pinecone', re: /\bpinecone\b/i },
  { slug: 'qdrant', label: 'Qdrant', re: /\bqdrant\b/i },
  { slug: 'weaviate', label: 'Weaviate', re: /\bweaviate\b/i },
  { slug: 'supabase', label: 'Supabase', re: /\bsupabase\b/i },
  { slug: 'stripe', label: 'Stripe', re: /\bstripe\b/i },
  { slug: 'vllm', label: 'vLLM', re: /\bvllm\b/i },
  { slug: 'ollama', label: 'Ollama', re: /\bollama\b/i },
  { slug: 'huggingface', label: 'Hugging Face', re: /\bhugging\s?face\b/i },
  { slug: 'copilot', label: 'Copilot', re: /\bcopilot\b/i },
  { slug: 'microsoft-purview', label: 'Microsoft Purview', re: /\bpurview\b/i },
  { slug: 'power-automate', label: 'Power Automate', re: /\bpower automate\b/i },
  { slug: 'hl7-fhir', label: 'HL7 FHIR', re: /\b(?:hl7|fhir)\b/i },
  { slug: 'glean', label: 'Glean', re: /\bglean\b/i },
  { slug: 'mcp', label: 'MCP', re: /\bmcp\b/i },
  { slug: 'voice-ai', label: 'Voice AI', re: /\bvoice (?:ai|bot|agent)\b|\btelephony\b|\btts\b|\bstt\b/i },
  { slug: 'vapi', label: 'Vapi', re: /\bvapi\b/i },
  { slug: 'livekit', label: 'LiveKit', re: /\blivekit\b/i },
  { slug: 'pipecat', label: 'Pipecat', re: /\bpipecat\b/i },
  { slug: 'twilio', label: 'Twilio', re: /\btwilio\b/i },
  { slug: 'deepgram', label: 'Deepgram', re: /\bdeepgram\b/i },
  { slug: 'elevenlabs', label: 'ElevenLabs', re: /\beleven\s?labs\b/i },
  { slug: 'oracle', label: 'Oracle', re: /\boracle\b/i },
  { slug: 'workday', label: 'Workday', re: /\bworkday\b/i },
  { slug: 'intercom', label: 'Intercom', re: /\bintercom\b/i },
  { slug: 'teams', label: 'Microsoft Teams', re: /\bms teams\b|\bmicrosoft teams\b/i },
  { slug: 'n8n', label: 'n8n', re: /\bn8n\b/i },
  { slug: 'zapier', label: 'Zapier', re: /\bzapier\b/i },
];

const UMBRELLA_CHILDREN: Record<string, string[]> = {
  copilot: ['microsoft-copilot-studio', 'microsoft-365-copilot', 'github-copilot-cli'],
  sap: ['sap-s4hana', 'sap-ecc', 'sap-btp', 'sap-document-ai'],
  atlassian: ['jira', 'confluence', 'bitbucket', 'atlassian-rovo'],
};

// Canonical root-cause labels synced with content/graph_ontology.json (browser-safe, no node:fs).
export const CAUSE_LABELS: Record<string, string> = {
  'missing-offline-evals': 'Missing offline evals & golden sets',
  'missing-deterministic-validation': 'Missing deterministic validation',
  'ungrounded-action-confirmation': 'Ungrounded action confirmation',
  'over-broad-agent-permissions': 'Over-broad agent permissions',
  'post-retrieval-acl-leak': 'Post-retrieval ACL leak',
  'stale-or-unversioned-knowledge': 'Stale or unversioned knowledge',
  'unstructured-layout-loss': 'Unstructured layout & parsing loss',
  'undefined-business-semantics': 'Undefined business semantics',
  'missing-workflow-discovery': 'Missing frontline workflow discovery',
  'missing-sponsor-or-kill-criteria': 'Missing sponsor, baseline, or kill criteria',
  'missing-sme-feedback-loop': 'Missing SME feedback & review loop',
  'unbounded-agent-loops-or-routing': 'Unbounded agent loops or costly routing',
  'wrong-latency-or-metric-instrumentation': 'Wrong latency or metric instrumentation',
  'llm-judge-or-eval-bias': 'LLM-judge bias or flawed eval design',
  'prompt-injection-or-untrusted-input': 'Prompt injection or untrusted input',
  'silent-production-drift': 'Silent production drift',
  'missing-day2-ownership-and-rollback': 'Missing Day-2 ownership & rollback',
  'fragile-legacy-integration': 'Fragile legacy system integration',
  'model-reasoning-or-context-limit': 'Model reasoning or context limit',
  'wrong-ai-vs-code-boundary': 'Wrong AI vs deterministic code boundary',
};

// Linear-time patterns (no nested quantifiers) mapping operational clues to canonical root causes.
const CAUSE_RULES: { id: string; re: RegExp }[] = [
  { id: 'over-broad-agent-permissions', re: /\b(saviynt|sailpoint|okta|non-human identit\w*|nhi\b|service accounts?|offboarding|orphaned accounts?|segregation of duties|sox\b|over-?broad|least privilege|excessive permissions?|privileged access|access reviews?|shadow ai|rbac\b|iam\b|entitlements?|write access)\b/gi },
  { id: 'post-retrieval-acl-leak', re: /\b(acls?\b|pre-?retrieval|retrieve-?then-?filter|tenant isolation|row-?level security|cross-?tenant|restricted (?:docs?|files?|records?)|permission leak\w*|data leak\w*|purview|sensitivity labels?)\b/gi },
  { id: 'stale-or-unversioned-knowledge', re: /\b(stale|outdated|superseded|unversioned|effective[_ ]date|conflicting polic\w*|202[0-4] rule|knowledge rot)\b/gi },
  { id: 'unstructured-layout-loss', re: /\b(multi-?column|scanned pdfs?|ocr\b|handwrit\w*|table extraction|layout[- ]aware|messy spreadsheets?|complex pdfs?)\b/gi },
  { id: 'undefined-business-semantics', re: /\b(shared data definitions?|data definitions?|semantic layer|metric definitions?|tribal knowledge|margin calculations?|inconsistent metrics?|multiple sources of truth|kpi definitions?|sql filters?|text-?to-?sql|business definitions?)\b/gi },
  { id: 'missing-offline-evals', re: /\b(golden evals?|golden set|offline evals?|regression suite|eval harness|no evals?|without evals?|eval coverage|test dataset)\b/gi },
  { id: 'missing-deterministic-validation', re: /\b(deterministic validation|math validation|schema validation|business rules?|policy thresholds?|reconcil\w*|journal entr\w*|margin calculations?|wrong numbers?|hallucinated numbers?|check totals?)\b/gi },
  { id: 'ungrounded-action-confirmation', re: /\b(unverified writes?|false (?:ticket )?confirm\w*|phantom success|double-?writes?|idempotenc\w*|tool[- ]return|never created)\b/gi },
  { id: 'missing-workflow-discovery', re: /\b(workflow discovery|frontline|ai readiness|ai maturity|maturity assessment|nist maturity|undocumented workflow|without operator interviews|post-?merger|post-?m&a|exception handling)\b/gi },
  { id: 'missing-sponsor-or-kill-criteria', re: /\b(pilot charter|kill criteria|go\/no-?go|baseline metrics?|executive sponsor|decision owner|scope creep|ai readiness|ai maturity|maturity assessment)\b/gi },
  { id: 'missing-sme-feedback-loop', re: /\b(sme (?:hours|review|feedback)|subject matter experts?|human review|grading loop|domain experts?|operator feedback)\b/gi },
  { id: 'unbounded-agent-loops-or-routing', re: /\b(spend caps?|budget caps?|runaway|token costs?|retry loops?|loop breakers?|departmental attribution|chargeback|showback|cost attribution|finops|cost centers?|model routing|shadow ai)\b/gi },
  { id: 'wrong-latency-or-metric-instrumentation', re: /\b(latency alarms?|p95\b|long pauses?|end-?to-?end latency|observability|langfuse|langsmith|telemetry|departmental attribution|chargeback|cost attribution|proxy metrics?|wrong metrics?)\b/gi },
  { id: 'llm-judge-or-eval-bias', re: /\b(llm-?as-?(?:a-?)?judge|judge bias|eval bias|position bias|sycophanc\w*|false positives?|kappa|grader bias|benchmark leak\w*)\b/gi },
  { id: 'prompt-injection-or-untrusted-input', re: /\b(prompt injection|jailbreak|untrusted input|exfiltrat\w*|indirect injection|forcedleak|data poisoning)\b/gi },
  { id: 'silent-production-drift', re: /\b(drift|silent fail\w*|model updates?|override rate|degrad\w*|prod regressions?)\b/gi },
  { id: 'missing-day2-ownership-and-rollback', re: /\b(day[- ]?2|named owner|no owner|handoff|runbook|kill switch|rollback|bus factor|maintainab\w*)\b/gi },
  { id: 'fragile-legacy-integration', re: /\b((?:legacy|brittle|undocumented)\s+(?:api|erp|system|integration)s?|erp\s+(?:migration|integration|sync|connector)s?|mulesoft|middleware|rate limits?|webhooks?|edi\b|mainframe|post-?merger|post-?m&a|disparate systems?)\b/gi },
  { id: 'model-reasoning-or-context-limit', re: /\b(long context|context window|needle in|multi-?hop|hallucinat\w*|invented|instruction following)\b/gi },
  { id: 'wrong-ai-vs-code-boundary', re: /\b(deterministic code|plain code|regex\b|simple rules?|sql instead|over-?engineered)\b/gi },
];

// Readiness uses the short names in its public result and telemetry. The archive
// uses vendor-qualified IDs, so normalize only when looking up a story.
export function canonicalPlatform(slug: string): string {
  switch (slug) {
    case 'claude': return 'anthropic-claude';
    case 'sharepoint': return 'microsoft-sharepoint';
    case 'teams': return 'microsoft-teams';
    case 'gemini': return 'google-gemini';
    case 'purview': return 'microsoft-purview';
    default: return slug;
  }
}

/** Expand umbrella vendor aliases to the archive's concrete canonical slugs. */
export function canonicalPlatforms(slug: string): string[] {
  switch (slug) {
    case 'copilot': return ['microsoft-copilot-studio', 'microsoft-365-copilot'];
    case 'sap': return ['sap-s4hana', 'sap-ecc', 'sap-btp', 'sap-document-ai'];
    case 'atlassian': return ['jira', 'confluence', 'bitbucket', 'atlassian-rovo'];
    case 'purview': return ['microsoft-purview'];
    default: return [canonicalPlatform(slug)];
  }
}

function countMatches(text: string, re: RegExp): number {
  const m = text.match(re);
  return m ? m.length : 0;
}

function cappedDistinctScore(text: string, re: RegExp): number {
  const counts = new Map<string, number>();
  const flags = re.flags.includes('g') ? re.flags : re.flags + 'g';
  const gr = new RegExp(re.source, flags);
  let m: RegExpExecArray | null;
  while ((m = gr.exec(text)) !== null) {
    if (m[0].length === 0) {
      gr.lastIndex++;
      continue;
    }
    const key = m[0].toLowerCase();
    counts.set(key, Math.min(2, (counts.get(key) ?? 0) + 1));
  }
  let total = 0;
  for (const v of counts.values()) total += v;
  return total;
}

function bestIndustryMatch(text: string): string | undefined {
  const sample = text.slice(0, 250_000);
  const isLong = sample.length > 1500;
  let match: string | undefined;
  let best = 0;
  for (const rule of INDUSTRY_RULES) {
    const primaryScore = cappedDistinctScore(sample, rule.primary) * 3;
    const secondaryScore = rule.secondary ? cappedDistinctScore(sample, rule.secondary) : 0;
    const total = primaryScore + secondaryScore;
    const qualified = isLong ? primaryScore > 0 && total >= 6 : total >= 3;
    if (qualified && total > best) {
      best = total;
      match = rule.slug;
    }
  }
  return match;
}

function bestPatternMatch(text: string): string | undefined {
  const sample = text.slice(0, 250_000);
  let match: string | undefined;
  let best = 0;
  for (const rule of PATTERN_RULES) {
    const score = countMatches(sample, rule.re);
    if (score > best) {
      best = score;
      match = rule.slug;
    }
  }
  return match;
}

/** Detect up to 5 canonical graph root-cause IDs from free text (browser-safe, linear-time). */
export function detectCauses(text: string): string[] {
  const sample = text.slice(0, 250_000);
  if (!sample.trim()) return [];
  const scored: { id: string; score: number; order: number }[] = [];
  for (let i = 0; i < CAUSE_RULES.length; i++) {
    const rule = CAUSE_RULES[i]!;
    const score = countMatches(sample, rule.re);
    if (score > 0) scored.push({ id: rule.id, score, order: i });
  }
  scored.sort((a, b) => b.score - a.score || a.order - b.order);
  return scored.slice(0, 5).map((item) => item.id);
}

function matchPlatformsRanked(text: string): PlatformAlias[] {
  const sample = text.slice(0, 250_000);
  const head = sample.slice(0, 400);
  const hits: { alias: PlatformAlias; score: number; order: number }[] = [];
  for (let i = 0; i < PLATFORM_ALIASES.length; i++) {
    const alias = PLATFORM_ALIASES[i]!;
    const flags = alias.re.flags.includes('g') ? alias.re.flags : alias.re.flags + 'g';
    const gr = new RegExp(alias.re.source, flags);
    const matches = sample.match(gr);
    if (!matches || matches.length === 0) continue;
    const inHead = alias.re.test(head) ? 1 : 0;
    hits.push({ alias, score: matches.length + inHead, order: i });
  }
  const hitSlugs = new Set(hits.map((h) => h.alias.slug));
  const filtered = hits.filter((h) => {
    const children = UMBRELLA_CHILDREN[h.alias.slug];
    return !children || !children.some((c) => hitSlugs.has(c));
  });
  filtered.sort((a, b) => b.score - a.score || a.order - b.order);
  return filtered.map((h) => h.alias);
}

/** Explicit signals only. A compiler must not filter on readiness defaults. */
export function stackSignals(text: string) {
  return {
    industry: bestIndustryMatch(text),
    pattern: bestPatternMatch(text),
    platforms: matchPlatformsRanked(text),
    causes: detectCauses(text),
  };
}

const PACKAGES = new Map<string, string>([
  ['@anthropic-ai/sdk', 'anthropic-claude'], ['anthropic', 'anthropic-claude'],
  ['@google/genai', 'google-gemini'], ['@google/generative-ai', 'google-gemini'],
  ['google-genai', 'google-gemini'], ['google-generativeai', 'google-gemini'],
  ['openai', 'openai'], ['@modelcontextprotocol/sdk', 'mcp'], ['mcp', 'mcp'],
  ['langchain', 'langchain'], ['@langchain/langgraph', 'langgraph'], ['langgraph', 'langgraph'],
  ['llamaindex', 'llamaindex'], ['llama-index', 'llamaindex'],
  ['pydantic-ai', 'pydantic-ai'], ['dspy', 'dspy'], ['dspy-ai', 'dspy'], ['crewai', 'crewai'],
  ['langsmith', 'langsmith'], ['braintrust', 'braintrust'],
  ['vllm', 'vllm'], ['ollama', 'ollama'],
  ['pinecone', 'pinecone'], ['@pinecone-database/pinecone', 'pinecone'],
  ['qdrant-client', 'qdrant'], ['@qdrant/js-client-rest', 'qdrant'],
  ['pg', 'postgres'], ['psycopg', 'postgres'], ['psycopg2', 'postgres'], ['pgvector', 'postgres'],
  ['@aws-sdk/client-bedrock', 'aws-bedrock'],
  ['@aws-sdk/client-bedrock-runtime', 'aws-bedrock'],
  ['@aws-sdk/client-bedrock-agent-runtime', 'aws-bedrock'],
  ['snowflake-sdk', 'snowflake'], ['snowflake-connector-python', 'snowflake'],
  ['@slack/bolt', 'slack'], ['slack-sdk', 'slack'],
]);

function manifestNames(text: string): string[] | undefined {
  if (!text.startsWith('{')) return;
  try {
    const manifest = JSON.parse(text);
    const groups = ['dependencies', 'devDependencies', 'optionalDependencies', 'peerDependencies'];
    const deps = groups.filter((key) => manifest[key] && typeof manifest[key] === 'object');
    // Ignore scripts, project names and version strings. Also allow just the dependencies object.
    return deps.length ? deps.flatMap((key) => Object.keys(manifest[key])) : Object.keys(manifest);
  } catch {
    return; // Fragments and prose are handled by the tokenizer below.
  }
}

function trimTrailingDots(token: string): string {
  let end = token.length;
  while (end > 0 && token.charCodeAt(end - 1) === 46) end--;
  return token.slice(0, end);
}

/** Match complete package names before looking for aliases in prose. In particular,
 * @langchain/langgraph is a single dependency, and my-openai-proxy isn't openai. */
export function resolveStack(
  text: string,
  known: { software: ReadonlySet<string>; industry: ReadonlySet<string>; cause?: ReadonlySet<string> },
): { software: string[]; platformCount: number; industry: string | undefined; causes?: string[] } {
  const platforms = new Set<string>();
  const families = new Set<string>();
  const add = (name: string) => {
    const mapped = PACKAGES.get(name);
    const slugs = mapped ? [mapped] : canonicalPlatforms(name);
    const matched = slugs.filter((slug) => known.software.has(slug));
    if (matched.length > 0) {
      const familyKey = mapped ?? canonicalPlatform(name);
      families.add(familyKey);
      for (const slug of matched) platforms.add(slug);
    }
  };
  const raw = text.trim();
  const deps = manifestNames(raw);
  if (deps) for (const name of deps) add(name.toLowerCase());
  const prose = deps ? '' : raw.replace(/@?[\w./-]+/g, (token) => {
    const name = trimTrailingDots(token).toLowerCase();
    // Defer umbrella tokens (copilot, sap, atlassian) to matchPlatformsRanked so specific SKUs suppress them.
    if (!(name in UMBRELLA_CHILDREN) && (name !== 'teams' || token === 'Teams' || raw.toLowerCase() === 'teams')) {
      add(name);
    }
    // A word boundary inside a compound package name must not trigger an alias.
    return /[./@_-]/.test(name) ? ' ' : token;
  });
  const prosePlatforms = deps ? [] : matchPlatformsRanked(prose);
  for (const { slug } of prosePlatforms) add(slug);
  // Keep hyphenated industry and root-cause cues intact from raw prose; keep platforms
  // and pattern fallback on blanked prose so compound package names like mcp-other don't trigger.
  const industry = deps ? undefined : bestIndustryMatch(raw);
  const pattern = deps ? undefined : bestPatternMatch(prose);
  const causes = deps ? [] : detectCauses(raw);
  const software = [...platforms].sort();
  if (!software.length && pattern && known.software.has(pattern)) software.push(pattern);
  const base = {
    software,
    platformCount: families.size,
    industry: industry && known.industry.has(industry) ? industry : undefined,
  };
  if (!known.cause) return base;
  return {
    ...base,
    causes: causes.filter((id) => known.cause!.has(id)),
  };
}
