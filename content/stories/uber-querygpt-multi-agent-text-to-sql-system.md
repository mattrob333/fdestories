---
id: "uber-querygpt-multi-agent-text-to-sql-system"
title: "Uber QueryGPT Multi-Agent Text-to-SQL System"
author: "Rick Radewagen"
organization: "getdot.ai"
date: "2024-09-23"
url: "https://www.getdot.ai/blog/uber-querygpt-data-agent"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["hallucination-reliability", "latency-cost", "evaluation-measurement", "data-quality-silos"]
software_types: ["text-to-sql-analytics"]
platforms_used: ["openai-gpt-4"]
engagement_phases: ["prototype-poc", "data-integration", "evaluation-hardening", "production-rollout"]
summary: "Uber replaced a single RAG text-to-SQL call with four specialized agents. The agents classify intent, select tables, prune columns, and generate SQL. The system reported 1.2 million interactive queries per month and 300 daily active users after limited release."
key_takeaways: ["Narrow classification tasks outperformed open-ended generation.", "Domain workspaces improved relevance over universal search.", "Token management required architecture, not just a larger context window.", "Component-level evaluation made failures debuggable."]
evidence_tier: "T5"
evidence_note: "Secondary vendor blog summarizing Uber's system without named Uber authors."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected a monolithic RAG call with GPT-4 to scale. Accuracy fell as tables and samples grew, and large schemas exceeded token limits."
---

## Context

Uber replaced a single RAG text-to-SQL call with four specialized agents. The agents classify intent, select tables, prune columns, and generate SQL. The system reported 1.2 million interactive queries per month and 300 daily active users after limited release.

## What went wrong

- **Accuracy declined as more tables and SQL samples were onboarded.** — *Root cause:* Monolithic RAG fed all context into one LLM call.
- **Tables with 200+ columns consumed massive token counts and exceeded limits.** — *Root cause:* Full schemas sent to the model without pruning.
- **Model generated queries referencing non-existent tables and columns.** — *Root cause:* Domain ambiguity and hallucination in open-ended generation.

## How to respond

- **Split work into Intent, Table, Column Prune, and QueryGPT agents.** — Each agent handled one narrow task and passed refined signals forward. Trade-off: More components to build and debug individually.
- **Organized SQL samples and tables into business-domain workspaces.** — Reduced search space and improved relevance over universal retrieval. Trade-off: Requires upfront curation per domain.
- **Added Column Prune Agent to filter irrelevant columns before generation.** — Reduced tokens, cost, and noise in final queries. Trade-off: Adds an extra LLM call.
- **Let users review and modify table selections.** — Caught nuances the AI missed and built trust. Trade-off: Adds user effort at selection step.

## Measured outcomes and stack

- **Monthly hours saved**: 140,000 hours monthly *(vendor-claimed)*
- **Average query writing time**: seven minutes → three minutes *(vendor-claimed)*
- **Interactive queries per month**: 1.2 million *(vendor-claimed)*
- **Daily active users after limited release**: 300 *(vendor-claimed)*
- **Users reporting time reduction**: 78% *(vendor-claimed)*
- **Stack:** models=GPT-4, GPT-4 Turbo | orchestration/RAG=multi-agent decomposition, vector similarity search against SQL samples and schemas, domain workspaces, few-shot prompting | enterprise=Uber metadata store, hundreds of thousands of tables

## Playbook steps

- Define domain workspaces before building retrieval.
- Decompose generation into intent, table selection, column pruning, and SQL generation.
- Prune columns before the final generation call.
- Measure intent accuracy, table overlap, execution success, and result validation separately.
- Keep users able to review and override table selections.
- **Trap / anti-pattern:** Feeding all schemas and samples into one LLM call.
- **Trap / anti-pattern:** Treating column pruning as a later optimization.
- **Trap / anti-pattern:** Measuring only end-to-end accuracy.
- **Trap / anti-pattern:** Overreacting to 5% run-to-run variation from LLM non-determinism.
- **Ask on scoping call:** Which business domains need separate workspaces?
- **Ask on scoping call:** How many columns do the largest relevant tables have?
- **Ask on scoping call:** Can users review table selections before generation?
- **Ask on scoping call:** What component-level metrics define success?

## Key takeaways

- Narrow classification tasks outperformed open-ended generation.

- Domain workspaces improved relevance over universal search.

- Token management required architecture, not just a larger context window.

- Component-level evaluation made failures debuggable.

## Evidence

**T5** — Secondary vendor blog summarizing Uber's system without named Uber authors.

## Source

[Rick Radewagen](https://www.getdot.ai/blog/uber-querygpt-data-agent) · getdot.ai · 2024-09-23
