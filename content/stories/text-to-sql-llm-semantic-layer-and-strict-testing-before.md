---
id: "text-to-sql-llm-semantic-layer-and-strict-testing-before"
title: "Text to SQL LLM: Semantic Layer and Strict Testing Before Rollout"
author: "Neil Dave"
organization: "Kanerika"
date: "2026-12-09"
url: "https://kanerika.com/blogs/text-to-sql-llm/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise", "life-sciences"]
problem_types: ["hallucination-reliability", "evaluation-measurement", "semantic-business-logic", "security-compliance-rbac"]
software_types: ["text-to-sql-analytics", "llm-evaluation-harness"]
platforms_used: ["snowflake", "bigquery", "databricks-genie", "microsoft-fabric", "databricks-lakehouse", "anthropic-claude", "snowflake-cortex", "postgres", "oracle"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "A text to SQL LLM is one stage in a five-stage pipeline. The other stages retrieve schema context, resolve business meaning, validate SQL, and run it under user permissions. Public benchmark scores do not predict accuracy on a real warehouse. Test on your own schema with strict result matching across at least two data fixtures."
key_takeaways: ["The model is one stage of five; missing context causes most failures.", "Leaderboards shortlist models but cannot predict accuracy on your schema.", "Strict matching on two fixtures catches wrong queries that set-based checks pass.", "Prompting first, repair loop second, fine-tuning last."]
evidence_tier: "T4"
evidence_note: "Named author on vendor blog; benchmark figures attributed to external teams and docs."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expect a high leaderboard score to mean high warehouse accuracy. In reality, GPT-4o fell from 86.6% on Spider 1.0 to 10.1% on Spider 2.0 enterprise tasks."
---

## Context

A text to SQL LLM is one stage in a five-stage pipeline. The other stages retrieve schema context, resolve business meaning, validate SQL, and run it under user permissions. Public benchmark scores do not predict accuracy on a real warehouse. Test on your own schema with strict result matching across at least two data fixtures.

- **Other tools mentioned:** sqlite, Power BI, AskData, Genloop Sentinel Agent v2 Pro

## What went wrong

- **Model guesses wrong business meaning for terms like revenue or last quarter.** — *Root cause:* Schema alone lacks business definitions, metric grain, and join paths.
- **Set-based execution accuracy passes wrong queries.** — *Root cause:* Clean fixture data never exercises the filter, join, or count that the query gets wrong.
- **Benchmark scores overstate production accuracy.** — *Root cause:* Benchmarks use clean, documented databases and oracle knowledge hints production users never type.

## How to respond

- **Put business definitions in a semantic layer the model reads, not in per-team prompts.** — Gives the model metric, grain, filter, and join definitions before SQL generation. Trade-off: Requires upfront definition work and governance.
- **Score answers with strict ordered matching on at least two fixtures, one clean and one awkward.** — Strict matching across both fixtures caught all four hand-made wrong queries in the scorer test. Trade-off: More fixture design work than a single set-based check.
- **Start with prompting plus semantic layer, add agentic repair only for proven join or dialect errors, fine-tune last.** — Most failures come from missing context, not from the model. Trade-off: Delays repair and fine-tuning until tests prove need.
- **Enforce read-only grants, row-level security, query limits, timeouts, and logging in the database.** — Generated SQL runs under the asking user's own permissions. Trade-off: Database controls must be set before rollout.

## Measured outcomes and stack

- **GPT-4o Spider 1.0 benchmark score**: 86.6% *(vendor-claimed)*
- **GPT-4o Spider 2.0 tasks solved**: 86.6% on Spider 1.0 → 10.1% *(vendor-claimed)*
- **Top BIRD leaderboard score vs human**: 83.40% vs 92.96% *(vendor-claimed)*
- **Wrong queries passed by set-based accuracy**: 4 of 4 passed; strict matching on both fixtures caught all 4 *(vendor-claimed)*
- **Stack:** models=GPT-4o | orchestration/RAG=semantic layer, schema retrieval, validate and repair loop | enterprise=BigQuery, Snowflake, Databricks Genie, Microsoft Fabric data agent, Power BI

## Playbook steps

- Build a semantic layer with metric definitions, grain, filters, and join paths first.
- Test a prompted model plus semantic layer on your own schema before anything else.
- Score with strict ordered matching on at least two fixtures, one clean and one awkward.
- Add an agentic repair loop only when tests show join or dialect errors it can fix.
- Fine-tune last, only for gaps that context cannot close.
- Enforce read-only grants, row-level security, timeouts, and logging in the database before rollout.
- **Trap / anti-pattern:** Trusting a top BIRD or Spider score as a production accuracy estimate.
- **Trap / anti-pattern:** Scoring with set-based execution accuracy on a single clean fixture.
- **Trap / anti-pattern:** Putting business definitions in individual team prompts instead of a shared semantic layer.
- **Trap / anti-pattern:** Judging generated SQL text instead of the final answer.
- **Ask on scoping call:** Which terms have multiple business meanings, such as revenue, and who owns each definition?
- **Ask on scoping call:** Does the warehouse have documented metadata, or do definitions live in dashboard formulas?
- **Ask on scoping call:** What awkward data cases exist: cancelled orders, multi-line orders, repeat buyers, join fan-out?
- **Ask on scoping call:** Can generated SQL run read-only under each user's own row-level permissions?

## Key takeaways

- The model is one stage of five; missing context causes most failures.

- Leaderboards shortlist models but cannot predict accuracy on your schema.

- Strict matching on two fixtures catches wrong queries that set-based checks pass.

- Prompting first, repair loop second, fine-tuning last.

## Evidence

**T4** — Named author on vendor blog; benchmark figures attributed to external teams and docs.

## Source

[Neil Dave](https://kanerika.com/blogs/text-to-sql-llm/) · Kanerika · 2026-12-09
