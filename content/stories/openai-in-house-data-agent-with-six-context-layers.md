---
id: "openai-in-house-data-agent-with-six-context-layers"
title: "OpenAI in-house data agent with six context layers"
author: "Bonnie Xu, Aravind Suresh, and Emma Tang"
organization: "OpenAI"
date: "2026-01-29"
url: "https://www.engineering.fyi/article/inside-openai-s-in-house-data-agent"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["data-quality-silos", "evaluation-measurement", "semantic-business-logic", "latency-cost"]
software_types: ["text-to-sql-analytics", "agentic-workflow", "llm-evaluation-harness"]
platforms_used: ["openai", "openai-codex", "slack", "mcp", "notion-ai", "airflow"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "OpenAI built an internal data agent powered by GPT-5.2. It serves employees across Engineering, Data Science, Go-To-Market, Finance, and Research. The agent uses six context layers to answer questions over a large internal data platform."
key_takeaways: ["Table meaning requires pipeline code, not schema alone.", "Memory preserves non-obvious constraints over time.", "Consolidate tools to reduce agent confusion.", "Prefer high-level guidance over rigid scripts.", "Grade SQL and results, not exact text."]
evidence_tier: "T2"
evidence_note: "Named OpenAI authors describe first-hand internal system."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected schema metadata and query history to define tables. Similar-looking tables differed in critical ways, so pipeline code analysis proved necessary."
---

## Context

OpenAI built an internal data agent powered by GPT-5.2. It serves employees across Engineering, Data Science, Go-To-Market, Finance, and Research. The agent uses six context layers to answer questions over a large internal data platform.



- **Other tools mentioned:** GPT-5.2, Evals API

## What went wrong

- **Finding the right table among similar-looking options took time.** — *Root cause:* 70,000 datasets with overlapping schemas and internal terminology.
- **Schema metadata alone gave incorrect table meaning.** — *Root cause:* Assumptions, freshness, and business intent live in pipeline code, not metadata.
- **Overlapping tools confused the agent.** — *Root cause:* Redundant functionality that helps humans creates choice ambiguity for agents.
- **Prescriptive prompting degraded results.** — *Root cause:* Analytical questions share a general shape but vary in details.

## How they fixed it

- **Added Codex-enriched code analysis to derive table purpose, grain, primary keys, usage, and freshness.** — Code captures assumptions and business intent not visible in SQL or metadata.
- **Built a self-learning memory system for corrections and non-obvious constraints.** — Memories retain filters and constraints that other context layers cannot infer.
- **Consolidated and restricted overlapping tool capabilities.** — Reduced ambiguity and improved reliable tool selection.
- **Shifted from prescriptive steps to high-level goal-oriented guidance.** — Model reasoning chose execution paths that fit varied questions.
- **Evaluated with curated question-answer pairs and golden SQL queries.** — Compared generated SQL and result dataframes with model-graded scores, not string matching.

## Measured outcomes and stack

- **Internal data platform users**: 3,500+ *(first-hand)*
- **Total data volume**: 600 petabytes *(first-hand)*
- **Number of datasets**: 70,000 *(first-hand)*
- **Stack:** models=GPT-5.2 | orchestration/RAG=six-layer context system, Codex-enriched code analysis, self-learning memory system, live runtime queries, Evals API | enterprise=Slack, Docs, Notion, internal data warehouse, internal ChatGPT app

## Playbook steps

- Enrich tables with usage metadata, human annotations, and pipeline code analysis.
- Add institutional knowledge from Slack, Docs, and Notion with permissions.
- Add a manually editable memory system for corrections and constraints.
- Validate with live runtime queries and permission checks.
- Evaluate against golden SQL using SQL and dataframe comparison.
- Run evals as unit tests in development and canaries in production.
- **Trap / anti-pattern:** Expose too many overlapping tools to an agent.
- **Trap / anti-pattern:** Use highly prescriptive step-by-step prompting for varied analysis questions.
- **Trap / anti-pattern:** Rely only on schema metadata and query history.
- **Trap / anti-pattern:** Build an evolving agent without systematic evaluation.
- **Ask on scoping call:** Which tables look similar but differ in grain, population, or freshness?
- **Ask on scoping call:** Where does business intent live: metadata, docs, or pipeline code?
- **Ask on scoping call:** Which corrections recur and should become memory?
- **Ask on scoping call:** What golden SQL pairs define correct answers?
- **Ask on scoping call:** Which surfaces do users already use: Slack, IDE, web, or ChatGPT?

## Key takeaways

- Table meaning requires pipeline code, not schema alone.

- Memory preserves non-obvious constraints over time.

- Consolidate tools to reduce agent confusion.

- Prefer high-level guidance over rigid scripts.

- Grade SQL and results, not exact text.

## Evidence

**T2** — Named OpenAI authors describe first-hand internal system.

## Source

[Bonnie Xu, Aravind Suresh, and Emma Tang](https://www.engineering.fyi/article/inside-openai-s-in-house-data-agent) · OpenAI · 2026-01-29
