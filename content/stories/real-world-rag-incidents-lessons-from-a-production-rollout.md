---
id: "real-world-rag-incidents-lessons-from-a-production-rollout"
title: "A cached runbook served an outdated failover procedure"
author: "Kiril Urbonas"
organization: "DevOpsNess"
date: "2025-03-01"
url: "https://www.devopsness.com/blog/real-world-rag-incidents-lessons-from-a-production-rollout"
source_type: "war-story"
industries: ["horizontal-enterprise"]
problem_types: ["hallucination-reliability", "production-monitoring-drift", "data-quality-silos", "unstructured-documents"]
software_types: ["rag-enterprise-search", "llm-caching"]
platforms_used: ["git"]
engagement_phases: ["production-rollout", "handoff-maintenance"]
summary: "An internal SRE assistant returned an old PostgreSQL failover procedure after the runbook changed in Git, and later failed to find context when character-based chunking split HTML-heavy content."
key_takeaways: ["Include the source document version in cache keys, because watching the vector store alone misses repository changes.", "Chunk by headings and meaning when sources carry structure.", "Track no-context rate and top match distance so retrieval failures show up early."]
evidence_tier: "T2"
evidence_note: "A short first-person field report with no incident metrics. The organisation whose SRE team used the assistant is not named."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Kiril Urbonas describes rolling out a retrieval-augmented assistant for an internal SRE team. It answered runbook questions, cached answers to save tokens, and drew on runbooks kept in Git along with other sources loaded into a vector database.

## What went wrong

On a Monday morning a runbook query returned an outdated PostgreSQL failover procedure. The runbook had been updated in Git over the weekend, but cache invalidation watched only the vector store, so the old answer kept being served. Two weeks later, no relevant context errors spiked during incident calls. The vector database was healthy. A new HTML-heavy data source was being chunked purely by character count, which split the relevant text across three chunks.

## How they fixed it

For stale answers, the team added the document commit hash to the cache key, ran a background job comparing Git commits with stored vectors, and showed the last updated date in answers. For retrieval misses, they moved to semantic and heading-based chunking with overlap, added metrics for chunks per query and top match distance, and logged low-quality retrievals for manual review. Their checklist also tracks cache hit rate, LLM error rate and no-context rate, stores retrieved chunk IDs with each answer, and reviews samples with the owning team.

## Key takeaways

- Include the source document version in cache keys, because watching the vector store alone misses repository changes.
- Chunk by headings and meaning when sources carry structure.
- Track no-context rate and top match distance so retrieval failures show up early.

## Evidence

**T2**: A short first-person field report with no incident metrics. The organisation whose SRE team used the assistant is not named.

## Source

[Kiril Urbonas](https://www.devopsness.com/blog/real-world-rag-incidents-lessons-from-a-production-rollout) · DevOpsNess · 2025-03-01
