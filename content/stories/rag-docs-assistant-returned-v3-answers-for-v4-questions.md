---
id: "rag-docs-assistant-returned-v3-answers-for-v4-questions"
title: "RAG docs assistant returned v3 answers for v4 questions"
author: "Daniel Tran"
organization: "Independent Engineering"
date: "2025-09-02"
url: "https://www.hibug.me/rag-confident-wrong-answers-chunking"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["hallucination-reliability", "evaluation-measurement", "semantic-business-logic"]
software_types: ["rag-enterprise-search"]
platforms_used: ["postgres", "anthropic-claude", "github", "kubernetes"]
engagement_phases: ["discovery-scoping", "data-integration", "evaluation-hardening", "production-rollout"]
summary: "A docs assistant answered v4 questions with v3 configuration. Fixed-size chunking split tables from headings and chunks carried no version metadata. The team rebuilt chunking, added server-side version filters and hybrid search, and measured retrieval separately from answers."
key_takeaways: ["Wrong-version retrieval caused fluent, cited, wrong answers.", "Chunk context and metadata mattered more than embedding model size.", "Separate retrieval metrics exposed failures hidden by answer reading.", "CI and nightly retrieval checks guard against doc and ingestion drift."]
evidence_tier: "T2"
evidence_note: "Named author reports first-hand ingestion and retrieval fixes with before and after measurements."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected fluent cited answers to indicate correct retrieval. In fact, the model faithfully summarized wrong-version chunks retrieved from split, unfiltered context."
---

## Context

A docs assistant answered v4 questions with v3 configuration. Fixed-size chunking split tables from headings and chunks carried no version metadata. The team rebuilt chunking, added server-side version filters and hybrid search, and measured retrieval separately from answers.

- **Other tools mentioned:** pgvector

## What went wrong

- **v4 questions retrieved v3 chunks in 47 of 120 reviewed bad conversations.** — *Root cause:* Chunks stored no version metadata and retrieval did not filter by version.
- **In 31 of 120 cases, the retrieved answer chunk was a table row without column headers.** — *Root cause:* Fixed 800-token windows with 100-token overlap split tables and headings from content.
- **Retrieval failures were invisible before launch.** — *Root cause:* The team tested answers by reading them and never measured whether the right chunk was retrieved.

## How to respond

- **Chunk along Markdown structure and keep headings, table headers, and page context with each chunk.** — Chunks retained the context needed to identify version and meaning. Trade-off: Requires structure-aware ingestion instead of fixed-size windows.
- **Store version as a filterable column and enforce the filter in the retrieval query.** — v3 and v4 pages no longer competed on near-identical embeddings. Trade-off: A filter can return fewer rows than requested, so hnsw.ef_search was raised to 100.
- **Add PostgreSQL full-text search and merge dense and sparse results with reciprocal rank fusion.** — Exact configuration keys, error codes, and CLI flags matched better than with dense embeddings alone. Trade-off: Adds a second retrieval path and merge logic.
- **Build a 260-question evaluation set and measure recall@8, wrong-version share, and MRR separately from answer quality.** — Retrieval regressions became visible before answer quality was judged. Trade-off: Requires labelled expected source sections and support-engineer grading.

## Measured outcomes and stack

- **Recall@8**: 0.58 → 0.91 *(first-hand)*
- **Retrieved chunks from wrong version**: 34% → 0.4% *(first-hand)*
- **MRR**: 0.41 → 0.77 *(first-hand)*
- **Thumbs-down rate on assistant answers**: 17% → 6% *(first-hand)*
- **Support tickets tagged assistant gave wrong config**: about 25 a week → 2 *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=Dense vector retrieval, PostgreSQL full-text search, Reciprocal rank fusion | enterprise=PostgreSQL with pgvector

## Playbook steps

- Re-run thumbs-down conversations with retrieval logging and store top chunks with source path and score.
- Chunk along document structure and attach heading, table header, and page context to each chunk.
- Add version, product, tenant, and visibility as filterable columns.
- Enforce filters server-side in the retrieval query.
- Combine dense retrieval with keyword retrieval for exact identifiers.
- Measure retrieval with a labelled eval set before judging answers.
- **Trap / anti-pattern:** Do not use fixed-size chunking for structured documents with tables and headings.
- **Trap / anti-pattern:** Do not leave version or permission filtering to the prompt.
- **Trap / anti-pattern:** Do not judge RAG quality only by reading final answers.
- **Trap / anti-pattern:** Do not assume a larger embedding model fixes bad chunk content.
- **Ask on scoping call:** Which document versions or tenants can share similar text?
- **Ask on scoping call:** Which fields must filter retrieval server-side?
- **Ask on scoping call:** Does content contain exact keys, codes, or flags that need keyword search?
- **Ask on scoping call:** What labelled retrieval eval set exists before launch?

## Key takeaways

- Wrong-version retrieval caused fluent, cited, wrong answers.

- Chunk context and metadata mattered more than embedding model size.

- Separate retrieval metrics exposed failures hidden by answer reading.

- CI and nightly retrieval checks guard against doc and ingestion drift.

## Evidence

**T2** — Named author reports first-hand ingestion and retrieval fixes with before and after measurements.

## Source

[Daniel Tran](https://www.hibug.me/rag-confident-wrong-answers-chunking) · Independent Engineering · 2025-09-02
