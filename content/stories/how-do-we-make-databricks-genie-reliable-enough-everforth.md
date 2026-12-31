---
id: "how-do-we-make-databricks-genie-reliable-enough-everforth"
title: "Everforth Apex adds a reliability layer around Databricks Genie"
author: "Everforth Apex Engineering"
organization: "Everforth Apex"
date: "unknown"
url: "https://www.apexsystems.com/insights/article/how-do-we-make-databricks-genie-reliable-enough"
source_type: "engineering-blog"
industries: ["energy-utilities"]
problem_types: ["semantic-business-logic", "evaluation-measurement"]
software_types: ["text-to-sql-analytics"]
platforms_used: ["databricks-genie", "databricks-apps", "databricks-unity-catalog"]
engagement_phases: ["production-rollout"]
summary: "Everforth Apex narrowed Genie spaces and separated SQL generation from execution after deployed apps returned inconsistent answers."
key_takeaways: ["Keep generated SQL inspectable and reproducible.", "Measure answer correctness separately from request success."]
evidence_tier: "T2"
evidence_note: "The engineering account describes repeated failures across the team's Genie deployments and the controls added around them."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Everforth Apex embedded Databricks Genie in production apps including a transmission grid console, an upstream well intelligence hub, and asset surveillance. The initial approach gave users a chat interface over a catalog. The team needed users to be able to inspect a result and understand what had happened if a question failed.

## What went wrong

Variations in how users asked the same question could yield different queries and answers. Some requests produced no SQL. Others returned plausible numbers from subtly incorrect joins. The user interface could sit waiting while a query ran, and service success in the audit logs did not establish answer correctness. These problems were harder to see in demonstrations than in operational use.

## How they fixed it

The team began running generated SQL separately in a governed warehouse and keeping it available for inspection. It bounded polling and handled unsuccessful states with a fallback. Each space was narrowed to a domain with selected tables, certified metrics, and explicit instructions. A Space Manager surfaced audit metrics, while a supervisor routed questions to scoped spaces. The team used inference logs for latency and sampled evaluation, and reviewed common questions with humans each week.

## Key takeaways

- Keep generated SQL inspectable and reproducible.
- Measure answer correctness separately from request success.

## Evidence

**T2**

The engineering account describes repeated failures across the team's Genie deployments and the controls added around them.

## Source

[Everforth Apex Engineering](https://www.apexsystems.com/insights/article/how-do-we-make-databricks-genie-reliable-enough) · Everforth Apex · unknown
