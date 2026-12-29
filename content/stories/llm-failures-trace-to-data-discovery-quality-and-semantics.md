---
id: "llm-failures-trace-to-data-discovery-quality-and-semantics"
title: "LLM failures trace to data discovery, quality, and semantics"
author: "Harsha Chintalapani"
organization: "exa.ai / The Stack Overflow Podcast"
date: "2026-04-28"
url: "https://exa.ai/library/podcast/3zf5g88srns/episode/13mxh1cd7n5"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["data-quality-silos", "semantic-business-logic"]
software_types: ["text-to-sql-analytics"]
platforms_used: ["kafka", "mcp", "snowflake", "databricks-lakehouse", "postgres", "airflow", "azure"]
engagement_phases: ["discovery-scoping", "data-integration", "evaluation-hardening"]
summary: "The guest argues LLM failures in production often come from data problems, not model problems. Teams cannot find the right table, trust its quality and freshness, or map business terms to data. He recommends a metadata platform with discovery, governance, quality, observability, and semantic definitions before text-to-SQL use."
key_takeaways: ["LLM reliability depends on data discovery, quality, and semantics.", "Metadata is foundational for AI behavior, not an afterthought.", "Check data health before taking LLM output to decision-makers."]
evidence_tier: "T3"
evidence_note: "Named podcast guest, co-founder and CTO at Collate, speaking first-hand."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected cloud processing to make data useful for decisions and LLMs. In reality, data was processed but hard to discover, duplicated, untrusted, and lacked shared business semantics."
---

## Context

The guest argues LLM failures in production often come from data problems, not model problems. Teams cannot find the right table, trust its quality and freshness, or map business terms to data. He recommends a metadata platform with discovery, governance, quality, observability, and semantic definitions before text-to-SQL use.



- **Other tools mentioned:** Open Metadata, Collate, Hadoop, Apache Storm

## What went wrong

- **LLM cannot find the table or data to answer a business question.** — *Root cause:* Data is spread across many channels and tables with no central discovery.
- **Duplicate tables make the correct source unclear.** — *Root cause:* No governance or usage signal to identify stale or unused data.
- **Users cannot trust answers built on poor data.** — *Root cause:* Missing checks for data quality, freshness, and pipeline health.
- **Business terms lack shared definitions.** — *Root cause:* Metrics and concepts are not captured in glossaries or catalogs.

## How to respond

- **Start with discovery and usage patterns in Open Metadata to find stale or unused data.** — Usage signals show which data is actually used before teams build on it.
- **Add glossaries and metrics catalogs to define business concepts.** — Shared semantics let AI map questions to the right data and relations.
- **Combine discovery, governance, data quality, and observability in one platform.** — Users get a 360-degree view of data health before acting on LLM output. Trade-off: Requires adoption of a single metadata source instead of many tools.
- **Expose semantic relations through Open Metadata MCP for AI use.** — AI can access the knowledge graph and relations, not just raw tables.

## Measured outcomes and stack

- **Missing rows in customer ARR example**: 20% of rows missing *(unverified)*
- **Stack:** models=n/a | orchestration/RAG=Open Metadata MCP, knowledge graph, RDF | enterprise=n/a

## Playbook steps

- Inventory tables and usage patterns to find stale or unused data.
- Define metrics and business concepts in a glossary and catalog.
- Add data quality and freshness checks before LLM use.
- Expose semantics and relations to AI through MCP.
- Test text-to-SQL answers against data health signals.
- **Trap / anti-pattern:** Building LLM features before fixing data discovery.
- **Trap / anti-pattern:** Using 10 separate tools for metadata, quality, and observability.
- **Trap / anti-pattern:** Presenting LLM answers without checking underlying data health.
- **Ask on scoping call:** Where does a user find the correct table for a business question?
- **Ask on scoping call:** How do you know a table is fresh and complete?
- **Ask on scoping call:** Who owns the definition of each metric?
- **Ask on scoping call:** How many duplicate or stale tables exist?

## Key takeaways

- LLM reliability depends on data discovery, quality, and semantics.

- Metadata is foundational for AI behavior, not an afterthought.

- Check data health before taking LLM output to decision-makers.

## Evidence

**T3** — Named podcast guest, co-founder and CTO at Collate, speaking first-hand.

## Source

[Harsha Chintalapani](https://exa.ai/library/podcast/3zf5g88srns/episode/13mxh1cd7n5) · exa.ai / The Stack Overflow Podcast · 2026-04-28
