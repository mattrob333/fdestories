---
id: "text-to-sql-on-an-enterprise-warehouse-accuracy"
title: "Text-to-SQL on an enterprise warehouse: accuracy and controls"
author: "Lucian Capdefier"
organization: "duces.co"
date: "2026-11-28"
url: "https://duces.co/blog/text-to-sql-enterprise-warehouse"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["hallucination-reliability", "evaluation-measurement", "security-compliance-rbac", "semantic-business-logic", "data-quality-silos"]
software_types: ["text-to-sql-analytics", "llm-evaluation-harness"]
platforms_used: ["snowflake", "snowflake-cortex", "databricks-lakehouse", "databricks-genie", "databricks-unity-catalog", "dbt", "mcp", "microsoft-fabric", "github", "bigquery"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "security-governance"]
summary: "Raw schema-to-SQL fails on enterprise warehouses because names, joins, definitions, and calendars lack meaning. Accuracy improves with a curated semantic model, verified example queries, and a private evaluation set scored on result sets. Production use requires run-as-user access, read-only paths, timeouts, cost caps, and full audit logs."
key_takeaways: ["Schema structure does not convey business meaning.", "Semantic models and verified queries move accuracy more than model choice alone.", "Private result-set evaluation is required before and during rollout.", "Run-as-user controls and audit logs are production prerequisites."]
evidence_tier: "T4"
evidence_note: "Named author at vendor blog; claims cite vendor docs and public benchmarks."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expect public benchmark scores and raw schema access to transfer to production. In practice, enterprise questions fail on ambiguous names, wrong joins, and undefined business terms, so scores do not transfer."
---

## Context

Raw schema-to-SQL fails on enterprise warehouses because names, joins, definitions, and calendars lack meaning. Accuracy improves with a curated semantic model, verified example queries, and a private evaluation set scored on result sets. Production use requires run-as-user access, read-only paths, timeouts, cost caps, and full audit logs.


- **Other tools mentioned:** Lightdash, Looker, Microsoft Fabric data agents

## What went wrong

- **Ambiguous column and entity names produce plausible but wrong answers.** — *Root cause:* Schema shows structure, not meaning; multiple columns can represent revenue or customer.
- **Wrong joins and grain silently multiply values.** — *Root cause:* Joining orders to shipments and summing order value, or missing date-effective joins for slowly changing dimensions.
- **Business definitions and fiscal calendars are not in the schema.** — *Root cause:* Definitions live in spreadsheets or staff knowledge; finance and marketing use different quarters.
- **Shared service account hides identity and widens access.** — *Root cause:* Query does not carry the asking user's identity, so row filters and masks do not apply per user.

## How to respond

- **Put a curated semantic model or metric layer under the AI interface for one domain.** — It declares definitions, synonyms, and safe joins instead of letting the model guess. Trade-off: Questions outside curated scope fail or are refused.
- **Use verified example queries for frequent questions.** — The system reuses a verified query when a question resembles one. Trade-off: Examples require authoring and maintenance.
- **Build a private evaluation set of real questions and rerun it on every change.** — It measures result-set accuracy on the actual warehouse, not public benchmarks. Trade-off: Requires labeling expected result sets by category.
- **Run queries as the asking user on a read-only path with timeouts and cost caps.** — Platform RBAC, row filters, and column masks then apply per user. Trade-off: Setup is more complex than a shared service account.
- **Log user, question, interpreted question, generated SQL, model version, objects touched, row count, outcome, and feedback.** — Flags and logs let teams audit answers and improve definitions. Trade-off: Logging adds storage and review work.

## Measured outcomes and stack

- **BIRD test execution accuracy, top leaderboard**: 83.40% *(independent)*
- **BIRD human performance, test set**: 92.96% *(independent)*
- **Spider 2.0 tasks solved by o1-preview-based agent**: 21.3% *(independent)*
- **Spider 1.0 comparison score**: 91.2% *(independent)*
- **Stack:** models=n/a | orchestration/RAG=semantic model / metric layer, verified query repository, MCP tools | enterprise=Snowflake, Databricks, dbt Semantic Layer

## Playbook steps

- Scope one domain and curate its semantic model, synonyms, and declared joins.
- Collect verified example queries for the most frequent questions.
- Build a private evaluation set of real questions scored on result sets.
- Store the evaluation set in git and rerun it on every change.
- Enforce run-as-user, read-only access, timeouts, and cost caps.
- Log question, query, user, objects touched, and feedback for every answer.
- **Trap / anti-pattern:** Judge accuracy by a demo instead of a scored evaluation set.
- **Trap / anti-pattern:** Use a shared service account with broad grants.
- **Trap / anti-pattern:** Let the assistant answer KPIs the semantic layer does not define.
- **Trap / anti-pattern:** Trust public benchmark scores as production accuracy.
- **Trap / anti-pattern:** Allow free SQL where semantic-layer composition can prevent it.
- **Ask on scoping call:** Which one domain and metric set will the pilot cover?
- **Ask on scoping call:** Who owns each business definition and fiscal calendar?
- **Ask on scoping call:** What real questions should the private evaluation set contain?
- **Ask on scoping call:** How will queries run as the asking user under existing RBAC?
- **Ask on scoping call:** What timeout, cost cap, and read-only limits apply?

## Key takeaways

- Schema structure does not convey business meaning.

- Semantic models and verified queries move accuracy more than model choice alone.

- Private result-set evaluation is required before and during rollout.

- Run-as-user controls and audit logs are production prerequisites.

## Evidence

**T4** — Named author at vendor blog; claims cite vendor docs and public benchmarks.

## Source

[Lucian Capdefier](https://duces.co/blog/text-to-sql-enterprise-warehouse) · duces.co · 2026-11-28
