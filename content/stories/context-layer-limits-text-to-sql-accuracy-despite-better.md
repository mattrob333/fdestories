---
id: "context-layer-limits-text-to-sql-accuracy-despite-better"
title: "Context Layer Limits Text-to-SQL Accuracy Despite Better Models"
author: "Suresh Srinivas"
organization: "Industry Podcast"
date: "2026-09-22"
url: "https://exa.ai/library/podcast/dt4z7hd26cq/episode/mh0kj8dgt0q"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["data-quality-silos", "hallucination-reliability", "evaluation-measurement", "latency-cost"]
software_types: ["text-to-sql-analytics", "llm-evaluation-harness"]
platforms_used: ["snowflake", "kafka", "openai", "anthropic-claude", "databricks-lakehouse", "bigquery", "huggingface"]
engagement_phases: ["discovery-scoping", "data-integration", "evaluation-hardening", "production-rollout"]
summary: "Guest argues better models do not fix AI accuracy on enterprise data. Missing business meaning and organizational context cause errors. He proposes a curated context layer and evals before production use."
key_takeaways: ["Context quality limits agent accuracy more than model richness in the cited benchmark.", "Curate context by persona to avoid overload.", "Use evals to control accuracy during model swaps."]
evidence_tier: "T3"
evidence_note: "Named podcast guest, CEO of Collate, speaking from first-hand data platform experience."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected richer models to raise text-to-SQL accuracy. Accuracy stayed stuck at 59% on Spider 2.0 because AI lacked data meaning and context."
---

## Context

Guest argues better models do not fix AI accuracy on enterprise data. Missing business meaning and organizational context cause errors. He proposes a curated context layer and evals before production use.

- **Other tools mentioned:** Collate, OpenMetadata

## What went wrong

- **AI does not understand business meaning of data.** — *Root cause:* Metadata alone shows what data exists, not definitions, preferences, or usage experience.
- **Text-to-SQL accuracy plateaued despite model improvements.** — *Root cause:* Models lacked curated context about data, meaning, and organizational use.
- **Context overload when all schemas are given to AI.** — *Root cause:* Different personas need different data scopes, such as curated dashboards versus full landscape.

## How to respond

- **Build a metadata and context layer with business definitions from domain experts.** — Guest states context, not model quality alone, improves AI use of enterprise data. Trade-off: Requires human curation and domain expert input.
- **Curate context by persona and purpose.** — Limits overload and matches data scope to user need. Trade-off: Needs persona mapping and ongoing curation.
- **Build evals and run them on model swaps.** — Preserves accuracy when moving to newer or cheaper models. Trade-off: Adds evaluation work for each model change.

## Measured outcomes and stack

- **Spider 2.0 text-to-SQL accuracy**: 59% *(unverified)*
- **Share of wrong answers**: more than 40% *(unverified)*
- **Stack:** models=n/a | orchestration/RAG=OpenMetadata context layer | enterprise=Snowflake, Kafka, data lake

## Playbook steps

- Inventory data and add business definitions from domain experts.
- Curate context by persona and use case.
- Test text-to-SQL accuracy with a benchmark before production.
- Build evals and rerun them on every model swap.
- **Trap / anti-pattern:** Throwing raw metadata at AI and expecting business understanding.
- **Trap / anti-pattern:** Giving every table and schema definition to AI for every user.
- **Trap / anti-pattern:** Assuming a newer model will fix accuracy without context work.
- **Ask on scoping call:** Which personas will use the agent and for what tasks?
- **Ask on scoping call:** Which datasets are golden or curated for each persona?
- **Ask on scoping call:** What eval set proves accuracy before production?

## Key takeaways

- Context quality limits agent accuracy more than model richness in the cited benchmark.

- Curate context by persona to avoid overload.

- Use evals to control accuracy during model swaps.

## Evidence

**T3** — Named podcast guest, CEO of Collate, speaking from first-hand data platform experience.

## Source

[Suresh Srinivas](https://exa.ai/library/podcast/dt4z7hd26cq/episode/mh0kj8dgt0q) · Industry Podcast · 2026-09-22 · Transcript via Exa Podcast Library
