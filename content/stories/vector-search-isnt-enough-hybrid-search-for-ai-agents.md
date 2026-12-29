---
id: "vector-search-isnt-enough-hybrid-search-for-ai-agents"
title: "Vector Search Isn't Enough: Hybrid Search for AI Agents"
author: "Ajay Nair"
organization: "Super Data Science: ML & AI Podcast with Jon Krohn"
date: "2026-12-18"
url: "https://exa.ai/library/podcast/ybs80gy6rqg/episode/zgyfzh0p8fy"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["enterprise-search-permissions", "latency-cost", "data-quality-silos", "hallucination-reliability"]
software_types: ["rag-enterprise-search", "agentic-workflow"]
platforms_used: ["elasticsearch", "mcp", "bm25", "anthropic-claude", "github", "postgres", "google-gemini"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "Ajay Nair argues vector search alone fails for agents that take actions. Hybrid search mixes exact keyword matching with vectors. Elastic uses index modes and a unified query layer to handle logs, metrics, and documents with permission enforcement."
key_takeaways: ["Hybrid search should be the default once agents take actions.", "Exact keyword matching protects against wrong-ID actions.", "Permission filtering must be per sub-task and inside retrieval.", "Index modes let one engine optimize per workload type."]
evidence_tier: "T3"
evidence_note: "Named podcast guest, General Manager at Elastic, speaking first-hand about product direction."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected vector search in a vector database to be enough for AI-ready data. In production, agents missed exact IDs, needed tens of milliseconds per query, and required per-subtask permission filtering."
---

## Context

Ajay Nair argues vector search alone fails for agents that take actions. Hybrid search mixes exact keyword matching with vectors. Elastic uses index modes and a unified query layer to handle logs, metrics, and documents with permission enforcement.



- **Other tools mentioned:** Elastic, Lucene

## What went wrong

- **Filtering a vector search after retrieval throws away most results. Filtering before tears holes in the graph.** — *Root cause:* Vector retrieval and permission filtering were applied in separate steps.
- **Vector search finds the gist but loses exact IDs, such as a task number.** — *Root cause:* Semantic similarity does not preserve exact lexical identifiers needed for agentic actions.
- **Agents fan out dozens of sub-queries, each with different permission context derived from the user.** — *Root cause:* Permission context changes per sub-task, unlike static human dashboards.
- **Per-query latency budget dropped to tens of milliseconds because latency affects correctness.** — *Root cause:* Agents enforce retrieval time limits across many parallel queries.
- **Customers need to combine logs, metrics, and reference documents in one retrieval.** — *Root cause:* Data is heterogeneous and stored in different index types.

## How to respond

- **Use hybrid search as the default: combine BM25 keyword matching with vector ANN.** — Keyword search finds exact IDs. Vector search finds semantic gist.
- **Use index modes at ingest: logs mode, time series mode, and columnar mode, with Lucene inverted index for documents.** — Each mode matches its retrieval pattern instead of using one compromise layout. Trade-off: Different storage representations per workload.
- **Use one query language across consumption models, including SQL for agent skills, with permission enforcement in the query.** — Agents, rules, and alerts share the same permission-checked access path.
- **Compress vectors to reduce memory while preserving retrieval quality.** — Host reported memory cut by over 90% while retrieval quality went up.

## Measured outcomes and stack

- **Vector memory after compression**: over 90% reduction *(vendor-claimed)*
- **Filtering approach speed**: five times faster *(vendor-claimed)*
- **Expected retrieval latency**: tens of milliseconds *(vendor-claimed)*
- **Stack:** models=n/a | orchestration/RAG=Hybrid search: BM25 lexical plus ANN vector, Elastic index modes: logs, time series, columnar, Unified query language with SQL for agents | enterprise=Elasticsearch

## Playbook steps

- Default to hybrid search for agents, not vectors alone.
- Add BM25 exact matching to preserve IDs and exact terms.
- Choose index mode at ingest based on data type and retrieval pattern.
- Enforce permissions inside the query, per agent sub-task.
- Compress vectors and measure memory and retrieval quality together.
- Use one query language for agents, alerts, and other consumers.
- **Trap / anti-pattern:** Filter vector results only after retrieval.
- **Trap / anti-pattern:** Filter before retrieval without handling graph gaps.
- **Trap / anti-pattern:** Use vector search alone for actions that need exact IDs.
- **Trap / anti-pattern:** Assume one storage layout fits logs, metrics, and documents equally well.
- **Trap / anti-pattern:** Apply static dashboard permissions to dynamic agent sub-tasks.
- **Ask on scoping call:** Which queries need exact IDs versus semantic gist?
- **Ask on scoping call:** How many sub-queries does one agent task fan out to?
- **Ask on scoping call:** What is the per-query latency budget?
- **Ask on scoping call:** How does permission context change per sub-task?
- **Ask on scoping call:** Which data types must be retrieved together?

## Key takeaways

- Hybrid search should be the default once agents take actions.

- Exact keyword matching protects against wrong-ID actions.

- Permission filtering must be per sub-task and inside retrieval.

- Index modes let one engine optimize per workload type.

## Evidence

**T3** — Named podcast guest, General Manager at Elastic, speaking first-hand about product direction.

## Source

[Ajay Nair](https://exa.ai/library/podcast/ybs80gy6rqg/episode/zgyfzh0p8fy) · Super Data Science: ML & AI Podcast with Jon Krohn · 2026-12-18
