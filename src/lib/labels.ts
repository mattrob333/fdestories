import { PROBLEMS } from '../data/hub-copy';

export type TagKind = 'industry' | 'problem' | 'software' | 'platform' | 'phase' | 'source';

const TOKENS: Record<string, string> = {
  ai: 'AI', llm: 'LLM', rag: 'RAG', sql: 'SQL', sap: 'SAP', aws: 'AWS', ibm: 'IBM', crm: 'CRM',
  sre: 'SRE', soc: 'SOC', erp: 'ERP', itsm: 'ITSM', clm: 'CLM', wns: 'WNS', btp: 'BTP', msk: 'MSK',
  eks: 'EKS', fsm: 'FSM', api: 'API', mcp: 'MCP',
};

export const PLATFORM_OVERRIDES: Record<string, string> = {
  openai: 'OpenAI', 'openai-gpt-4': 'OpenAI GPT-4',
  'openai-codex': 'OpenAI Codex', 'openai-whisper': 'OpenAI Whisper',
  'azure-openai': 'Azure OpenAI', 'azure-gov-openai': 'Azure Government OpenAI',
  'anthropic-claude': 'Claude', 'claude-code': 'Claude Code',
  'palantir-aip': 'Palantir AIP', 'sap-s4hana': 'SAP S/4HANA',
  'sap-ecc': 'SAP ECC', 'sap-document-ai': 'SAP Document AI',
  langchain: 'LangChain', langgraph: 'LangGraph',
  langsmith: 'LangSmith', llamaindex: 'LlamaIndex',
  'aws-bedrock': 'Amazon Bedrock', 'aws-bedrock-agents': 'Amazon Bedrock Agents',
  'aws-bedrock-agentcore': 'Amazon Bedrock AgentCore', 'aws-eks': 'Amazon EKS',
  'aws-textract': 'Amazon Textract', 'amazon-opensearch-serverless': 'Amazon OpenSearch Serverless',
  github: 'GitHub', 'github-copilot-cli': 'GitHub Copilot CLI',
  postgres: 'PostgreSQL', 'hl7-fhir': 'HL7 FHIR',
  servicenow: 'ServiceNow', netsuite: 'NetSuite',
  'sierra-agent-os': 'Sierra Agent OS',
  hubspot: 'HubSpot', quickbooks: 'QuickBooks',
  'bill-com': 'BILL (Bill.com)', whatsapp: 'WhatsApp',
  'crowdstrike-falcon': 'CrowdStrike Falcon', 'crowdstrike-charlotte-ai': 'CrowdStrike Charlotte AI',
  'palo-alto-cortex-xsiam': 'Palo Alto Cortex XSIAM', 'microsoft-defender-xdr': 'Microsoft Defender XDR',
  'microsoft-sharepoint': 'Microsoft SharePoint', 'microsoft-onedrive': 'Microsoft OneDrive',
  'splunk-soar': 'Splunk SOAR',
  'lmsys-routellm': 'RouteLLM (LMSYS)', bigquery: 'BigQuery',
  'google-cloud-sql': 'Google Cloud SQL', 'duck-creek': 'Duck Creek',
  'e2open-demand-sensing': 'e2open Demand Sensing', 'tonkean-procurementworks': 'Tonkean ProcurementWorks',
  'thoughtworks-ai-works': 'Thoughtworks AI/works', squadstack: 'SquadStack',
  actiumhealth: 'ActiumHealth', huggingface: 'Hugging Face',
  elevenlabs: 'ElevenLabs', livekit: 'LiveKit',
  autogen: 'AutoGen', crewai: 'CrewAI',
  dspy: 'DSPy', 'pydantic-ai': 'Pydantic AI',
  vllm: 'vLLM', dbt: 'dbt',
  n8n: 'n8n', bm25: 'BM25',
  pymupdf: 'PyMuPDF', pdfminer: 'pdfminer',
  'teradata-vantagecloud': 'Teradata VantageCloud', 'notion-ai': 'Notion AI',
};

const OTHER_OVERRIDES: Record<string, string> = {
  'defense-gov': 'Defense and government',
  'retail-ecommerce': 'Retail and e-commerce',
  'logistics-supply-chain': 'Logistics and supply chain',
  'energy-utilities': 'Energy and utilities',
  'media-entertainment': 'Media and entertainment',
  'horizontal-enterprise': 'Cross-industry',
  'rag-enterprise-search': 'RAG and enterprise search',
  'document-extraction-idp': 'Document extraction (IDP)',
  'text-to-sql-analytics': 'Text-to-SQL analytics',
  'copilot-assistant': 'Copilots and assistants',
  'agentic-workflow': 'Agentic workflows',
  'code-engineering-ai': 'AI for software engineering',
  'fine-tuning-mlops': 'Fine-tuning and MLOps',
  'finance-ap-automation': 'Accounts payable automation',
  'kyc-aml-screening': 'KYC and AML screening',
  'freight-bol-extraction': 'Freight bill of lading extraction',
  'revops-crm-automation': 'RevOps and CRM automation',
  'fpa-forecasting': 'FP&A forecasting',
  'clm-contract-intelligence': 'Contract intelligence (CLM)',
  'prototype-poc': 'Prototype and proof of concept',
  'discovery-scoping': 'Discovery and scoping',
  'evaluation-hardening': 'Evaluation and hardening',
  'security-governance': 'Security and governance',
  'adoption-training': 'Adoption and training',
  'handoff-maintenance': 'Handoff and maintenance',
  'interview-podcast': 'Interview or podcast',
};

const capitalize = (w: string) => (w ? w[0]!.toUpperCase() + w.slice(1) : w);

/** True when a platform label comes from the fallback rule, not an override. */
export const isFallbackPlatformLabel = (slug: string) => !(slug in PLATFORM_OVERRIDES);

export function tagLabel(kind: TagKind, slug: string): string {
  if (kind === 'platform') {
    const hit = PLATFORM_OVERRIDES[slug];
    if (hit) return hit;
    return slug.split('-').filter(Boolean).map((w) => TOKENS[w] ?? capitalize(w)).join(' ');
  }
  if (kind === 'problem' && PROBLEMS[slug]) return PROBLEMS[slug]!.label;
  const hit = OTHER_OVERRIDES[slug];
  if (hit) return hit;
  return slug
    .split('-')
    .filter(Boolean)
    .map((w, i) => TOKENS[w] ?? (i === 0 ? capitalize(w) : w))
    .join(' ');
}

/** Title-cased slug, for playbook titles with no frontmatter and no H1. */
export const titleFromSlug = (slug: string) =>
  slug.split(/[-_]+/).filter(Boolean).map((w, i) => TOKENS[w] ?? (i === 0 ? capitalize(w) : w)).join(' ');
