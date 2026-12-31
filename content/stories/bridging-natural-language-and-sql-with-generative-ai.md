---
id: "bridging-natural-language-and-sql-with-generative-ai"
title: "How Salesforce checks Horizon Agent for SQL regressions"
author: "Nick Gibson"
organization: "Salesforce"
date: "2025-04-21"
url: "https://engineering.salesforce.com/bridging-natural-language-and-sql-with-generative-ai/"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["hallucination-reliability", "evaluation-measurement"]
software_types: ["text-to-sql-analytics"]
platforms_used: ["slack", "salesforce"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "Salesforce ranks competing SQL queries and benchmarks knowledge changes against expected queries before deployment."
key_takeaways: ["Replay unrelated questions when changing an explanation in the knowledge base.", "Inspect filters and selected columns even when candidates look similar."]
evidence_tier: "T3"
evidence_note: "Nick Gibson reports that the share of responses rated 4 or 5 out of 5 rose from 50% at launch to 80%. That measure reflects ratings rather than exact SQL agreement."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Horizon Agent translates Slack questions into SQL over Salesforce’s internal infrastructure data. Capacity planners, finance teams and service owners needed answers about cost, usage and readiness across dozens of connected tables. Questions beyond the existing dashboards could otherwise require an engineer to write a query or create another view.

## What went wrong

Repeated requests produced different SQL even when the agent could access the correct data. This made it difficult for users to rely on the answers. Changes to the knowledge base introduced a separate problem. A small edit that improved one answer sometimes changed responses to questions that appeared unrelated.

## How they fixed it

Salesforce generated ten candidate queries per prompt and compared them using cosine similarity and Levenshtein distance. A scoring pipeline filtered outliers before selecting a response. For knowledge changes, engineers built a separate preproduction benchmark pairing natural-language questions with expected SQL. A second model checked table coverage, filters and column selection. Updates had to clear the benchmark threshold before release.

## Key takeaways

- Replay unrelated questions when changing an explanation in the knowledge base.
- Inspect filters and selected columns even when candidates look similar.

## Evidence

**T3** Nick Gibson reports that the share of responses rated 4 or 5 out of 5 rose from 50% at launch to 80%. That measure reflects ratings rather than exact SQL agreement.

## Source

[Nick Gibson](https://engineering.salesforce.com/bridging-natural-language-and-sql-with-generative-ai/) · Salesforce · 2025-04-21
