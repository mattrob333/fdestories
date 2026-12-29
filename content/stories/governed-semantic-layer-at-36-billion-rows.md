---
id: "governed-semantic-layer-at-36-billion-rows"
title: "Governed Semantic Layer at 36 Billion Rows"
author: "Atul Upadhyay"
organization: "medium.com"
date: "2026-09-29"
url: "https://medium.com/@atulatul_69582/from-data-chaos-to-ai-ready-analytics-building-a-semantic-layer-at-multi-billion-row-scale-e678f0fc8601"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["data-quality-silos", "semantic-business-logic", "evaluation-measurement", "latency-cost"]
software_types: ["text-to-sql-analytics", "llm-evaluation-harness", "decision-intelligence-platform"]
platforms_used: ["databricks-lakehouse", "databricks-genie", "microsoft-fabric", "microsoft-365-copilot", "databricks-unity-catalog", "snowflake"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "The team replaced conflicting KPI definitions with one governed semantic layer. Databricks handled data engineering. Microsoft Fabric and Power BI exposed governed metrics. The team tested five architectures on datasets from 6 billion to 36 billion rows."
key_takeaways: ["One centralized semantic layer should serve every consumption channel.", "Design the grain on purpose before query tuning.", "Use two owners per metric to preserve accountability.", "Test AI-readiness with ground-truth prompts, not claims."]
evidence_tier: "T2"
evidence_note: "Named author describes first-hand proof of concept and implementation."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected a modern data platform would provide a consistent source of truth. Instead, business logic had been recreated across tools and teams, causing conflicting definitions."
---

## Context

The team replaced conflicting KPI definitions with one governed semantic layer. Databricks handled data engineering. Microsoft Fabric and Power BI exposed governed metrics. The team tested five architectures on datasets from 6 billion to 36 billion rows.


- **Other tools mentioned:** Power BI, Apache NiFi, Cloudera, Amazon S3, Databricks Auto Loader, Delta Live Tables, MLflow, OneLake, Fabric Data Agent

## What went wrong

- **Same metric existed in cubes, Power BI datasets, Excel macros, and SQL views.** — *Root cause:* Business logic was recreated repeatedly across tools and teams.
- **Microsoft Fabric Direct Lake was guardrail-bound by model complexity and capacity sizing.** — *Root cause:* Direct Lake performance limits required a planned fallback.
- **Hallucination still appeared on edge cases in all three AI assistants tested.** — *Root cause:* A semantic layer reduces risk but does not erase it.

## How to respond

- **Built a medallion architecture in Databricks with Bronze, Silver, and Gold Delta tables.** — Gold tables provided curated business-level aggregates ready for consumption.
- **Mirrored Gold tables into OneLake with no data duplication and exposed them through Power BI Semantic Models on Direct Lake.** — All consumption channels referenced the same metric definitions. Trade-off: DirectQuery was designed as a planned fallback.
- **Required a business owner and a data steward for every certified KPI.** — Separation of responsibilities reduced metric drift risk.

## Measured outcomes and stack

- **Key analytical query target on 36 billion rows**: ~50 seconds *(first-hand)*
- **Fabric Data Agent average response time**: ~39s *(first-hand)*
- **Databricks Genie average response time**: ~44s *(first-hand)*
- **Copilot response time**: ~68s on Databricks data / ~45s on Fabric data *(first-hand)*
- **KPIs per semantic model**: 100 to 200 *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=Databricks Jobs, Delta Live Tables, Power BI Semantic Models, Direct Lake, DirectQuery | enterprise=Cloudera, Amazon S3, OneLake

## Playbook steps

- Evaluate five architectural patterns in a proof of concept.
- Test datasets from 6 billion to 36 billion rows.
- Assess performance, governance, and operational complexity.
- Design DirectQuery as a planned fallback for Direct Lake.
- Build Bronze, Silver, and Gold Delta tables.
- Mirror Gold tables into OneLake without duplication.
- **Trap / anti-pattern:** Selecting technology based on familiarity.
- **Trap / anti-pattern:** Maintaining separate metric versions per dashboard, assistant, application, or API.
- **Trap / anti-pattern:** Claiming AI-readiness without testing real assistants and real prompts.
- **Trap / anti-pattern:** Assigning one owner per metric.
- **Ask on scoping call:** What is the correct version of this KPI today?
- **Ask on scoping call:** Where does each metric definition currently live?
- **Ask on scoping call:** What query time target applies at production row scale?
- **Ask on scoping call:** Who owns metric definition and who owns metric quality?

## Key takeaways

- One centralized semantic layer should serve every consumption channel.

- Design the grain on purpose before query tuning.

- Use two owners per metric to preserve accountability.

- Test AI-readiness with ground-truth prompts, not claims.

## Evidence

**T2** — Named author describes first-hand proof of concept and implementation.

## Source

[Atul Upadhyay](https://medium.com/@atulatul_69582/from-data-chaos-to-ai-ready-analytics-building-a-semantic-layer-at-multi-billion-row-scale-e678f0fc8601) · medium.com · 2026-09-29
