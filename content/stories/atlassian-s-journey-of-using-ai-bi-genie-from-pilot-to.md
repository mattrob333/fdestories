---
id: "atlassian-s-journey-of-using-ai-bi-genie-from-pilot-to"
title: "How Atlassian narrowed the tables behind Genie answers"
author: "Manav Trivedi and Prakash Reddy"
organization: "Atlassian"
date: "unknown"
url: "https://www.databricks.com/dataaisummit/session/atlassians-journey-using-aibi-genie-pilot-production-and-whats-next"
source_type: "case-study"
industries: ["horizontal-enterprise"]
problem_types: ["semantic-business-logic", "data-quality-silos"]
software_types: ["text-to-sql-analytics"]
platforms_used: ["databricks-genie", "databricks-unity-catalog", "dbt", "confluence"]
engagement_phases: ["data-integration", "evaluation-hardening", "production-rollout"]
summary: "Atlassian improved reported query accuracy by expanding table descriptions, clarifying metric definitions, and adding example queries, while noting narrow spaces outperformed broader ones."
key_takeaways: ["Benchmark simple questions separately from queries that require several joins.", "Give domain teams responsibility for their spaces while sharing standards and benchmarks."]
evidence_tier: "T3"
evidence_note: "The Databricks session summary describes the rollout and approximate accuracy ranges. The speakers’ higher target for everyday questions is distinct from those measured ranges."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Atlassian built Genie spaces for employees asking business questions in plain English. Growth and acquisitions had left teams with overlapping tables and conflicting definitions. Employees needed a way to ask follow-up questions beyond what a dashboard displayed. The data team standardized ingestion, built modular dbt pipelines and used Unity Catalog to govern access.

## What went wrong

Even on governed gold tables, Genie initially answered roughly 60 to 70 percent of questions accurately. Broad spaces gave the model competing interpretations and consumed limited context. Complex joins and advanced analysis remained difficult. As teams created more specialized spaces, employees also had to figure out which one could answer their question.

## How they fixed it

The team expanded descriptions of tables and columns, clarified metric definitions and supplied example questions and answers. Reported accuracy reached roughly 80 to 90 percent depending on complexity. Spaces focused on a single use case with fewer than ten tables performed better than broader ones. A query runner used employee and document context to select a space and return answers inside tools such as Confluence.

## Key takeaways

- Benchmark simple questions separately from queries that require several joins.
- Give domain teams responsibility for their spaces while sharing standards and benchmarks.

## Evidence

**T3** The Databricks session summary describes the rollout and approximate accuracy ranges. The speakers’ higher target for everyday questions is distinct from those measured ranges.

## Source

[Manav Trivedi and Prakash Reddy](https://www.databricks.com/dataaisummit/session/atlassians-journey-using-aibi-genie-pilot-production-and-whats-next) · Atlassian · unknown
