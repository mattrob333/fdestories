---
id: "natural-language-to-sql-needs-a-semantic-layer-not-just"
title: "Natural language to SQL needs a semantic layer, not just a model"
author: "Matthew Hooson"
organization: "measurelab.co.uk"
date: "2025-11-28"
url: "https://www.measurelab.co.uk/insights/blog/the-promise-and-reality-of-natural-language-to-sql/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["semantic-business-logic", "hallucination-reliability", "evaluation-measurement", "latency-cost"]
software_types: ["text-to-sql-analytics"]
platforms_used: ["google-gemini", "bigquery", "mcp", "dbt", "slack"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "data-integration"]
summary: "Natural language to SQL can generate plausible SQL quickly. It often uses the wrong field or value case. The author found a semantic layer with business definitions is required for reliable results."
key_takeaways: ["NL-SQL fails on context, not just model capability.", "A semantic layer is required for reliable business answers.", "Generated SQL needs human review by people who understand SQL.", "Verified queries lock in correct logic for repeat questions."]
evidence_tier: "T2"
evidence_note: "Named author reports first-hand webinar testing of BigQuery NL-SQL tools."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected natural language queries to return correct business answers from schema alone. The tools returned plausible SQL with wrong attribution fields and case-sensitive filters."
---

## Context

Natural language to SQL can generate plausible SQL quickly. It often uses the wrong field or value case. The author found a semantic layer with business definitions is required for reliable results.



- **Other tools mentioned:** Looker Studio Pro, Google Analytics 4, Dataplex Universal Catalog, Agent Development Kit (ADK), LookML, dbt Semantic Layer

## What went wrong

- **Query for sessions from Google used traffic_source.source instead of session-scoped source.** — *Root cause:* Model lacked business context on session versus first-user attribution.
- **Query filtered for capital G Google while data uses lowercase.** — *Root cause:* Model did not know organisation value conventions.
- **Bot traffic query produced nonsensical SQL.** — *Root cause:* Business term bot traffic was not defined in a semantic layer.
- **Looker Studio Pro agent gave different answers day to day and then refused access.** — *Root cause:* Inconsistent agent behaviour with unchanged access settings; cause not stated.

## How to respond

- **Define business terms and field mappings in a semantic layer or glossary.** — Gives the model structured business context instead of schema names alone. Trade-off: Requires upfront work to document metrics, naming, and relationships.
- **Use verified queries as templates for common question types.** — Agent references pre-validated SQL instead of guessing attribution logic. Trade-off: Human validation is still required.
- **Use BigQuery Gemini integration as an accelerator for SQL-literate analysts.** — Human SQL knowledge catches plausible but wrong queries. Trade-off: Analysts must still critique and refine output.

## Measured outcomes and stack

- **Stack:** models=Gemini | orchestration/RAG=BigQuery Data Agents, BigQuery remote MCP server, Agent Development Kit | enterprise=BigQuery, Google Analytics 4, Looker Studio Pro, Dataplex Universal Catalog

## Playbook steps

- Test NL-SQL on known GA4 questions with known correct answers.
- Check field choice for attribution scope before trusting results.
- Check value case and exact values against source data.
- Build a glossary that maps business terms to fields and logic.
- Store verified queries for common questions.
- Keep SQL-literate reviewers in the loop for generated queries.
- **Trap / anti-pattern:** Expose raw schema to AI without business definitions.
- **Trap / anti-pattern:** Treat plausible SQL as correct SQL.
- **Trap / anti-pattern:** Put inconsistent conversational analytics in front of stakeholders.
- **Trap / anti-pattern:** Ignore BigQuery cost visibility for conversational agents.
- **Ask on scoping call:** Which business terms need formal definitions before launch?
- **Ask on scoping call:** Who validates generated SQL for common questions?
- **Ask on scoping call:** How will session-level attribution be defined in the glossary?
- **Ask on scoping call:** How will query costs be monitored for conversational agents?

## Key takeaways

- NL-SQL fails on context, not just model capability.

- A semantic layer is required for reliable business answers.

- Generated SQL needs human review by people who understand SQL.

- Verified queries lock in correct logic for repeat questions.

## Evidence

**T2** — Named author reports first-hand webinar testing of BigQuery NL-SQL tools.

## Source

[Matthew Hooson](https://www.measurelab.co.uk/insights/blog/the-promise-and-reality-of-natural-language-to-sql/) · measurelab.co.uk · 2025-11-28
