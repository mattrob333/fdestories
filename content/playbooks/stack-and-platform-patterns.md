---
id: "stack-and-platform-patterns"
title: "Choose an integration pattern for the job"
author: "FDE Stories editors"
organization: "Tier4 Intelligence"
date: "2026-12-28"
url: "https://fdestories.com/playbooks/stack-and-platform-patterns"
source_type: "playbook"
industries: ["horizontal-enterprise"]
problem_types: ["legacy-integration", "security-compliance-rbac", "workflow-orchestration"]
software_types: ["rag-enterprise-search", "document-extraction-idp", "text-to-sql-analytics", "voice-ai", "agentic-workflow"]
platforms_used: []
engagement_phases: ["data-integration", "security-governance", "evaluation-hardening"]
summary: "Match the workflow to its source of truth, permission boundary and recovery test. Use the linked cases to challenge the design."
key_takeaways: ["Keep the authoritative record in the system that owns it.", "Test a missing dependency and a repeated request before rollout."]
evidence_tier: "T5"
evidence_note: "Editorial synthesis. Each section links to its supporting accounts and their evidence limits."
usage_rights_status: "unknown"
training_eligible: false
---

## Enterprise search

Start with a permission-aware keyword index and a small set of real questions. Add semantic retrieval only where it finds missing evidence. Carry the original access rules through ranking and citations.

[How Glean keeps search results within a user’s permissions](/stories/glean-enterprise-ai-assistant-lessons) · [Keyword search found documents the embeddings missed](/stories/x-eugeneyan-1804270554033328359) · [Headings went missing from a production search index](/stories/x-kibsoft_mk-2115481132783509605)

## Document extraction

Choose the parser by layout. Preserve page coordinates so staff can check a field against the scan. Validate amounts and identifiers in code. Send uncertain fields to a reviewer.

[Two-column PDFs scrambled the reading order](/stories/x-deviantecho-2122730626461958265) · [How Phimex checks a customs field against the original](/stories/litecycle-phimex-customs-processor) · [What counts as an invoice that needs no human touch?](/stories/sap-s4hana-finance-idp)

## Natural-language analytics

Expose approved views and a dictionary of business metrics. Start from verified queries and run under read-only permissions. Check the totals against a report the business already trusts.

[A SQL query can run and still answer the wrong question](/stories/microsoft-text-to-sql-frontier) · [Why Snowflake gives a SQL assistant verified queries](/stories/snowflake-cortex-analyst) · [A sparse brand column fooled a SQL agent](/stories/x-_asimbiswal-2031066994167173290)

## Voice support

Measure the full audio path. Plan how to handle interruptions and long pauses. Give the human recipient the reason for transfer so the caller can continue without starting over.

[Which calls work well for a voice agent?](/stories/vapi-voice-ai-findings-from-field) · [A fast dashboard hid a 950-millisecond pause](/stories/x-flanciscoz-2112954959813886423) · [A Malayalam voice agent took seven seconds to say hello](/stories/x-jibinellickal-2116539942461735138)

## Financial posting

Separate extraction from arithmetic. Use an independent control total, present a preview and require approval for sensitive entries. Record the transaction ID so retries cannot post twice.

[Nine checks passed a bad cash forecast](/stories/x-booksandbotsai-2109816158727619040) · [Keeping arithmetic out of the month-end extraction step](/stories/x-mardehaym-2137098911944970468) · [Two wrong totals can still agree](/stories/x-michikotech-2137109299377864743)

## Security operations

Use a read-only identity to collect evidence. Keep account changes behind a separate approval. Link findings to the source events and sample automatically closed cases for missed incidents.

[How Splunk decides which security tasks to delegate](/stories/splunk-soc-delegate-guide-bound) · [How St. Luke’s handles suspected phishing](/stories/microsoft-st-lukes-security-copilot)

## Legacy modernization

Map calls and data dependencies before generating a specification. Keep an experienced maintainer responsible for the expected behavior. Run old and new code on identical fixtures.

[Read the COBOL before translating it](/stories/aws-cobol-modernization-learnings) · [Morgan Stanley used AI to describe legacy code](/stories/morgan-stanley-devgen-ai) · [Thoughtworks mapped a 15-million-line mainframe](/stories/thoughtworks-automotive-mainframe-modernization)

## Field service

Store the latest approved work order with a visible timestamp. Preserve changes locally when a device loses its connection and check for conflicts on reconnect. Stop when safety information is stale.

[What a field crew needs before a job safety briefing](/stories/aws-field-workforce-safety-multi-agent) · [When a field technician loses connectivity](/stories/ibm-maximo-field-service-ai-workforce)

## Agent tools

Give each tool one purpose and a narrow identity. Set time and step limits. Record successful changes outside the chat and make recovery independent of the agent’s credentials.

[What to save from an agent’s first production runs](/stories/x-hwchase17-2053157547985834227) · [An agent repeated the same call until someone intervened](/stories/x-lintilla369-2125728121974358173) · [A staging task deleted the PocketOS production database](/stories/zenity-pocketos-agent-database-deletion)
