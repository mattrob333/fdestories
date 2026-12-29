---
id: "databricks-genie-accuracy-improved-with-metric-views"
title: "Databricks Genie Accuracy Improved With Metric Views and Testing"
author: "Krishna Bhupatiraju"
organization: "Databricks"
date: "unknown"
url: "https://www.databricks.com/dataaisummit/session/supercharging-genie-performance-metric-views"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["data-quality-silos", "hallucination-reliability", "semantic-business-logic", "evaluation-measurement", "production-monitoring-drift"]
software_types: ["text-to-sql-analytics", "llm-evaluation-harness", "prompt-regression-testing"]
platforms_used: ["databricks-genie", "databricks-unity-catalog", "databricks-lakehouse"]
engagement_phases: ["discovery-scoping", "data-integration", "evaluation-hardening", "production-rollout"]
summary: "Databricks improved internal Genie accuracy by fixing data and business definitions. Teams cleaned core tables, added descriptions, and used Unity Catalog metric views. A YAML-based metric store and nightly regression tests kept definitions consistent."
key_takeaways: ["Fix data and context before blaming the model.", "Metric views encode formulas, joins, and slicing dimensions.", "A metric store with CI checks prevents duplicate definitions.", "Nightly regression tests prevent silent accuracy drift."]
evidence_tier: "T3"
evidence_note: "Named Databricks speaker describes internal Genie deployment at a vendor session."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected prompt changes or a larger model to fix unreliable answers. In reality, unclear schemas and conflicting metric definitions caused errors, and data and governance work raised accuracy."
---

## Context

Databricks improved internal Genie accuracy by fixing data and business definitions. Teams cleaned core tables, added descriptions, and used Unity Catalog metric views. A YAML-based metric store and nightly regression tests kept definitions consistent.

## What went wrong

- **Basic queries returned hallucinated or ambiguous answers.** — *Root cause:* Genie pointed at sprawling, poorly documented tables with unclear column semantics.
- **Genie guessed at company rules such as fiscal quarter start.** — *Root cause:* Business logic was not codified in metric definitions.
- **Engineering and finance defined usage differently.** — *Root cause:* Multiple Genie Spaces referenced conflicting metric definitions.
- **Accuracy could erode as tables and semantics changed.** — *Root cause:* No production-grade regression testing monitored Genie answers.

## How they fixed it

- **Standardized trustworthy table names, added column descriptions, and validated semantics.** — Routing Genie against the curated layer raised accuracy into the mid 60s.
- **Defined metrics, formulas, source tables, joins, and dimensions in Unity Catalog metric views.** — Genie queried authoritative definitions instead of guessing from table names.
- **Built an internal metric store driven by YAML and enforced in CI to block duplicate definitions.** — The store forced one certified owner and formula per metric.
- **Built a nightly regression harness with expected questions, expected SQL, and expected results.** — Divergence alerted owners to update context or definitions before users noticed.

## Measured outcomes and stack

- **Internal benchmark accuracy**: roughly 50 percent → above 95 percent *(vendor-claimed)*
- **Accuracy after core data curation**: mid 60s *(vendor-claimed)*
- **Accuracy after metric views**: around 85 percent *(vendor-claimed)*
- **Daily queries on most popular Genie**: about 27,000 queries a day *(vendor-claimed)*
- **Users of most popular Genie**: roughly 2,100 users *(vendor-claimed)*
- **Stack:** models=n/a | orchestration/RAG=Unity Catalog metric views, Internal metric store | enterprise=n/a

## Playbook steps

- Clean and document three core tables.
- Align on single definitions for three core metrics.
- Write regression tests for questions users actually ask.
- Publish the Genie Space only after tests pass.
- Run the harness nightly and alert owners on divergence.
- **Trap / anti-pattern:** Pointing Genie at sprawling, poorly documented tables.
- **Trap / anti-pattern:** Relying on prompt tweaks to overcome missing context.
- **Trap / anti-pattern:** Allowing duplicate metric definitions across teams.
- **Trap / anti-pattern:** Shipping Genie without regression tests or ownership.
- **Ask on scoping call:** Which three core tables support the first use case?
- **Ask on scoping call:** Who owns the certified definition for each core metric?
- **Ask on scoping call:** What questions must the Genie Space answer correctly?
- **Ask on scoping call:** What expected SQL and results define a passing test?

## Key takeaways

- Fix data and context before blaming the model.

- Metric views encode formulas, joins, and slicing dimensions.

- A metric store with CI checks prevents duplicate definitions.

- Nightly regression tests prevent silent accuracy drift.

## Evidence

**T3** — Named Databricks speaker describes internal Genie deployment at a vendor session.

## Source

[Krishna Bhupatiraju](https://www.databricks.com/dataaisummit/session/supercharging-genie-performance-metric-views) · Databricks · unknown
