---
id: "esq-bench-enterprise-oracle-nl2sql-benchmark-shows-silent"
title: "ESQ-Bench: Enterprise Oracle NL2SQL Benchmark Shows Silent Semantic Divergence"
author: "Sanjay Mishra, Divya Chukkapalli, Ganesh R. Naik"
organization: "arxiv.org"
date: "2026-06-12"
url: "https://arxiv.org/abs/2608.23569"
source_type: "research-paper"
industries: ["horizontal-enterprise", "financial-services"]
problem_types: ["evaluation-measurement", "semantic-business-logic", "model-capability-gaps"]
software_types: ["text-to-sql-analytics", "llm-evaluation-harness"]
platforms_used: ["openai", "anthropic-claude", "postgres", "oracle", "openai-gpt-4"]
engagement_phases: ["discovery-scoping", "evaluation-hardening"]
summary: "ESQ-Bench tests NL2SQL models on six enterprise schemas with 465 tables and 164,682 rows. The benchmark uses 550 gold-validated question-query pairs across three complexity tiers. Execution accuracy falls as schema complexity rises. Many queries that execute still return semantically wrong results."
key_takeaways: ["Enterprise NL2SQL accuracy falls sharply with schema complexity.", "Execution success does not guarantee semantic correctness.", "Oracle dialect features create both errors and silent divergence.", "Model ranking can change when execution rates are controlled."]
evidence_tier: "T2"
evidence_note: "Named authors report first-hand benchmark construction and model evaluations in a preprint."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected high Spider and BIRD accuracy to transfer to enterprise Oracle databases. Instead, GPT-4o execution match fell to 57.2 percent on Tier 3 and silent divergence reached 73 to 99 percent among passing queries."
---

## Context

ESQ-Bench tests NL2SQL models on six enterprise schemas with 465 tables and 164,682 rows. The benchmark uses 550 gold-validated question-query pairs across three complexity tiers. Execution accuracy falls as schema complexity rises. Many queries that execute still return semantically wrong results.



- **Other tools mentioned:** Oracle Database, MySQL, SQL Server, GPT-4o, Claude Sonnet 4.6, Llama 3.2

## What went wrong

- **Execution match hides semantically wrong results.** — *Root cause:* Queries can execute but differ on Oracle NULL handling, type coercion, and boundary conditions.
- **Models generate non-Oracle SQL constructs.** — *Root cause:* Training and benchmarks favor SQLite and PostgreSQL syntax over Oracle FETCH FIRST, CONNECT BY, and MINUS.
- **Accuracy drops with enterprise schema complexity.** — *Root cause:* Enterprise schemas have 150 to 500 tables, partial foreign keys, and ambiguous column names.

## How to respond

- **Built Oracle-first schemas with identical seed data on four databases.** — The setup isolates dialect effects from data differences. Trade-off: Requires dialect-faithful DDL and seeded data for each platform.
- **Added Silent Divergence Rate to EM, EX, and Semantic Recall.** — The metric exposes wrong-result queries that pass execution checks. Trade-off: Needs gold-validated pairs and critical-condition test data.
- **Used schema-linked prompting for model comparison.** — It showed monotonic degradation across complexity tiers. Trade-off: Results depend on prompt design and execution-rate filtering.

## Measured outcomes and stack

- **GPT-4o schema-linked EX, Tier 1**: 79.8% *(first-hand)*
- **GPT-4o schema-linked EX, Tier 3**: 57.2% *(first-hand)*
- **Claude Sonnet 4.6 schema-linked EX, Tier 3**: 68.7% *(first-hand)*
- **Operational silent-divergence among EX-passing queries**: 73 to 99% *(first-hand)*
- **Llama 3.2 schema-linked bank-wide EX**: 13.3% (73 out of 550) *(first-hand)*
- **Stack:** models=GPT-4o, Claude Sonnet 4.6, Llama 3.2 | orchestration/RAG=Schema-linked prompting, Four-metric evaluation harness: EM, EX, SR, SD | enterprise=Oracle Database, PostgreSQL, MySQL, SQL Server

## Playbook steps

- Test NL2SQL on enterprise-scale schemas, not only Spider or BIRD.
- Seed identical data across target dialects before comparing models.
- Measure silent divergence separately from execution match.
- Include NULL traps, hierarchy queries, and ambiguous column names.
- Report execution rates with accuracy to avoid survivor bias.
- **Trap / anti-pattern:** Treat execution match as proof of correct business semantics.
- **Trap / anti-pattern:** Assume PostgreSQL or SQLite accuracy transfers to Oracle.
- **Trap / anti-pattern:** Compare zero-shot and schema-linked results without execution-rate controls.
- **Trap / anti-pattern:** Use schemas with empty tables or missing foreign-key context.
- **Ask on scoping call:** Which database dialect and version will production use?
- **Ask on scoping call:** How many tables and ambiguous column names exist in the target schema?
- **Ask on scoping call:** What NULL, pagination, and hierarchy semantics must the SQL preserve?
- **Ask on scoping call:** How will wrong-result queries be detected before release?

## Key takeaways

- Enterprise NL2SQL accuracy falls sharply with schema complexity.

- Execution success does not guarantee semantic correctness.

- Oracle dialect features create both errors and silent divergence.

- Model ranking can change when execution rates are controlled.

## Evidence

**T2** — Named authors report first-hand benchmark construction and model evaluations in a preprint.

## Source

[Sanjay Mishra, Divya Chukkapalli, Ganesh R. Naik](https://arxiv.org/abs/2608.23569) · arxiv.org · 2026-06-12
