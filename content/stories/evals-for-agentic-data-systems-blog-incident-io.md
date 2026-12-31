---
id: "evals-for-agentic-data-systems-blog-incident-io"
title: "When 202 wrong answers looked like healthy queries"
author: "Navo Das"
organization: "incident.io Data Team"
date: "2026-12-15"
url: "https://incident.io/blog/evals-for-agentic-data-systems"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["semantic-business-logic", "evaluation-measurement"]
software_types: ["text-to-sql-analytics", "llm-evaluation-harness"]
platforms_used: ["anthropic-claude", "bigquery", "mcp", "dbt"]
engagement_phases: ["evaluation-hardening", "production-rollout"]
summary: "At incident.io, 202 of 214 failed evaluation trials returned rows without a query error."
key_takeaways: ["Record which qualification rule the reference answer applies.", "Measure query execution and answer correctness separately."]
evidence_tier: "T2"
evidence_note: "Navo Das reports about 100 cases, roughly 80% involving multiple tables. The 94% figure describes failed trials that returned rows, not the failure rate across all questions."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Employees asked Claude business questions through a shared analytics workflow. More than 70% of the company used the service weekly. A single MCP tool restricted execution to a SELECT statement on approved datasets and logged which tables BigQuery actually accessed. The team could see whether queries ran and whether the agent declared the guidance it consulted.

## What went wrong

Execution logs could miss a wrong business definition. For New Business win rate, the denominator could include deals that entered the designated qualifying stage, deals marked by an earlier flag or every closed deal. All versions produced a number. The largest result was 2.5 times the smallest. Only 12 of 214 failed trials produced an error or never ran a query.

## How they fixed it

The data team stored questions with reference SQL and explanatory notes in the dbt repository. Early cases favored familiar questions, so the team sampled successful production queries, recurring requests and groups of errors. Contributors added cases alongside new guidance and compared the proposed change against the main branch on the relevant question.

## Key takeaways

- Record which qualification rule the reference answer applies.
- Measure query execution and answer correctness separately.

## Evidence

**T2** Navo Das reports about 100 cases, roughly 80% involving multiple tables. The 94% figure describes failed trials that returned rows, not the failure rate across all questions.

## Source

[Navo Das](https://incident.io/blog/evals-for-agentic-data-systems) · incident.io Data Team · 2026-12-15
