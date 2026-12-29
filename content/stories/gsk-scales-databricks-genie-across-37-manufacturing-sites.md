---
id: "gsk-scales-databricks-genie-across-37-manufacturing-sites"
title: "GSK Scales Databricks Genie Across 37 Manufacturing Sites"
author: "Virjini"
organization: "GSK"
date: "2026-08-27"
url: "https://answers.databricks.com/scaling-genie-production-gsk-s-enterprise-ai-bi-factory-bhA6leq4BdY"
source_type: "interview-podcast"
industries: ["manufacturing", "logistics-supply-chain", "life-sciences"]
problem_types: ["latency-cost", "semantic-business-logic", "evaluation-measurement", "user-adoption-change-mgmt", "production-monitoring-drift"]
software_types: ["text-to-sql-analytics", "llm-evaluation-harness"]
platforms_used: ["databricks-genie", "databricks-unity-catalog", "databricks-lakehouse", "openai"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "GSK Global Supply Chain moved Databricks Genie from proof-of-concept to production for 37 manufacturing sites. The team used a managed semantic layer, tiered query routing, semantic caching, request tracing, and CI/CD for Genie spaces. Benchmarking against gold-standard SQL and co-creation with business teams supported adoption."
key_takeaways: ["Model business logic in data, not only in prompts.", "Use SQL examples to teach logic to the model.", "Cache and route before invoking Genie.", "Benchmark every space change.", "Trace hops to find latency sources."]
evidence_tier: "T3"
evidence_note: "Named GSK customer speaker presenting first-hand production work at a Databricks event."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected a conversational demo to scale to thousands of decision-makers. Production instead required semantic contextualization, latency controls, observability, and governed space lifecycle management."
---

## Context

GSK Global Supply Chain moved Databricks Genie from proof-of-concept to production for 37 manufacturing sites. The team used a managed semantic layer, tiered query routing, semantic caching, request tracing, and CI/CD for Genie spaces. Benchmarking against gold-standard SQL and co-creation with business teams supported adoption.

## What went wrong

- **Data contextualization across 37,000 plus tables and diverse supply chain personas.** — *Root cause:* Business logic and jargon were not modeled in the data layer.
- **Unacceptable Genie latency at scale.** — *Root cause:* Simple and repeated queries reached Genie instead of faster paths.
- **Answer quality drift from long plain-text instructions in Genie spaces.** — *Root cause:* Models rederived business logic and context degraded with instruction sequences.
- **Stakeholder skepticism and adoption barriers.** — *Root cause:* Pilot results did not prove reliability for regulated production use.

## How they fixed it

- **Modeled business logic in the data layer with materialized views, joins, and gold tables.** — The model no longer rederived process logic on each query. Trade-off: Requires upfront data modeling work.
- **Routed simple queries to SQL tools and a semantic cache before escalating to Genie.** — Genie handled only complex multi-hop questions. Trade-off: Adds routing and cache maintenance complexity.
- **Taught business logic through parameterized SQL examples instead of long English instructions.** — SQL examples were clearer for models than prose explanations. Trade-off: Requires SQL expertise to author examples.
- **Benchmarked every Genie space change against a gold-standard SQL set.** — Changes were validated on quality, not only creator testing. Trade-off: Requires maintaining a benchmark set.
- **Instrumented Genie hops and built a dashboard-based observability system.** — The team could identify latency sources in the pipeline. Trade-off: Requires tracing and monitoring setup.
- **Built automated CI/CD for the full Genie space lifecycle.** — Spaces could update reliably without manual deployment. Trade-off: Requires pipeline governance.

## Measured outcomes and stack

- **Genie response latency**: 34 seconds → 22 seconds *(first-hand)*
- **Genie throughput load**: cut by 64% *(first-hand)*
- **Manufacturing sites served**: 37 *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=Databricks Genie managed semantic layer, tiered query execution: SQL tools, semantic cache, Genie, full request tracing and dashboard observability | enterprise=Unity Catalog tables, materialized views, joins, and gold tables

## Playbook steps

- Define business terms, data models, and logic with business teams.
- Build a semantic model on documented Unity Catalog tables.
- Contextualize the Genie space with instructions, SQL examples, guiding questions, and joins.
- Benchmark the space against a gold-standard SQL set.
- Route simple queries to SQL tools and semantic cache first.
- Escalate complex multi-hop questions to Genie.
- **Trap / anti-pattern:** Putting business logic only in process or long Genie instructions.
- **Trap / anti-pattern:** Sending simple or repeated queries directly to Genie.
- **Trap / anti-pattern:** Validating Genie changes only with creator testing.
- **Trap / anti-pattern:** Treating a one-off conversational demo as a production platform.
- **Ask on scoping call:** Which personas ask which supply chain questions?
- **Ask on scoping call:** Which business logic can move into materialized views and gold tables?
- **Ask on scoping call:** What gold-standard SQL set defines correct answers?
- **Ask on scoping call:** What latency target applies to simple versus multi-hop queries?
- **Ask on scoping call:** Who owns Genie space changes and deployment?

## Key takeaways

- Model business logic in data, not only in prompts.

- Use SQL examples to teach logic to the model.

- Cache and route before invoking Genie.

- Benchmark every space change.

- Trace hops to find latency sources.

## Evidence

**T3** — Named GSK customer speaker presenting first-hand production work at a Databricks event.

## Source

[Virjini](https://answers.databricks.com/scaling-genie-production-gsk-s-enterprise-ai-bi-factory-bhA6leq4BdY) · GSK · 2026-08-27
