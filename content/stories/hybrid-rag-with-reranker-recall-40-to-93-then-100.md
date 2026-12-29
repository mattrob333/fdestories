---
id: "hybrid-rag-with-reranker-recall-40-to-93-then-100"
title: "Hybrid RAG with reranker: recall 40% to 93%, then 100% on harder set"
author: "Joseph Stickel"
organization: "Independent Engineering"
date: "unknown"
url: "https://mrjstickel.com/projects/hybrid-rag"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "latency-cost", "data-quality-silos"]
software_types: ["rag-enterprise-search", "llm-evaluation-harness"]
platforms_used: ["postgres", "docker", "bm25"]
engagement_phases: ["prototype-poc", "data-integration", "evaluation-hardening", "production-rollout"]
summary: "The author built hybrid retrieval with vector search, full-corpus BM25, source caps, and a cross-encoder reranker. An eval harness measured recall at top-3. Fixes raised recall from 40% to 93%, then ingestion fixes raised a harder set to 100%."
key_takeaways: ["Measure recall before tuning retrieval.", "Candidate starvation can hide a working reranker.", "Full-corpus lexical retrieval fixes exact-token misses.", "Per-source caps protect small documents.", "Ingestion fixes can matter more than ranking fixes."]
evidence_tier: "T2"
evidence_note: "Named author describes first-hand build and measured eval results."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected vector search alone to retrieve relevant chunks. It missed exact tokens and let large documents dominate results. Measurement showed candidate starvation, not reranker quality, caused most misses."
---

## Context

The author built hybrid retrieval with vector search, full-corpus BM25, source caps, and a cross-encoder reranker. An eval harness measured recall at top-3. Fixes raised recall from 40% to 93%, then ingestion fixes raised a harder set to 100%.



- **Other tools mentioned:** pgvector, nomic-embed-text, fastembed, ms-marco-MiniLM, bge-reranker

## What went wrong

- **Vector search missed exact tokens such as migration IDs.** — *Root cause:* Vector search matched meaning but not exact identifiers.
- **Large magnet documents flooded the candidate pool.** — *Root cause:* No per-source cap before reranking starved small fact documents.
- **A deleted document left 23 stale chunks dominating results.** — *Root cause:* Stale-index orphan remained in the index.
- **CPU reranking was far slower than initially claimed.** — *Root cause:* Measurement showed about 463ms per pair, not about 40ms.
- **Remaining misses on the harder set came from ingestion.** — *Root cause:* Chunking and indexing failures, not ranking failures.

## How they fixed it

- **Added a full-corpus BM25 leg and fused it 70% semantic / 30% lexical.** — Exact-identifier queries could find their own document. Trade-off: Requires a cached BM25 index over the whole corpus.
- **Capped candidates at 3 chunks per source before reranking.** — Small fact documents reached the reranker. Trade-off: Limits representation from large sources.
- **Added a cross-encoder reranker and kept the top 5.** — Recall rose from 40% to 86% before the diversity cap. Trade-off: Adds about 430ms p50 per query on the author's GPU.
- **Fixed ingestion with section-aware chunking, a routed history index, and a true full-corpus BM25 leg.** — Harder-set recall rose from 88% to 100%. Trade-off: Required three measured ingestion rounds.
- **Made reranker failure disable reranking and return retriever order.** — Reranking cannot break chat. Trade-off: Loses reranking benefit when the model fails.

## Measured outcomes and stack

- **Retrieval recall @ top-3, initial**: 40% *(first-hand)*
- **Retrieval recall @ top-3 after reranker**: 40% → 86% *(first-hand)*
- **Retrieval recall @ top-3 after source diversity**: 86% → 93% *(first-hand)*
- **Harder-set recall after ingestion fixes**: 88% → 100% *(first-hand)*
- **Rerank latency p50 on own GPU**: 430ms *(first-hand)*
- **CPU rerank latency per pair**: 463ms *(first-hand)*
- **Stack:** models=nomic-embed-text, ms-marco-MiniLM | orchestration/RAG=Postgres pgvector exact nearest-neighbour search, From-scratch Okapi BM25, 70% semantic / 30% lexical fusion, Cap 3 chunks per source, Cross-encoder rerank to top 5 | enterprise=n/a

## Playbook steps

- Build an eval that records expected source and retrieved rank.
- Retrieve a wide candidate pool of 60 with exact vector search.
- Add a full-corpus BM25 leg and fuse scores 70% semantic / 30% lexical.
- Cap candidates at 3 chunks per source before reranking.
- Rerank the union with a cross-encoder and keep the top 5.
- Measure, diagnose, fix, and re-measure after each change.
- **Trap / anti-pattern:** Do not use vector search alone for exact identifiers.
- **Trap / anti-pattern:** Do not re-score only the vector pool and call it a lexical retriever.
- **Trap / anti-pattern:** Do not let large documents flood the pool before reranking.
- **Trap / anti-pattern:** Do not trust unmeasured latency claims for reranking.
- **Trap / anti-pattern:** Do not stop at 93% if the eval set is too easy to overfit.
- **Ask on scoping call:** Does the corpus contain exact IDs, codes, or IP addresses users will query?
- **Ask on scoping call:** How many chunks can one source contribute before it starves others?
- **Ask on scoping call:** Can retrieval run on hardware you control, or must content leave the system?
- **Ask on scoping call:** What recall @ k target and eval set size will define done?

## Key takeaways

- Measure recall before tuning retrieval.

- Candidate starvation can hide a working reranker.

- Full-corpus lexical retrieval fixes exact-token misses.

- Per-source caps protect small documents.

- Ingestion fixes can matter more than ranking fixes.

## Evidence

**T2** — Named author describes first-hand build and measured eval results.

## Source

[Joseph Stickel](https://mrjstickel.com/projects/hybrid-rag) · Independent Engineering · unknown
