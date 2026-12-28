---
id: "dist-exa_web_df273280e8a9"
title: "Enterprise Natural-Language Data Agent Four-Way Comparison: Fabric, Genie, Cortex Analyst, DIY Text-to-SQL"
author: "unknown"
organization: "turbo998.github.io"
date: "unknown"
url: "https://turbo998.github.io/workshops/data-lab/comparisons/fabric-enterprise-data-agent-text2sql-fabric-genie-cortex-oss-faq.en.md"
source_type: "engineering-blog"
industries: ["horizontal-enterprise", "logistics-supply-chain", "financial-services"]
problem_types: ["hallucination-reliability", "evaluation-measurement", "security-compliance-rbac", "latency-cost", "data-quality-silos"]
software_types: ["text-to-sql-analytics", "rag-enterprise-search", "agentic-workflow"]
platforms_used: ["microsoft-fabric", "databricks-genie", "snowflake-cortex", "langchain", "microsoft-365-copilot", "microsoft-teams", "databricks-lakehouse", "snowflake", "databricks-unity-catalog", "palantir-foundry"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "security-governance"]
summary: "The page compares Fabric Data Agent, Databricks Genie, Snowflake Cortex Analyst, and DIY open-source Text-to-SQL. It argues semantic models reduce metric drift versus raw-table SQL. It also warns that shared service accounts bypass per-user row-level security."
key_takeaways: ["Semantic grounding matters more than raw SQL generation for trusted metrics.", "Identity passthrough prevents cross-region data leaks.", "Vendor and synthetic claims need separate evidence labels."]
evidence_tier: "T5"
evidence_note: "Secondary comparison page mixing vendor specs, local harness results, and synthetic scenario models."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected raw-table Text-to-SQL to answer business questions directly. In test DL-23 it produced +14.2% EBITDA drift and 54.0% accuracy."
---

## Context

The page compares Fabric Data Agent, Databricks Genie, Snowflake Cortex Analyst, and DIY open-source Text-to-SQL. It argues semantic models reduce metric drift versus raw-table SQL. It also warns that shared service accounts bypass per-user row-level security.


- **Other tools mentioned:** Fabric Data Agent, Fabric IQ Ontology, Work IQ, Vanna, WrenAI, Databricks AI/BI Genie, Snowflake Cortex Analyst, Power BI DAX, Eventhouse KQL, Fabric Graph

## What went wrong

- **Raw-table DIY Text-to-SQL caused metric drift in DL-23.** — *Root cause:* LLM joined deprecated staging tables without audited semantic definitions.
- **Shared service accounts bypassed per-user RLS.** — *Root cause:* DIY bots used a shared account or prompt-level WHERE clauses instead of identity passthrough.
- **Single-engine SQL bots could not handle streams, graphs, and audited BI measures in one query.** — *Root cause:* No quad-modal routing across KQL, DAX, GQL, and SQL.

## How to respond

- **Ground answers in audited Power BI DAX measures and ontology instead of raw tables.** — Local harness reported 99.85% routing accuracy and 0.0% drift for the governed path. Trade-off: Requires existing or curated semantic models.
- **Use Entra Agent ID OBO passthrough into OneLake RLS/CLS/OLS.** — Page claims 0.00% cross-region leak versus shared-account leak in the legacy pattern. Trade-off: Requires Microsoft identity and Fabric security setup.
- **Route intent across NL2DAX, NL2KQL, NL2GQL, and NL2SQL.** — Allows one question to combine live stream, audited margin, graph, and write-back. Trade-off: More platform components to operate than a single SQL bot.

## Measured outcomes and stack

- **Deterministic routing evaluation accuracy**: 663 / 664 = 99.85% *(unverified)*
- **Raw-table Text-to-SQL EBITDA drift in DL-23**: +14.2% *(unverified)*
- **Python unit tests pass rate**: 328 / 328 (100%) *(unverified)*
- **Modeled latency, n=664 routing matrix**: 130.0 ms → 129.5 ms *(unverified)*
- **Stack:** models=n/a | orchestration/RAG=Quad-modal router: NL2DAX, NL2KQL, NL2SQL, NL2GQL, Semantic grounding via Power BI DAX / TMDL and Apache Ossie YAML | enterprise=Microsoft Fabric OneLake, Power BI, Databricks Unity Catalog, Snowflake

## Playbook steps

- Define audited semantic measures before building Text-to-SQL.
- Test raw-table prompts against a known case and measure drift.
- Enforce per-user identity passthrough for RLS/CLS.
- Route stream, BI, graph, and warehouse questions to separate engines.
- Separate vendor specs, local harness results, and synthetic models in reporting.
- **Trap / anti-pattern:** Dumping 500 raw table DDLs into the prompt.
- **Trap / anti-pattern:** Using a shared service account for user queries.
- **Trap / anti-pattern:** Treating synthetic scenario latency and TCO as measured production results.
- **Trap / anti-pattern:** Using prompt-level WHERE clauses as a security control.
- **Ask on scoping call:** Do audited DAX or YAML semantic models already exist?
- **Ask on scoping call:** Which queries need live streams, graphs, or write-back?
- **Ask on scoping call:** How must per-user RLS/CLS be enforced?
- **Ask on scoping call:** Is the target Fabric, Databricks, Snowflake, or a portable DIY stack?

## Key takeaways

- Semantic grounding matters more than raw SQL generation for trusted metrics.

- Identity passthrough prevents cross-region data leaks.

- Vendor and synthetic claims need separate evidence labels.

## Evidence

**T5** — Secondary comparison page mixing vendor specs, local harness results, and synthetic scenario models.

## Source

[unknown](https://turbo998.github.io/workshops/data-lab/comparisons/fabric-enterprise-data-agent-text2sql-fabric-genie-cortex-oss-faq.en.md) · turbo998.github.io · unknown
