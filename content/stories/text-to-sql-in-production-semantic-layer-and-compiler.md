---
id: "text-to-sql-in-production-semantic-layer-and-compiler"
title: "Text-to-SQL in Production: Semantic Layer and Compiler Over Raw SQL"
author: "Dinesh Chandra"
organization: "Independent Engineering"
date: "2026-05-06"
url: "https://www.datalane-data.blog/blog/text-to-sql-in-production/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["semantic-business-logic", "evaluation-measurement", "latency-cost", "hallucination-reliability", "data-quality-silos"]
software_types: ["text-to-sql-analytics"]
platforms_used: ["dbt", "snowflake-cortex", "snowflake", "databricks-lakehouse", "airflow", "bigquery", "azure"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "The author shipped text-to-SQL twice. The first version generated SQL directly against the warehouse and failed after six weeks. The second version used a semantic layer and a deterministic compiler and ran for over a year."
key_takeaways: ["The difference between deployments was not the model; it was removing table access from the model.", "Execution accuracy on a golden set is the launch metric; syntactic validity is table stakes.", "Budget cost per question, not cost per token.", "Refused questions form a prioritized backlog of metrics the business wants."]
evidence_tier: "T2"
evidence_note: "Named author states first-hand experience shipping text-to-SQL twice."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected a frontier model generating SQL directly would work in production. Production instead had 412 tables, ambiguous revenue definitions, and join and grain errors that produced silently wrong numbers."
---

## Context

The author shipped text-to-SQL twice. The first version generated SQL directly against the warehouse and failed after six weeks. The second version used a semantic layer and a deterministic compiler and ran for over a year.

## What went wrong

- **Multiple tables could answer revenue questions with different definitions.** — *Root cause:* Raw billing extract, refund-adjusted mart, and finance-blessed model differed in tax, refunds, and recognition date.
- **First deployment generated SQL directly against warehouse schema.** — *Root cause:* Model chose table names and join paths without semantic constraints.
- **Unpruned scans caused high warehouse cost.** — *Root cause:* Cost was not controlled in the compiler and queries lacked pruning and limits.
- **Golden set score showed system was not ready.** — *Root cause:* Execution accuracy was 41 out of 60 before hardening.

## How to respond

- **Generate a query spec against a semantic layer and compile SQL deterministically.** — The model chooses metrics and filters; the compiler writes SQL and enforces verified join paths and grain. Trade-off: Anything the compiler cannot express becomes a refusal.
- **Build a golden set of at least 60 questions with verified answers and score by result sets.** — Execution accuracy exposed wrong results that syntactic validity would miss. Trade-off: Requires hand-verified answers before building the UI.
- **Add read-only role, LIMIT, timeout, and query tags in the compiler guard.** — Controls cost and attribution at execution time. Trade-off: Adds enforcement layer before warehouse execution.
- **Cache identical spec plus semantic layer version for 15 minutes.** — Repeated morning questions returned identical results without warehouse spend. Trade-off: Cache key must include semantic layer version.
- **Always show generated SQL and treat refusal as a first-class response.** — Analysts caught bad specs quickly and wrong numbers became reviewable. Trade-off: Business users rarely inspect SQL.

## Measured outcomes and stack

- **Questions per week in second deployment**: roughly 300 questions a week *(first-hand)*
- **Golden set execution accuracy before readiness**: 41 out of 60 *(first-hand)*
- **Warehouse spend reduction from 15-minute cache**: about 30% *(first-hand)*
- **Production warehouse tables**: 412 tables *(first-hand)*
- **Mid-tier model cost vs frontier on golden set**: roughly a fifth of the cost *(first-hand)*
- **Stack:** models=frontier model, mid-tier models | orchestration/RAG=semantic layer in YAML, LLM emits query spec as JSON, deterministic SQL compiler, 15-minute result cache keyed on spec hash | enterprise=warehouse, dbt project

## Playbook steps

- Build the semantic layer first: metrics, dimensions, verified join paths, and grain.
- Have the LLM emit a JSON query spec, not raw SQL.
- Validate names and grain; refuse and explain if validation fails.
- Compile SQL deterministically with read-only role, LIMIT, timeout, and query tag.
- Build a golden set of at least 60 verified questions and score by result sets.
- Cache by spec hash plus semantic layer version.
- **Trap / anti-pattern:** Letting the model emit raw SQL as the primary path.
- **Trap / anti-pattern:** Dumping the full schema into context instead of semantics.
- **Trap / anti-pattern:** No grain guard on metrics, allowing fan-out double-counting.
- **Trap / anti-pattern:** Treating refusal as failure and forcing an answer.
- **Trap / anti-pattern:** Shipping without query tags for cost attribution.
- **Ask on scoping call:** Which table is the finance-blessed source for each key metric?
- **Ask on scoping call:** What are the verified join paths and safe aggregation grains?
- **Ask on scoping call:** Can you provide 60 questions with hand-verified answers?
- **Ask on scoping call:** What is the acceptable cost per question and scan budget?
- **Ask on scoping call:** Which metrics are not yet defined and should trigger refusal?

## Key takeaways

- The difference between deployments was not the model; it was removing table access from the model.

- Execution accuracy on a golden set is the launch metric; syntactic validity is table stakes.

- Budget cost per question, not cost per token.

- Refused questions form a prioritized backlog of metrics the business wants.

## Evidence

**T2** — Named author states first-hand experience shipping text-to-SQL twice.

## Source

[Dinesh Chandra](https://www.datalane-data.blog/blog/text-to-sql-in-production/) · Independent Engineering · 2026-05-06
