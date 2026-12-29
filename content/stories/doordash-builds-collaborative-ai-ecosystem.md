---
id: "doordash-builds-collaborative-ai-ecosystem"
title: "DoorDash builds collaborative AI ecosystem from deterministic workflows to agents"
author: "Aydar Akhmetzyanov, Harsha Reddy, Jash Radia, Gurudev Jagdale, Sahal Sadique"
organization: "DoorDash"
date: "2025-11-11"
url: "https://careersatdoordash.com/blog/beyond-single-agents-doordash-building-collaborative-ai-ecosystem/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["data-quality-silos", "evaluation-measurement", "hallucination-reliability", "latency-cost"]
software_types: ["agentic-workflow", "text-to-sql-analytics", "rag-enterprise-search", "llm-evaluation-harness"]
platforms_used: ["snowflake", "slack", "jira", "mcp", "aws-bedrock"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "DoorDash built an internal agentic platform to unify knowledge spread across wikis, dashboards, Slack, and data tools. The team moved from deterministic workflows to dynamic agents and deep agents. They use hybrid search, schema-aware SQL generation, and validation to ground answers in evidence."
key_takeaways: ["Deterministic workflows build trust before agents add autonomy.", "Hybrid search and re-ranking ground agents in evidence.", "Schema examples improve SQL filtering accuracy.", "Zero-data validation lets agents fix queries without seeing sensitive data."]
evidence_tier: "T2"
evidence_note: "Named DoorDash engineers describe first-hand platform work."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected teams could jump to sophisticated multi-agent collaboration. They found they must first build a solid foundation of deterministic workflows."
---

## Context

DoorDash built an internal agentic platform to unify knowledge spread across wikis, dashboards, Slack, and data tools. The team moved from deterministic workflows to dynamic agents and deep agents. They use hybrid search, schema-aware SQL generation, and validation to ground answers in evidence.



- **Other tools mentioned:** Google Docs, Google Sheets, Trino, DescribeTable AI

## What went wrong

- **Complex business questions required context-switching across wiki, Slack, SQL, and Jira tickets.** — *Root cause:* Knowledge was vast and distributed across experimentation platforms, metrics hubs, dashboards, wikis, and team chats.
- **Self-service tools assumed users knew which sources to query and how to interpret results.** — *Root cause:* Skillset gaps, inconsistent usage, and risk of misinterpretation limited effectiveness for critical analyses.
- **Agents needed correct tables and accurate filtering for dimensional attributes.** — *Root cause:* Schema discovery and column values were not obvious to the model.
- **Generated SQL could be incorrect, inefficient, or return empty or zero-value results.** — *Root cause:* LLM-generated queries required correctness and performance checks without exposing sensitive data.

## How they fixed it

- **Started with deterministic workflows as directed graphs for certified, high-stakes recurring reports.** — Workflows provided reliability, speed, and auditability for routine operations. Trade-off: Rigid and pre-defined with no improvisation.
- **Built a retrieval engine combining best-match-25 keyword search with dense semantic search and reciprocal rank fusion re-ranking.** — The search grounded retrieval-augmented generation in fast and accurate context.
- **Used DescribeTable AI with pre-cached examples and example values in an in-memory store to enrich schema definitions.** — Concrete examples improved filtering accuracy in WHERE clauses for countries and product types.
- **Applied Zero-Data Statistical Query Validation and Autocorrection with linting and EXPLAIN-based checks.** — The agent could correct queries autonomously without exposing sensitive data to the model. Trade-off: Statistical metadata checks add slightly increased latency.
- **Built an automated LLM-as-judge evaluation framework with predefined question-and-answer scenarios.** — The framework systematically graded agents to maintain quality for high-stakes decisions.

## Measured outcomes and stack

- **Stack:** models=n/a | orchestration/RAG=ReAct think-act-observe loop, Hybrid keyword and dense semantic search with reciprocal rank fusion re-ranker, Schema-aware SQL generation | enterprise=Snowflake, Trino, Slack, Jira, Google Docs, Google Sheets

## Playbook steps

- Build deterministic workflows first for high-stakes recurring tasks.
- Add agents with ReAct reasoning only after workflow foundations exist.
- Ground agents with hybrid keyword and semantic search plus re-ranking.
- Identify data sources with hybrid search tuned for table names.
- Enrich schemas with cached examples and example values.
- Validate SQL with linting, EXPLAIN checks, and statistical metadata checks.
- **Trap / anti-pattern:** Do not jump straight to sophisticated multi-agent collaboration.
- **Trap / anti-pattern:** Do not rely on self-service tools alone for critical or complex analyses.
- **Trap / anti-pattern:** Do not expose sensitive data to the model during query validation.
- **Ask on scoping call:** Which recurring reports need deterministic, auditable workflows first?
- **Ask on scoping call:** Which data sources and schemas must the retrieval engine cover?
- **Ask on scoping call:** What validation checks prevent empty or inefficient queries?
- **Ask on scoping call:** What question-and-answer scenarios define acceptable agent quality?

## Key takeaways

- Deterministic workflows build trust before agents add autonomy.

- Hybrid search and re-ranking ground agents in evidence.

- Schema examples improve SQL filtering accuracy.

- Zero-data validation lets agents fix queries without seeing sensitive data.

## Evidence

**T2** — Named DoorDash engineers describe first-hand platform work.

## Source

[Aydar Akhmetzyanov, Harsha Reddy, Jash Radia, Gurudev Jagdale, Sahal Sadique](https://careersatdoordash.com/blog/beyond-single-agents-doordash-building-collaborative-ai-ecosystem/) · DoorDash · 2025-11-11
