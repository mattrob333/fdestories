---
id: "uber-querygpt-multi-agent-text-to-sql-at-1-2m-monthly"
title: "Uber QueryGPT Multi-Agent Text-to-SQL at 1.2M Monthly Queries"
author: "Chethan Ramaswamy"
organization: "dev.to"
date: "2026-11-25"
url: "https://dev.to/chethanramaswamy/how-uber-scaled-text-to-sql-to-12m-monthly-queries-inside-querygpts-multi-agent-architecture-592j"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["data-quality-silos", "hallucination-reliability", "evaluation-measurement", "latency-cost", "semantic-business-logic"]
software_types: ["text-to-sql-analytics", "agentic-workflow", "llm-evaluation-harness"]
platforms_used: ["openai-gpt-4", "azure"]
engagement_phases: ["prototype-poc", "data-integration", "evaluation-hardening", "production-rollout"]
summary: "Uber replaced a single-pass RAG text-to-SQL prototype with a multi-agent pipeline. The pipeline routes intent to domain workspaces, confirms tables with a human, prunes columns, then generates SQL. The system serves about 1.2 million interactive queries per month."
key_takeaways: ["Bound retrieval with workspaces before searching tables.", "Confirm tables early to prevent cascading SQL errors.", "Prune columns as a separate agent step.", "Track non-empty execution alongside syntax success."]
evidence_tier: "T5"
evidence_note: "Secondary DEV Community summary of Uber's engineering deep dive."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected flat vector search over table DDL to scale. Retrieval degraded as hundreds of tables were added and wide schemas overflowed context windows."
---

## Context

Uber replaced a single-pass RAG text-to-SQL prototype with a multi-agent pipeline. The pipeline routes intent to domain workspaces, confirms tables with a human, prunes columns, then generates SQL. The system serves about 1.2 million interactive queries per month.

## What went wrong

- **Vector similarity between business questions and raw DDL degraded as hundreds of tables were added.** — *Root cause:* Flat k-NN search across a monolithic catalog.
- **Wide tables with 200+ columns consumed 40K-60K tokens per table and overflowed context limits.** — *Root cause:* Retrieving full DDL for three tables in one prompt.
- **Generated SQL compiled but returned zero rows due to wrong enum values.** — *Root cause:* LLM guessed values such as 'Finished' instead of stored 'Completed'.

## How to respond

- **Added an Intent Agent to route each prompt to one of 12 System Workspaces before retrieval.** — Scoped search avoided unrelated Ads or IT schemas. Trade-off: Requires curated workspace boundaries.
- **Added a Table Agent with a human-in-the-loop checkpoint before SQL generation.** — Users could correct table selection before errors cascaded. Trade-off: Adds a user confirmation step.
- **Added a Column Prune Agent to strip irrelevant columns before generation.** — Reduced a 200-column schema to only needed fields and prevented overflows. Trade-off: Adds an intermediate LLM call.
- **Built a golden benchmark with vanilla and decoupled flows and five evaluation signals.** — Isolated retrieval errors from SQL synthesis errors and caught zero-row failures. Trade-off: Requires ground-truth intent and SQL maintenance.

## Measured outcomes and stack

- **Monthly interactive queries**: ~1.2 million *(vendor-claimed)*
- **Share of volume from Operations**: ~36% *(vendor-claimed)*
- **Average query authoring time**: ~10 minutes → ~3 minutes *(vendor-claimed)*
- **Stack:** models=GPT-4 Turbo (1106) | orchestration/RAG=Intent Agent, Table Agent, Column Prune Agent, Scoped vector search | enterprise=Uber data warehouse, 12 System Workspaces

## Playbook steps

- Partition the data catalog into curated domain workspaces.
- Route each prompt with an Intent Agent before vector search.
- Propose candidate tables and require human confirmation.
- Prune each selected table DDL to relevant columns only.
- Generate SQL with custom business and date rules.
- Evaluate with a golden benchmark in vanilla and decoupled modes.
- **Trap / anti-pattern:** Do not run flat vector search over raw DDL for a monolithic catalog.
- **Trap / anti-pattern:** Do not dump full wide-table DDL into a single generation prompt.
- **Trap / anti-pattern:** Do not treat compilable SQL with zero rows as success.
- **Ask on scoping call:** How many domains and tables must retrieval cover?
- **Ask on scoping call:** Which tables exceed 200 columns or 40K tokens?
- **Ask on scoping call:** Can users confirm table selection before generation?
- **Ask on scoping call:** What golden questions and ground-truth SQL exist for evaluation?

## Key takeaways

- Bound retrieval with workspaces before searching tables.

- Confirm tables early to prevent cascading SQL errors.

- Prune columns as a separate agent step.

- Track non-empty execution alongside syntax success.

## Evidence

**T5** — Secondary DEV Community summary of Uber's engineering deep dive.

## Source

[Chethan Ramaswamy](https://dev.to/chethanramaswamy/how-uber-scaled-text-to-sql-to-12m-monthly-queries-inside-querygpts-multi-agent-architecture-592j) · dev.to · 2026-11-25
