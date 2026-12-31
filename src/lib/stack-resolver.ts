const INDUSTRY_RULES: { slug: string; re: RegExp }[] = [
  { slug: 'healthcare', re: /\b(health(?:care)?|hospital|clinic(?:al)?|patient|nurse|doctor|physician|ehr|emr|epic|hipaa|medical|sepsis|dosing|pharma|medicaid)\b/gi },
  { slug: 'financial-services', re: /\b(bank(?:ing)?|fintech|cfo|month[- ]?end|close|reconcil\w*|journal entr\w*|ledger|invoice|netsuite|erp|ar\b|ap\b|accounts payable|accounts receivable|audit|sox|underwrit\w*|trading|wealth|finance|financial|tax|payments?)\b/gi },
  { slug: 'insurance', re: /\b(insurance|insurer|claims?|policyholder|deductible|underwriting|actuar\w*|adjuster|broker|coverage)\b/gi },
  { slug: 'retail-ecommerce', re: /\b(retail|e-?commerce|shopify|storefront|checkout|merchant|cart|catalog|inventory|sku|marketplace|refunds?|returns?|orders?)\b/gi },
  { slug: 'manufacturing', re: /\b(manufactur\w*|factory|plant|metallurg\w*|assembly|cnc|plc|scada|shop[- ]?floor|industrial|mes\b|oee|quality control)\b/gi },
  { slug: 'logistics-supply-chain', re: /\b(logistic\w*|supply[- ]?chain|freight|shipping|warehouse|wms|edi\b|customs|carrier|dispatch|port terminal|fleet|procurement)\b/gi },
  { slug: 'telecom', re: /\b(telecom|carrier|telco|5g|isp|network ops|broadband|subscriber|billing dispute|sim\b)\b/gi },
  { slug: 'defense-gov', re: /\b(defense|government|federal|public sector|agency|army|navy|dod|fedramp|il[456]|clearance|citizen|municipal|state)\b/gi },
  { slug: 'legal', re: /\b(legal|law firm|attorney|counsel|contracts?|redline|msa\b|sow\b|compliance|litigation|paralegal|ediscovery)\b/gi },
];

const PATTERN_RULES: { slug: string; re: RegExp }[] = [
  { slug: 'rag-enterprise-search', re: /\b(rag\b|retrieval|vector|semantic search|knowledge base|wiki|policy q&a|enterprise search|sharepoint|confluence|citations?|stale polic\w*|embeddings?|chunking)\b/gi },
  { slug: 'document-extraction-idp', re: /\b(pdf|pdfs|ocr|idp|document extraction|extract(?:ing|ion)?|invoices?|intake forms?|scanned|multi-column|tables?|receipts?|contracts? parsing|unstructured doc\w*)\b/gi },
  { slug: 'customer-support-automation', re: /\b(support bot|customer support|helpdesk|ticket(?:s|ing)?|zendesk|intercom|whatsapp|voice (?:ai|bot|agent)|call center|inbound calls?|chatbot|deflection|triage)\b/gi },
  { slug: 'text-to-sql-analytics', re: /\b(text[- ]?to[- ]?sql|nl2sql|sql agent|analytics agent|warehouse|snowflake|bigquery|dbt|semantic layer|bi copilot|dashboards?)\b/gi },
  { slug: 'legacy-code-modernization', re: /\b(legacy|moderniz\w*|migration|cobol|mainframe|refactor\w*|codebase|rewrite|monolith|code generation|decommission)\b/gi },
  { slug: 'agentic-workflow', re: /\b(agent(?:ic|s)?|workflow|automat\w*|tool[- ]?call\w*|mcp\b|orchestrat\w*|reconcil\w*|journal entr\w*|multi-step|autonomous|write back|erp)\b/gi },
];

