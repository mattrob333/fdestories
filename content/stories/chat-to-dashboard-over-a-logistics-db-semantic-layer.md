---
id: "chat-to-dashboard-over-a-logistics-db-semantic-layer"
title: "Chat-to-Dashboard over a Logistics DB: Semantic Layer and Guardrails Research"
author: "Julius-mercator"
organization: "gist.github.com"
date: "unknown"
url: "https://gist.github.com/Julius-mercator/b78185acb27329feb3508768444bd583"
source_type: "engineering-blog"
industries: ["logistics-supply-chain"]
problem_types: ["hallucination-reliability", "semantic-business-logic", "evaluation-measurement", "security-compliance-rbac", "prompt-injection-exfiltration"]
software_types: ["text-to-sql-analytics", "rag-enterprise-search", "llm-evaluation-harness", "agent-security-guardrails"]
platforms_used: ["postgres", "openai", "anthropic-claude", "snowflake", "dbt", "databricks-genie", "databricks-lakehouse", "github", "bigquery", "google-gemini"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "The report argues text-to-SQL often returns plausible but wrong numbers. It recommends a curated semantic layer, decomposed agents, human confirmation, and abstention. It places read-only execution and tenant isolation at Layer 0, below all model layers."
key_takeaways: ["Make wrong answers loud through errors, confirmation, and abstention.", "A semantic layer is the strongest cited accuracy lever within modeled scope.", "Database-enforced read-only access and RLS protect against model failure.", "Log every query path to build a domain-specific eval set."]
evidence_tier: "T5"
evidence_note: "Secondary research report citing vendor and first-party sources, with provenance flags."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams may expect single-shot text-to-SQL over raw schema to work. In practice, Uber saw declining accuracy as tables grew and queries used wrong enum values or non-existent tables."
---

## Context

The report argues text-to-SQL often returns plausible but wrong numbers. It recommends a curated semantic layer, decomposed agents, human confirmation, and abstention. It places read-only execution and tenant isolation at Layer 0, below all model layers.



- **Other tools mentioned:** Uber QueryGPT, WrenAI, Vanna.ai, Dataherald, Langroid

## What went wrong

- **LLM generated SQL that ran cleanly but returned wrong or empty results.** — *Root cause:* Wrong enum values and hallucinated tables or columns from raw schema retrieval.
- **Single-shot text-to-SQL accuracy declined as more tables and SQL samples were added.** — *Root cause:* Flat similarity search on raw prompts did not return relevant schema.
- **AI-generated SQL could leak across tenants or perform writes if the model added wrong filters.** — *Root cause:* Tenant filtering depended on model-generated WHERE clauses.
- **Database rows could contain prompt-injection text.** — *Root cause:* Free-text fields such as vendor names and notes are untrusted input.

## How to respond

- **Constrain generation to a curated semantic and metrics layer instead of raw schema introspection.** — dbt and Snowflake reports cited higher accuracy within modeled scope. Trade-off: Questions outside modeled scope fail or require modeling work.
- **Decompose generation into Intent, Table, and generation agents with human acknowledgement of tables.** — Intent mapping narrowed retrieval radius before table search. Trade-off: More orchestration and latency than single-shot generation.
- **Use a dedicated read-only Postgres role and Row-Level Security with a per-request tenant session variable.** — Postgres enforces RLS on every query regardless of how SQL was generated. Trade-off: Requires database policy setup and session handling.
- **Add static SQL checks, EXPLAIN cost gate, statement timeout, LIMIT injection, and row caps.** — Checks reject non-SELECT and non-allow-listed tables or columns before execution. Trade-off: Valid but expensive queries may be rejected.
- **Confirm and clarify with the human before committing, and abstain when a question is infeasible.** — Prevents silent wrong answers from reaching shipment decisions. Trade-off: Adds interaction steps.

## Measured outcomes and stack

- **Snowflake internal real-world BI eval accuracy for GPT-4o**: 90%+ public Spider headline → 51% *(vendor-claimed)*
- **dbt semantic-layer accuracy, Claude Sonnet 4.6**: 98.2% *(vendor-claimed)*
- **dbt semantic-layer accuracy, GPT-5.3**: 100% *(vendor-claimed)*
- **Stack:** models=GPT-4o, Claude Sonnet 4.6, GPT-5.3 | orchestration/RAG=Intent Agent, Table Agent, Domain-scoped RAG over vector DB, Semantic / metrics layer | enterprise=Postgres po_line, shipments, WIP, change_history

## Playbook steps

- Build Layer 0 first: read-only role, allow-listed tables, and Postgres RLS for tenant isolation.
- Create a curated semantic and metrics layer with governed sample values.
- Decompose queries into intent, table selection, pruning, and generation steps.
- Require human acknowledgement of selected tables before execution.
- Validate SQL statically, run EXPLAIN cost checks, and enforce timeout and row limits.
- Confirm ambiguous questions with the user and abstain when infeasible.
- **Trap / anti-pattern:** Single-shot text-to-SQL over flat RAG on all schema.
- **Trap / anti-pattern:** Trusting model-generated tenant filters.
- **Trap / anti-pattern:** Using vendor benchmark scores as proof of domain accuracy.
- **Trap / anti-pattern:** Giving an LLM SQL agent code-execution or filesystem privileges.
- **Trap / anti-pattern:** Treating database free-text rows as trusted instructions.
- **Ask on scoping call:** Which business metrics and enum values belong in the semantic layer?
- **Ask on scoping call:** Which tables and views are allow-listed for read-only access?
- **Ask on scoping call:** How is the current tenant set per request for RLS?
- **Ask on scoping call:** What questions must the system abstain on instead of guessing?
- **Ask on scoping call:** What golden questions and expected results define domain accuracy?

## Key takeaways

- Make wrong answers loud through errors, confirmation, and abstention.

- A semantic layer is the strongest cited accuracy lever within modeled scope.

- Database-enforced read-only access and RLS protect against model failure.

- Log every query path to build a domain-specific eval set.

## Evidence

**T5** — Secondary research report citing vendor and first-party sources, with provenance flags.

## Source

[Julius-mercator](https://gist.github.com/Julius-mercator/b78185acb27329feb3508768444bd583) · gist.github.com · unknown
