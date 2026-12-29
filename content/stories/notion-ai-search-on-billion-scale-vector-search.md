---
id: "notion-ai-search-on-billion-scale-vector-search"
title: "Notion AI search on billion-scale vector search with turbopuffer"
author: "Mickey Liu"
organization: "turbopuffer.com"
date: "2025-05-29"
url: "https://turbopuffer.com/blog/video-data-council-notion"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["latency-cost", "enterprise-search-permissions"]
software_types: ["rag-enterprise-search"]
platforms_used: ["slack", "notion-ai", "postgres", "azure", "shopify"]
engagement_phases: ["discovery-scoping", "data-integration", "production-rollout"]
summary: "Notion built its own RAG system for Notion AI search. The system stores text embeddings in turbopuffer. It handles bulk ingestion when a workspace enables AI search and live ingestion for edits. The workload is write-heavy and requires low-latency queries at scale."
key_takeaways: ["Notion processes more embeddings per month than it stores because pages update repeatedly.", "Bulk and live ingestion pipelines separate initial enablement from ongoing edits.", "Vector search cost must account for large embedding expansion over source text."]
evidence_tier: "T3"
evidence_note: "Named Notion data platform engineer and turbopuffer co-founder present a conference transcript."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected a vector database to handle both heavy writes and low-latency reads. In practice, monthly embedding volume exceeded stored volume because pages update multiple times per month."
---

## Context

Notion built its own RAG system for Notion AI search. The system stores text embeddings in turbopuffer. It handles bulk ingestion when a workspace enables AI search and live ingestion for edits. The workload is write-heavy and requires low-latency queries at scale.



- **Other tools mentioned:** turbopuffer, Google Drive

## What went wrong

- **Write-heavy embedding workload with low-latency query requirement** — *Root cause:* Users edit and modify pages frequently, generating multiple embeddings per page per month
- **Vector storage cost at scale** — *Root cause:* Embeddings expand text storage substantially, for example 1 kilobyte of text can become about 25 kilobytes of vectors

## How to respond

- **Use turbopuffer, a search engine built on top of object storage, for embeddings** — Designed for billion-object vector search on object storage
- **Split ingestion into bulk ingestion for initial workspace snapshot and live ingestion for updates** — Separates initial load from continuous edits

## Measured outcomes and stack

- **Embeddings processed monthly**: 15 billion *(first-hand)*
- **Peak embedding ingestion rate**: 100,000 embeddings per minute *(first-hand)*
- **Overall stored volume**: 10 billion *(first-hand)*
- **Peak query rate**: 100 QPS *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=Custom RAG system, Text embeddings, Bulk ingestion pipeline, Live ingestion pipeline | enterprise=Notion workspaces, Google Drive, Slack

## Playbook steps

- Snapshot all workspace content and connected sources for bulk ingestion when AI search is enabled.
- Generate embeddings in batches for the initial snapshot.
- Run live ingestion for page edits and modifications.
- Evaluate the vector store on write throughput, query latency, scale, and cost.
- **Trap / anti-pattern:** Assume stored vector count equals monthly embedding processing volume.
- **Trap / anti-pattern:** Ignore embedding storage expansion when estimating cost.
- **Ask on scoping call:** How many embeddings will updates generate per month, not just per stored object?
- **Ask on scoping call:** What peak write rate and peak query rate must the store sustain?
- **Ask on scoping call:** Which external sources must be included in the initial snapshot?

## Key takeaways

- Notion processes more embeddings per month than it stores because pages update repeatedly.

- Bulk and live ingestion pipelines separate initial enablement from ongoing edits.

- Vector search cost must account for large embedding expansion over source text.

## Evidence

**T3** — Named Notion data platform engineer and turbopuffer co-founder present a conference transcript.

## Source

[Mickey Liu](https://turbopuffer.com/blog/video-data-council-notion) · turbopuffer.com · 2025-05-29
