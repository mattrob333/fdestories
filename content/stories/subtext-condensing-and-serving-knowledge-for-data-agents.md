---
id: "subtext-condensing-and-serving-knowledge-for-data-agents"
title: "Tencent mined SQL for the business rules missing from warehouse schemas"
author: "Yuxiang Wang"
organization: "Tencent"
date: "2026-12-14"
url: "https://arxiv.org/abs/2612.21432v1"
source_type: "research-paper"
industries: ["horizontal-enterprise"]
problem_types: ["semantic-business-logic", "data-quality-silos"]
software_types: ["text-to-sql-analytics"]
platforms_used: []
engagement_phases: ["data-integration", "evaluation-hardening"]
summary: "Tencent built Subtext to recover metric conventions from SQL and help agents select tables, columns and calculations for underspecified questions."
key_takeaways: ["Use existing queries to recover calculation rules absent from schemas.", "Check possible column values before choosing a filter."]
evidence_tier: "T2"
evidence_note: "Tencent reports 18 months of operation and 8.7 million enriched tables. The reported relative execution gains of 60.58% and 52.08% come from WeSQL and Spider 2.0 Lite respectively."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

A user can ask for a business metric without naming a warehouse table or specifying how to compute it. Tencent's data agents must retrieve and analyze the right records before they can generate an answer. The warehouse contains evidence of how people perform those calculations in practice.

## What went wrong

Table and column definitions rarely spell out all the conventions behind a metric. Even after selecting a column, an agent needs to understand its values to choose an operation and construct a predicate that will execute.

The missing link was the business meaning of warehouse fields and the calculation conventions implicit in existing queries.

## How they fixed it

Subtext derives table and column descriptions from ad hoc SQL. It profiles column values and combines syntax tree analysis with model reasoning to recover lineage from production queries. Recurring evidence falls into classes that trigger selective updates when they change.

Tencent organized the results into four layers that supply metadata, profiles and lineage at the relevant stages of query construction.

## Key takeaways

- Use existing queries to recover calculation rules absent from schemas.
- Check possible column values before choosing a filter.

## Evidence

**T2** Tencent reports 18 months of operation and 8.7 million enriched tables. The reported relative execution gains of 60.58% and 52.08% come from WeSQL and Spider 2.0 Lite respectively.

## Source

[Yuxiang Wang](https://arxiv.org/abs/2612.21432v1) · Tencent · 2026-12-14