const PLATFORM_ALIASES: { slug: string; label: string; re: RegExp }[] = [
  { slug: 'netsuite', label: 'NetSuite', re: /\bnetsuite\b/i },
  { slug: 'salesforce', label: 'Salesforce', re: /\b(salesforce|agentforce|sfdc)\b/i },
  { slug: 'snowflake', label: 'Snowflake', re: /\bsnowflake\b/i },
  { slug: 'sharepoint', label: 'SharePoint', re: /\bsharepoint\b/i },
  { slug: 'servicenow', label: 'ServiceNow', re: /\bservicenow\b/i },
  { slug: 'sap', label: 'SAP', re: /\bsap\b|\bs\/?4hana\b/i },
  { slug: 'epic', label: 'Epic', re: /\bepic\b/i },
  { slug: 'slack', label: 'Slack', re: /\bslack\b/i },
  { slug: 'whatsapp', label: 'WhatsApp', re: /\bwhatsapp\b/i },
  { slug: 'jira', label: 'Jira', re: /\bjira\b/i },
  { slug: 'zendesk', label: 'Zendesk', re: /\bzendesk\b/i },
  { slug: 'hubspot', label: 'HubSpot', re: /\bhubspot\b/i },
  { slug: 'confluence', label: 'Confluence', re: /\bconfluence\b/i },
  { slug: 'claude', label: 'Claude', re: /\bclaude\b|\banthropic\b/i },
  { slug: 'cursor', label: 'Cursor', re: /\bcursor\b/i },
  { slug: 'openai', label: 'OpenAI', re: /\bopenai\b|\bgpt-?[345o]\b|\bchatgpt\b/i },
  { slug: 'langgraph', label: 'LangGraph', re: /\blanggraph\b/i },
  { slug: 'langchain', label: 'LangChain', re: /\blangchain\b/i },
  { slug: 'aws-bedrock', label: 'AWS Bedrock', re: /\bbedrock\b/i },
  { slug: 'databricks', label: 'Databricks', re: /\bdatabricks\b/i },
  { slug: 'postgres', label: 'Postgres', re: /\bpostgres(?:ql)?\b|\bpgvector\b/i },
  { slug: 'bigquery', label: 'BigQuery', re: /\bbigquery\b/i },
  { slug: 'copilot', label: 'Copilot', re: /\bcopilot\b/i },
  { slug: 'mcp', label: 'MCP', re: /\bmcp\b/i },
  { slug: 'voice-ai', label: 'Voice AI', re: /\bvoice (?:ai|bot|agent)\b|\btelephony\b|\btts\b|\bstt\b/i },
  { slug: 'oracle', label: 'Oracle', re: /\boracle\b/i },
  { slug: 'workday', label: 'Workday', re: /\bworkday\b/i },
  { slug: 'intercom', label: 'Intercom', re: /\bintercom\b/i },
  { slug: 'teams', label: 'Microsoft Teams', re: /\bms teams\b|\bmicrosoft teams\b/i },
  { slug: 'n8n', label: 'n8n', re: /\bn8n\b/i },
  { slug: 'zapier', label: 'Zapier', re: /\bzapier\b/i },
];

// Readiness uses the short names in its public result and telemetry. The archive
// uses vendor-qualified IDs, so normalize only when looking up a story.
export function canonicalPlatform(slug: string): string {
  switch (slug) {
    case 'claude': return 'anthropic-claude';
    case 'sharepoint': return 'microsoft-sharepoint';
    case 'teams': return 'microsoft-teams';
    default: return slug;
  }
}

function countMatches(text: string, re: RegExp): number {
  const m = text.match(re);
  return m ? m.length : 0;
}

function bestMatch(text: string, rules: typeof INDUSTRY_RULES) {
  let match: string | undefined;
  let best = 0;
  for (const rule of rules) {
    const score = countMatches(text, rule.re);
    if (score > best) {
      best = score;
      match = rule.slug;
    }
  }
  return match;
}

/** Explicit signals only. A compiler must not filter on readiness defaults. */
export function stackSignals(text: string) {
  return {
    industry: bestMatch(text, INDUSTRY_RULES),
    pattern: bestMatch(text, PATTERN_RULES),
    platforms: PLATFORM_ALIASES.filter((alias) => alias.re.test(text)),
  };
}

const PACKAGES = new Map<string, string>([
  ['@anthropic-ai/sdk', 'anthropic-claude'], ['anthropic', 'anthropic-claude'],
  ['openai', 'openai'], ['@modelcontextprotocol/sdk', 'mcp'], ['mcp', 'mcp'],
  ['langchain', 'langchain'], ['@langchain/langgraph', 'langgraph'], ['langgraph', 'langgraph'],
  ['pg', 'postgres'], ['psycopg', 'postgres'], ['psycopg2', 'postgres'], ['pgvector', 'postgres'],
  ['@aws-sdk/client-bedrock-runtime', 'aws-bedrock'],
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

/** Match complete package names before looking for aliases in prose. In particular,
 * @langchain/langgraph is a single dependency, and my-openai-proxy isn't openai. */
export function resolveStack(text: string, known: { software: ReadonlySet<string>; industry: ReadonlySet<string> }) {
  const platforms = new Set<string>();
  const add = (name: string) => {
    const slug = PACKAGES.get(name) ?? canonicalPlatform(name);
    if (known.software.has(slug)) platforms.add(slug);
  };
  const raw = text.trim();
  const deps = manifestNames(raw);
  if (deps) for (const name of deps) add(name.toLowerCase());
  const prose = deps ? '' : raw.replace(/@?[\w./-]+/g, (token) => {
    const name = token.replace(/[.]+$/, '').toLowerCase();
    if (name !== 'teams' || token === 'Teams' || raw.toLowerCase() === 'teams') add(name);
    // A word boundary inside a compound package name must not trigger an alias.
    return /[./@_-]/.test(name) ? ' ' : token;
  });
  const signals = stackSignals(prose);
  for (const { slug } of signals.platforms) add(slug);
  const software = [...platforms].sort();
  if (!software.length && signals.pattern && known.software.has(signals.pattern)) software.push(signals.pattern);
  return {
    software,
    platformCount: platforms.size,
    industry: signals.industry && known.industry.has(signals.industry) ? signals.industry : undefined,
  };
}
