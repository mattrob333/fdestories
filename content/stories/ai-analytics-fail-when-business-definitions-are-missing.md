---
id: "ai-analytics-fail-when-business-definitions-are-missing"
title: "AI Analytics Fail When Business Definitions Are Missing"
author: "Dave Mariani"
organization: "exa.ai"
date: "2026-12-16"
url: "https://exa.ai/library/podcast/bhnpz2356sg/episode/4k23b2s45nq"
source_type: "interview-podcast"
industries: ["financial-services", "horizontal-enterprise"]
problem_types: ["semantic-business-logic", "hallucination-reliability", "security-compliance-rbac", "evaluation-measurement", "data-quality-silos"]
software_types: ["text-to-sql-analytics", "llm-evaluation-harness"]
platforms_used: ["snowflake", "databricks-lakehouse", "openai", "anthropic-claude", "bigquery"]
engagement_phases: ["discovery-scoping", "evaluation-hardening", "security-governance", "production-rollout"]
summary: "Dave Mariani argues AI analytics fail when models lack business definitions. A semantic layer defines terms such as revenue and retention before the model queries data. Natural language access also widens governance risk beyond locked dashboards."
key_takeaways: ["Model reasoning does not replace business context.", "A semantic layer gives the LLM definitions and clarification options.", "Governance must follow the query from user to database.", "Ambiguous-question testing reveals accuracy gaps early."]
evidence_tier: "T3"
evidence_note: "Named podcast guest, AtScale CTO and co-founder, speaking first-hand about enterprise customers."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected smarter models to answer business questions correctly. In practice, models guessed at definitions and returned wrong numbers."
---

## Context

Dave Mariani argues AI analytics fail when models lack business definitions. A semantic layer defines terms such as revenue and retention before the model queries data. Natural language access also widens governance risk beyond locked dashboards.



- **Other tools mentioned:** AtScale, Tableau, Power BI, Excel

## What went wrong

- **LLMs guessed at business definitions and returned wrong numbers.** — *Root cause:* Models had no access to private definitions for terms such as revenue, churn, and retention.
- **Natural language query widened access beyond dashboard controls.** — *Root cause:* Anyone could ask open-ended questions, and dashboards had no meaning to an LLM reading raw data.
- **Ambiguous questions produced wrong answers without clarification.** — *Root cause:* Terms such as last year and retention carried company-specific meanings the model did not know.

## How to respond

- **Put business semantics in a separate semantic layer independent of BI tools and databases.** — The layer computed SQL and surfaced definitions so the LLM could ask for clarification. Trade-off: Requires upfront investment to define and maintain business terms.
- **Carry access controls through the semantic layer to the database.** — Database-level controls provided a backup check when the semantic layer passed a query down. Trade-off: Requires RBAC infrastructure at rest and in the query path.
- **Test with intentionally ambiguous questions and a user simulator agent.** — The test exposed whether the system clarified before answering. Trade-off: Evaluation requires multi-turn conversation design.

## Measured outcomes and stack

- **Ambiguous-question benchmark best score**: 57% *(vendor-claimed)*
- **Ambiguous-question benchmark median score**: about 16% *(vendor-claimed)*
- **CIOs reporting significant AI value**: 13% *(unverified)*
- **Stack:** models=n/a | orchestration/RAG=semantic layer engine | enterprise=Snowflake, Databricks, Tableau, Power BI, Excel

## Playbook steps

- Define business terms such as revenue, churn, and active customer before building AI queries.
- Place definitions in a semantic layer separate from BI tools and databases.
- Let the semantic layer generate SQL and present options to the LLM.
- Require the LLM to ask clarification when a term is ambiguous.
- Enforce RBAC in the semantic layer and again in the database.
- Test with ambiguous questions and a simulator that forces clarification.
- **Trap / anti-pattern:** Letting an LLM read raw data and guess at definitions.
- **Trap / anti-pattern:** Assuming dashboard permissions protect natural language access.
- **Trap / anti-pattern:** Using proxies that hide user identity from access controls.
- **Trap / anti-pattern:** Treating terms such as last year as universal across companies.
- **Ask on scoping call:** Who owns the definition of revenue, retention, and churn?
- **Ask on scoping call:** Does the company use a fiscal or calendar year?
- **Ask on scoping call:** Which users may see financial data through natural language?
- **Ask on scoping call:** Where do RBAC rules exist today, and do they reach the database?

## Key takeaways

- Model reasoning does not replace business context.

- A semantic layer gives the LLM definitions and clarification options.

- Governance must follow the query from user to database.

- Ambiguous-question testing reveals accuracy gaps early.

## Evidence

**T3** — Named podcast guest, AtScale CTO and co-founder, speaking first-hand about enterprise customers.

## Source

[Dave Mariani](https://exa.ai/library/podcast/bhnpz2356sg/episode/4k23b2s45nq) · exa.ai · 2026-12-16
