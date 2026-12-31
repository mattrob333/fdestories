---
id: "building-a-context-layer-for-ai-agents-snowflake"
title: "Snowflake gives internal agents and dashboards shared metric definitions"
author: "Aniruth Narayanan"
organization: "Snowflake"
date: "2026-08-17"
url: "https://www.snowflake.com/en/blog/snowflake-internal-context-layer-for-ai-agents/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["semantic-business-logic", "latency-cost"]
software_types: ["text-to-sql-analytics"]
platforms_used: ["snowflake", "snowflake-cortex", "dbt"]
engagement_phases: ["data-integration", "evaluation-hardening", "production-rollout"]
summary: "Snowflake built an internal semantic layer so agents and BI tools can use shared metric definitions, and materialized frequent aggregations to address slow queries."
key_takeaways: ["Give agents and dashboards the same metric definitions.", "Use dashboard questions and query logs when building semantic evals."]
evidence_tier: "T2"
evidence_note: "Snowflake reports its internal implementation and usage. The accuracy benchmark cited in the post is a separate AtScale evaluation."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Snowflake uses product telemetry and business data to answer internal questions. Its product data science team built an agent for company questions, while other teams use dashboards and agents in sales, HR and support. The semantic layer sits between those consumers and physical tables, where it defines metrics, relationships and dimensions.

## What went wrong

Definitions of an active customer could differ with the selected source and filter. Different interpretations included recent login activity, credits consumed by non-trial accounts, and distinct account counts. Even with common definitions, early views over multiple raw event tables ran expensive joins for every question. Dashboard-specific rollups reduced query work but multiplied pipelines and tables to maintain as coverage grew.

## How they fixed it

Snowflake built governed semantic views and used its dbt integration to version, review and test metrics. Popular dashboard tiles and logged questions helped identify evaluation cases. Semantic view materializations let the team declare combinations of metrics and dimensions that need fast queries, with aggregation maintained in the background. Cortex Agents use custom routing instructions to select relevant views.

## Key takeaways

- Give agents and dashboards the same metric definitions.
- Use dashboard questions and query logs when building semantic evals.

## Evidence

**T2**. Snowflake reports its internal implementation and usage. The accuracy benchmark cited in the post is a separate AtScale evaluation.

## Source

[Aniruth Narayanan](https://www.snowflake.com/en/blog/snowflake-internal-context-layer-for-ai-agents/) · Snowflake · 2026-08-17
