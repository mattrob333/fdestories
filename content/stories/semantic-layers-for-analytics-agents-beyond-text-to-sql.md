---
id: "semantic-layers-for-analytics-agents-beyond-text-to-sql"
title: "Semantic Layers for Analytics Agents Beyond Text-to-SQL"
author: "Lina Feig"
organization: "The AI Practitioner Podcast"
date: "2026-11-27"
url: "https://exa.ai/library/podcast/v4v3jgbf7wr/episode/rhsfqkwzx4v"
source_type: "interview-podcast"
industries: ["retail-ecommerce"]
problem_types: ["semantic-business-logic", "hallucination-reliability", "security-compliance-rbac", "evaluation-measurement"]
software_types: ["text-to-sql-analytics", "llm-evaluation-harness"]
platforms_used: ["snowflake", "dbt", "mcp", "databricks-lakehouse"]
engagement_phases: ["discovery-scoping", "evaluation-hardening", "security-governance", "production-rollout"]
summary: "A valid SQL query can return a wrong number when business definitions are missing. The episode identifies ambiguous definitions, join fan-out, and access control as silent failure modes. A semantic layer defines metrics once and enforces them outside the LLM."
key_takeaways: ["Schema structure does not encode business logic.", "Fan-out joins can inflate revenue without an error.", "Semantic layers move judgment into owned definitions.", "Choose the layer by existing stack, then check portability options."]
evidence_tier: "T3"
evidence_note: "Named host discusses benchmarks and vendor studies on a podcast."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected valid SQL and a returned number to mean a correct answer. In reality, schemas show structure only and omit business logic, so queries can run cleanly while inflating revenue or exposing restricted data."
---

## Context

A valid SQL query can return a wrong number when business definitions are missing. The episode identifies ambiguous definitions, join fan-out, and access control as silent failure modes. A semantic layer defines metrics once and enforces them outside the LLM.



- **Other tools mentioned:** MetricFlow, Kube, Boring Semantic Layer, Apache OSI

## What went wrong

- **Ambiguous business definitions for net revenue and Germany** — *Root cause:* Schema describes tables and columns but not whether refunds, taxes, or shipping count, or whether Germany means billing or shipping country
- **Join fan-out inflates order-level amounts** — *Root cause:* Joining orders with order lines repeats an order-level amount once per line
- **Agent queries data the user should not see** — *Root cause:* Permissions must be enforced independently of the LLM

## How to respond

- **Define metrics once in a semantic layer and reuse them everywhere** — Moves judgment from silent model guesses at query time into owned, reviewed definitions Trade-off: Requires human ownership and review of definitions
- **Expose semantic layer tools through MCP for listing and querying metrics** — Agent calls governed tools instead of writing unrestricted SQL for recurring questions Trade-off: Calculations and access policies still depend on the underlying service
- **Use SQL guardrails for exploratory questions outside the semantic model** — Guardrails enforce read-only operations, column restrictions, tenant filters, and query limits Trade-off: Adds validation before execution
- **Use a hybrid of governed metric queries and controlled text-to-SQL** — Recurring business questions use governed metrics while exploratory questions stay controlled Trade-off: Two paths require governance for both

## Measured outcomes and stack

- **Spider 2.0 task success at release**: 91.2% on Spider 1.0 → 21.3% *(unverified)*
- **N-SQL best accuracy on English inputs**: 15.9% *(unverified)*
- **dbt benchmark accuracy on covered questions**: 100% *(vendor-claimed)*
- **Stack:** models=n/a | orchestration/RAG=mcp | enterprise=snowflake, databricks, dbt

## Playbook steps

- List ambiguous definitions such as net revenue and country meaning before building the agent.
- Define each metric once in a semantic layer and reuse it across tools.
- Expose metric listing and query tools through MCP.
- Enforce access policies in the underlying service, not in the LLM.
- Add SQL guardrails for exploratory queries outside the semantic model.
- Test questions both inside and outside semantic layer coverage.
- **Trap / anti-pattern:** Treat a returned number as proof the answer is correct.
- **Trap / anti-pattern:** Let the LLM infer business logic from schema alone.
- **Trap / anti-pattern:** Call a handwritten markdown context document a semantic layer without checking execution.
- **Trap / anti-pattern:** Trust small single-dataset benchmark results as conclusive.
- **Ask on scoping call:** Does net revenue exclude refunds, taxes, and shipping?
- **Ask on scoping call:** Does a country filter mean billing country or shipping country?
- **Ask on scoping call:** Which questions recur and can use governed metrics?
- **Ask on scoping call:** Which data must stay hidden from each user or tenant?
- **Ask on scoping call:** Does the existing stack already run dbt, Snowflake, or Databricks?

## Key takeaways

- Schema structure does not encode business logic.

- Fan-out joins can inflate revenue without an error.

- Semantic layers move judgment into owned definitions.

- Choose the layer by existing stack, then check portability options.

## Evidence

**T3** — Named host discusses benchmarks and vendor studies on a podcast.

## Source

[Lina Feig](https://exa.ai/library/podcast/v4v3jgbf7wr/episode/rhsfqkwzx4v) · The AI Practitioner Podcast · 2026-11-27
