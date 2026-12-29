---
id: "linkedin-sql-bot-practical-text-to-sql-in-darwin"
title: "LinkedIn SQL Bot: Practical Text-to-SQL in DARWIN"
author: "Albert Chen"
organization: "linkedin.com"
date: "2024-12-09"
url: "https://www.linkedin.com/blog/engineering/ai/practical-text-to-sql-for-data-analytics"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["data-quality-silos", "hallucination-reliability", "evaluation-measurement", "user-adoption-change-mgmt", "semantic-business-logic"]
software_types: ["text-to-sql-analytics", "llm-evaluation-harness"]
platforms_used: ["langchain", "langgraph", "slack"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "LinkedIn built SQL Bot to turn natural language questions into SQL inside DARWIN. The multi-agent system uses LangChain and LangGraph. It retrieves tables, writes queries, and fixes errors under user permissions. The team focused on metadata quality, personalized retrieval, a knowledge graph, and evaluation."
key_takeaways: ["Metadata quality drives retrieval quality.", "Personalization resolves ambiguous questions.", "Integration into existing workflow drives adoption.", "Semantic evaluation needs human-checked benchmarks."]
evidence_tier: "T2"
evidence_note: "Named LinkedIn engineering authors describe first-hand internal deployment."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected a proof of concept to be the main challenge. In reality, finding authoritative tables in a warehouse with millions of tables was the hard part."
---

## Context

LinkedIn built SQL Bot to turn natural language questions into SQL inside DARWIN. The multi-agent system uses LangChain and LangGraph. It retrieves tables, writes queries, and fixes errors under user permissions. The team focused on metadata quality, personalized retrieval, a knowledge graph, and evaluation.



- **Other tools mentioned:** DARWIN, DataHub, SQL Bot

## What went wrong

- **Table and field descriptions were missing or incomplete.** — *Root cause:* No mandatory metadata for important tables.
- **Millions of tables made retrieval noisy.** — *Root cause:* Volume plus implicit user context in questions.
- **Tables were deprecated or replaced over time.** — *Root cause:* Source of truth changed as tables were replaced.
- **Early metrics did not prove semantic correctness.** — *Root cause:* Recall and syntax checks missed wrong business logic.

## How to respond

- **Certified descriptions for hundreds of important tables with domain experts and AI-generated annotations.** — Better descriptions improved retrieval of the right tables. Trade-off: Required expert time across product areas.
- **Filtered tables by access popularity, then inferred defaults from org chart and Independent Component Analysis of access history.** — Results matched the user's business use case. Trade-off: Personalization needed user override controls.
- **Built a knowledge graph from DataHub schemas, user domain knowledge, and successful query logs.** — Added joins, popularity, and field types for query generation. Trade-off: Needed APIs and ongoing ingestion.
- **Integrated SQL Bot into DARWIN with sidebar entry and Fix with AI button.** — Users stayed in the same browser window as query work. Trade-off: Tied adoption to one platform.
- **Created over 130 benchmark questions with ground truth and used LLM-as-judge checked against human scores.** — Enabled semantic accuracy measurement at scale. Trade-off: Judge disagreements required expert review.

## Measured outcomes and stack

- **Adoption vs standalone prototype**: standalone prototype chatbot → 5-10x *(first-hand)*
- **Survey rating Passes or above**: ~95% *(first-hand)*
- **Survey rating Very Good or Excellent**: ~40% *(first-hand)*
- **LLM judge agreement within 1 point**: 75% of the time *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=LangChain, LangGraph, Embedding-Based Retrieval, knowledge graph, vector store | enterprise=DARWIN, DataHub, Slack

## Playbook steps

- Certify table and field descriptions for high-value tables first.
- Filter by access popularity before semantic retrieval.
- Personalize defaults by org and access history.
- Ingest popular tables automatically and offboard deprecated ones via DataHub signals.
- Build a knowledge graph from schemas, query logs, and user knowledge.
- Create a ground-truth benchmark before scaling evaluation.
- **Trap / anti-pattern:** Treating text-to-SQL as pure RAG without metadata work.
- **Trap / anti-pattern:** Relying only on table recall and syntax correctness.
- **Trap / anti-pattern:** Ignoring implicit context in short user questions.
- **Trap / anti-pattern:** Launching as a standalone chatbot and expecting adoption.
- **Ask on scoping call:** How many tables exist and how many are authoritative?
- **Ask on scoping call:** What share of key tables have descriptions?
- **Ask on scoping call:** Which SQL dialect and response time target apply?
- **Ask on scoping call:** How will deprecation be signaled?
- **Ask on scoping call:** Who owns ground-truth benchmark questions?

## Key takeaways

- Metadata quality drives retrieval quality.

- Personalization resolves ambiguous questions.

- Integration into existing workflow drives adoption.

- Semantic evaluation needs human-checked benchmarks.

## Evidence

**T2** — Named LinkedIn engineering authors describe first-hand internal deployment.

## Source

[Albert Chen](https://www.linkedin.com/blog/engineering/ai/practical-text-to-sql-for-data-analytics) · linkedin.com · 2024-12-09
