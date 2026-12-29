---
id: "why-agents-miss-docs-with-vector-only-search-and-how"
title: "Why Agents Miss Docs With Vector-Only Search and How Hybrid Search in Postgres Helps"
author: "Jacky Liang"
organization: "exa.ai"
date: "2026-12-03"
url: "https://exa.ai/library/podcast/fpmxft7pnhj/episode/mzkkfvshxp5"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["unstructured-documents", "data-quality-silos"]
software_types: ["rag-enterprise-search"]
platforms_used: ["postgres", "bm25", "openai", "mcp", "cohere-north", "pinecone", "weaviate", "elasticsearch", "oracle"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "Vector-only search fails on documentation that needs exact terms. Keyword search handles exact matches, versions, and API methods. Hybrid search combines vector and keyword results with reciprocal rank fusion."
key_takeaways: ["Vector search handles meaning. Keyword search handles exact words.", "Hybrid search with reciprocal rank fusion favors documents strong in both.", "Postgres can hold text, vectors, and BM25 indexes in one stack."]
evidence_tier: "T3"
evidence_note: "Named podcast guest, dev advocate at Tiger Data, speaking first-hand."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected vector search to find the right documentation. Vector search missed exact terms, versions, and API methods that keyword search handles."
---

## Context

Vector-only search fails on documentation that needs exact terms. Keyword search handles exact matches, versions, and API methods. Hybrid search combines vector and keyword results with reciprocal rank fusion.



- **Other tools mentioned:** Tiger Data, TimescaleDB, PGVectorScale, PG Text Search

## What went wrong

- **Vector-only search fails on documentation.** — *Root cause:* Vector search handles concepts and synonyms but not exact matching.
- **Separate vector and keyword stores create sync complexity.** — *Root cause:* Documents, vectors, and keyword indexes live in different systems.

## How to respond

- **Combine keyword search with semantic search in hybrid search.** — Keyword search handles exact words and versions. Vector search handles concepts and context. Trade-off: Requires combining two ranking methods instead of one.
- **Combine results with reciprocal rank fusion using K=60.** — Documents that rank high in both searches get the highest combined score. Trade-off: Documents high in only one ranking score lower than documents high in both.
- **Store raw text, vectors, and BM25 keyword index in Postgres.** — One database removes a separate ETL sync pipeline between stores. Trade-off: Depends on Postgres extensions for vector and text search.

## Measured outcomes and stack

- **Stack:** models=n/a | orchestration/RAG=hybrid search, reciprocal rank fusion | enterprise=Postgres

## Playbook steps

- Identify documentation queries that need exact terms, versions, or API methods.
- Add BM25 keyword search alongside vector search.
- Combine rankings with reciprocal rank fusion.
- Store text, vectors, and keyword index in Postgres to avoid sync pipelines.
- **Trap / anti-pattern:** Use vector-only search for documentation with exact API names and versions.
- **Trap / anti-pattern:** Split text, vectors, and keyword indexes across systems without a sync plan.
- **Ask on scoping call:** Do queries need exact API methods, version numbers, or error strings?
- **Ask on scoping call:** Can text, vectors, and keyword indexes stay in one Postgres instance?
- **Ask on scoping call:** How will you rank documents that score high in only one search type?

## Key takeaways

- Vector search handles meaning. Keyword search handles exact words.

- Hybrid search with reciprocal rank fusion favors documents strong in both.

- Postgres can hold text, vectors, and BM25 indexes in one stack.

## Evidence

**T3** — Named podcast guest, dev advocate at Tiger Data, speaking first-hand.

## Source

[Jacky Liang](https://exa.ai/library/podcast/fpmxft7pnhj/episode/mzkkfvshxp5) · exa.ai · 2026-12-03
