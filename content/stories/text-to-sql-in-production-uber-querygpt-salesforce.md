---
id: "text-to-sql-in-production-uber-querygpt-salesforce"
title: "Text-to-SQL in Production: Uber QueryGPT, Salesforce, LinkedIn"
author: "Umapathy A"
organization: "BuildMVPFast"
date: "2026-03-20"
url: "https://www.buildmvpfast.com/blog/text-to-sql-production-uber-salesforce-plain-english-2026"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["hallucination-reliability", "evaluation-measurement", "security-compliance-rbac", "latency-cost", "semantic-business-logic"]
software_types: ["text-to-sql-analytics"]
platforms_used: ["snowflake", "snowflake-cortex", "databricks-genie", "bigquery", "google-gemini", "microsoft-copilot-studio", "databricks-lakehouse", "openai", "openai-gpt-4", "langchain"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "Text-to-SQL accuracy drops sharply on real enterprise schemas versus clean benchmarks. Uber runs a four-agent pipeline for 1.2 million queries per month. A semantic layer, curated schemas, and guardrails separate demos from production use."
key_takeaways: ["Enterprise schema complexity breaks benchmark expectations.", "A semantic layer is required for production accuracy.", "Guardrails must run before query execution.", "Embedding in existing workflows drives adoption."]
evidence_tier: "T5"
evidence_note: "Secondary blog summarizing named vendor and company claims without primary sources."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected high benchmark accuracy to transfer to production. Real enterprise schemas produced far lower accuracy and ambiguous business definitions."
---

## Context

Text-to-SQL accuracy drops sharply on real enterprise schemas versus clean benchmarks. Uber runs a four-agent pipeline for 1.2 million queries per month. A semantic layer, curated schemas, and guardrails separate demos from production use.

- **Other tools mentioned:** QueryGPT, DARWIN, Spider 1.0, Spider 2.0

## What went wrong

- **Benchmark accuracy did not transfer to enterprise schemas.** — *Root cause:* Spider 1.0 used 200 clean academic databases with simple schemas.
- **Ambiguous business metrics produced multiple valid SQL answers.** — *Root cause:* Terms such as revenue lacked agreed definitions, time ranges, and limits.
- **Generated queries could run runaway joins and consume credits.** — *Root cause:* No pre-execution checks or cost limits on generated SQL.
- **Standalone apps had low adoption.** — *Root cause:* Users had to switch context away from existing analysis tools.

## How to respond

- **Route questions through an Intent Agent to 12 curated business workspaces.** — Each workspace supplied relevant SQL samples and table schemas. Trade-off: Requires workspace curation and maintenance.
- **Add a semantic layer mapping business vocabulary to schemas.** — Context improved accuracy on messy enterprise databases. Trade-off: Requires domain experts to define metrics.
- **Run parallel attempts and select the consensus answer.** — Salesforce reported improved reliability for high-stakes queries. Trade-off: Higher LLM cost and latency.
- **Use read-only access, keyword blocklists, schema sandboxing, EXPLAIN checks, and audit logging.** — Controls block destructive SQL, injection patterns, and runaway joins. Trade-off: Adds execution overhead and engineering work.
- **Embed the bot in DARWIN instead of a standalone app.** — Adoption increased 5-10x when users did not switch context. Trade-off: Requires integration with the existing platform.

## Measured outcomes and stack

- **Uber QueryGPT monthly queries**: 1.2 million *(vendor-claimed)*
- **Uber query authoring time**: 10 minutes → roughly 3 minutes *(vendor-claimed)*
- **Uber users with reduced authoring time**: 78% *(vendor-claimed)*
- **Spider 2.0 GPT-4o accuracy**: 10.1% *(unverified)*
- **Spider 2.0 best agent result**: 21.3% *(unverified)*
- **Salesforce reliability**: 50% accuracy → one error per day *(vendor-claimed)*
- **Stack:** models=GPT-4o, o1-preview, Gemini | orchestration/RAG=four-agent pipeline: Intent, Table, and other agents, parallel consensus attempts, YAML-based semantic model | enterprise=Snowflake, BigQuery, Databricks, DARWIN

## Playbook steps

- Define business metrics in a semantic layer before building generation.
- Curate workspaces with approved tables, schemas, and SQL samples.
- Select tables with a dedicated agent before query generation.
- Enforce read-only access and block destructive or injection keywords.
- Run EXPLAIN before execution and log all generated queries.
- Evaluate with tiered ratings, not binary pass or fail.
- **Trap / anti-pattern:** Trusting Spider 1.0 scores for enterprise production estimates.
- **Trap / anti-pattern:** Using one monolithic prompt for intent, table selection, and SQL generation.
- **Trap / anti-pattern:** Exposing raw production tables and sensitive data to the LLM.
- **Trap / anti-pattern:** Shipping a standalone app that forces a context switch.
- **Trap / anti-pattern:** Measuring accuracy alone without correctness, permissions, latency, and cost.
- **Ask on scoping call:** Which metrics have agreed business definitions and owners?
- **Ask on scoping call:** Which tables and views may the LLM see for each user group?
- **Ask on scoping call:** What accuracy and cost limits apply to wrong answers?
- **Ask on scoping call:** Where do users already do analysis, so the tool can embed there?

## Key takeaways

- Enterprise schema complexity breaks benchmark expectations.

- A semantic layer is required for production accuracy.

- Guardrails must run before query execution.

- Embedding in existing workflows drives adoption.

## Evidence

**T5** — Secondary blog summarizing named vendor and company claims without primary sources.

## Source

[Umapathy A](https://www.buildmvpfast.com/blog/text-to-sql-production-uber-salesforce-plain-english-2026) · BuildMVPFast · 2026-03-20
