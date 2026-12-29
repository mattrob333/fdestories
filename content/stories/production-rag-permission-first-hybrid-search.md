---
id: "production-rag-permission-first-hybrid-search"
title: "Production RAG: Permission-First Hybrid Search and Confidence Gating"
author: "AI-DE AI Platform Team"
organization: "ai-de.net"
date: "2026-05-25"
url: "https://ai-de.net/case-studies/rag"
source_type: "case-study"
industries: ["horizontal-enterprise"]
problem_types: ["enterprise-search-permissions", "data-quality-silos", "hallucination-reliability", "latency-cost", "evaluation-measurement"]
software_types: ["rag-enterprise-search", "customer-support-automation"]
platforms_used: ["openai", "openai-gpt-4", "pinecone", "postgres", "kubernetes", "langchain", "weaviate", "elasticsearch", "kafka", "notion-ai"]
engagement_phases: ["discovery-scoping", "data-integration", "evaluation-hardening", "security-governance"]
summary: "Notion built permission-first hybrid search over 1B+ documents. Intercom built confidence-gated support retrieval over past conversations. Both used vector search plus BM25, reranking, and caching."
key_takeaways: ["Permissions must run before vector search.", "Hybrid search improves exact phrase recall.", "Reranking top candidates improves relevance at controlled cost.", "Confidence gating prevents low-quality support answers.", "Embedding caching cuts repeated compute cost."]
evidence_tier: "T5"
evidence_note: "Secondary compilation summarizing Notion and Intercom claims without independent verification."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected a standard vector RAG setup to work at scale. Production required permission filtering before search, semantic chunking, confidence gating, and aggressive caching."
---

## Context

Notion built permission-first hybrid search over 1B+ documents. Intercom built confidence-gated support retrieval over past conversations. Both used vector search plus BM25, reranking, and caching.



- **Other tools mentioned:** Redis, FastAPI, Ray, Notion, Intercom Fin

## What went wrong

- **Post-retrieval permission filtering exposed private documents from other workspaces.** — *Root cause:* Vector search ran before access checks.
- **Pure vector search missed exact phrase matches such as Q3 2024 OKRs.** — *Root cause:* Embeddings matched semantic closeness, not exact keywords.
- **Low-confidence support answers risked wrong responses.** — *Root cause:* No confidence threshold or human handoff gate.
- **Embedding costs and latency grew at scale.** — *Root cause:* Repeated embedding computation without caching.

## How to respond

- **Apply permission filters at query time via metadata filters before vector search.** — Only vectors the user could access entered retrieval. Trade-off: Added less than 50ms latency overhead per source.
- **Combine vector search with BM25 keyword matching at alpha 0.7.** — Semantic recall improved while exact phrases matched. Trade-off: Requires maintaining a second index and score combination.
- **Chunk at semantic boundaries such as headings, lists, and paragraphs.** — Chunks preserved document structure and context. Trade-off: Chunk size remained domain-dependent, cited as 256-512 tokens.
- **Rerank top 50 approximate results with GPT-4.** — Fast search recalled candidates, then the model ordered them. Trade-off: Adds model cost for reranking stage.
- **Cache embeddings in Redis with 24h TTL.** — Repeated embeddings avoided recomputation. Trade-off: Cache must be invalidated or expire for updated content.
- **Show Intercom answers only above 0.75 confidence and escalate lower queries with context.** — Wrong answers were gated before display. Trade-off: Lower-confidence queries still require human agents.

## Measured outcomes and stack

- **Notion documents indexed**: 1B+ *(vendor-claimed)*
- **Notion AI queries per day**: 10M+ *(vendor-claimed)*
- **Embedding cost reduction from Redis caching**: 80% *(vendor-claimed)*
- **Notion query latency P95**: <2s *(vendor-claimed)*
- **Notion retrieval relevance**: 92% top-3 rated helpful *(vendor-claimed)*
- **Notion paid conversion for AI users**: 10% → 20% *(vendor-claimed)*
- **Stack:** models=GPT-4, text-embedding-ada-002 | orchestration/RAG=LangChain, Pinecone vector search with BM25 hybrid scoring, Weaviate with Elasticsearch, GPT-4 reranking of top 50 candidates | enterprise=Postgres, Kafka, Kubernetes

## Playbook steps

- Filter by user permissions before vector search.
- Index incrementally on create and update, not only in batch.
- Combine vector search with BM25 and rerank the top 50.
- Chunk at headings, lists, and paragraphs.
- Cache embeddings with a 24h TTL.
- Gate support answers on confidence above 0.75.
- **Trap / anti-pattern:** Filtering permissions after vector search.
- **Trap / anti-pattern:** Using pure vector search for exact phrase queries.
- **Trap / anti-pattern:** Using arbitrary character counts for chunking.
- **Trap / anti-pattern:** Shipping answers without a confidence gate.
- **Trap / anti-pattern:** Recomputing embeddings without a cache.
- **Ask on scoping call:** Which permission model must be enforced before retrieval?
- **Ask on scoping call:** What exact-phrase queries must BM25 cover?
- **Ask on scoping call:** What confidence threshold triggers human escalation?
- **Ask on scoping call:** What latency SLA applies to retrieval plus generation?
- **Ask on scoping call:** How fresh must indexed documents be after an update?

## Key takeaways

- Permissions must run before vector search.

- Hybrid search improves exact phrase recall.

- Reranking top candidates improves relevance at controlled cost.

- Confidence gating prevents low-quality support answers.

- Embedding caching cuts repeated compute cost.

## Evidence

**T5** — Secondary compilation summarizing Notion and Intercom claims without independent verification.

## Source

[AI-DE AI Platform Team](https://ai-de.net/case-studies/rag) · ai-de.net · 2026-05-25
