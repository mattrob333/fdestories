---
id: "documind-evaluation-first-rag-with-ci-retrieval-gate"
title: "DocuMind: Evaluation-First RAG with CI Retrieval Gate"
author: "Amr Mohammed"
organization: "Independent Engineering"
date: "unknown"
url: "https://www.amr-mohammed.com/documind"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "hallucination-reliability", "latency-cost"]
software_types: ["rag-enterprise-search", "llm-evaluation-harness", "prompt-regression-testing"]
platforms_used: ["google-gemini", "postgres", "github", "docker", "bm25"]
engagement_phases: ["prototype-poc", "data-integration", "evaluation-hardening", "production-rollout"]
summary: "DocuMind is a retrieval-augmented generation system built around measurement. It uses dense search in PostgreSQL, a FlashRank reranker, and Reciprocal Rank Fusion. A golden dataset and GitHub Actions gate block pull requests that reduce retrieval recall."
key_takeaways: ["Diagnose misses before adding retrieval complexity.", "Reciprocal Rank Fusion preserved single-hop recall while lifting multi-hop recall.", "A CI gate needs a baseline measured in CI and deterministic inputs.", "A negative hybrid-search result is useful evidence, not a failure to hide."]
evidence_tier: "T2"
evidence_note: "Named author describes first-hand build and measured results."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected low multi-hop recall to mean missing passages. Inspection showed correct passages were retrieved but ranked below the cutoff. A reranker fixed ranking, while hybrid BM25 search changed recall by at most 0.01."
---

## Context

DocuMind is a retrieval-augmented generation system built around measurement. It uses dense search in PostgreSQL, a FlashRank reranker, and Reciprocal Rank Fusion. A golden dataset and GitHub Actions gate block pull requests that reduce retrieval recall.



- **Other tools mentioned:** FastAPI, pgvector, FlashRank, psycopg 3, DeepSeek, ChromaDB, GitHub Actions, Docker Compose, Caddy

## What went wrong

- **Multi-hop recall@10 was 0.36 in dense-only baseline.** — *Root cause:* Correct passages were retrieved but ranked below the cutoff.
- **Golden-set validator initially flagged 88 of 100 questions.** — *Root cause:* Markdown-normalization mismatch between clean snippets and backtick-laden source.
- **CI gate failed on a false alarm at recall@3.** — *Root cause:* Embedding non-determinism at the tightest cutoff and a baseline measured outside CI.
- **Direct reranker order hurt single-hop recall.** — *Root cause:* Reranker disrupted an already strong first stage.

## How they fixed it

- **Added FlashRank reranking and fused dense and reranked orders with Reciprocal Rank Fusion.** — Both rankings kept influence and neither could unilaterally sink a result. Trade-off: Single-hop recall@3 fell from 0.93 to 0.90 while multi-hop improved.
- **Tuned candidate count to 12 instead of 20.** — A wider net gave the cross-encoder more distractors than signal. Trade-off: Narrower candidate set limits recall ceiling.
- **Fixed validator normalization and corrected 6 genuinely wrong entries by hand.** — Shared normalization logic made found mean the same thing everywhere. Trade-off: Manual correction required hand validation.
- **Froze corpus embeddings into a committed fixture loaded by CI.** — Identical vectors made recall deterministic run-to-run. Trade-off: Fixture must be updated when corpus changes.
- **Did not merge hybrid BM25 search.** — Measured recall moved by at most 0.01 at every k. Trade-off: No keyword-search coverage benefit on this corpus.

## Measured outcomes and stack

- **Single-hop recall@10**: 0.97 *(first-hand)*
- **Multi-hop recall@10**: 0.36 → 0.57 *(first-hand)*
- **Unanswerable questions refused**: 15/15 *(first-hand)*
- **Mean faithfulness**: 4.82/5 *(first-hand)*
- **Hybrid search recall change**: ≤0.01 at every k *(first-hand)*
- **Stack:** models=gemini-embedding-001, Gemini 2.5 Flash, DeepSeek | orchestration/RAG=FastAPI, pgvector dense cosine search, FlashRank cross-encoder reranker, Reciprocal Rank Fusion | enterprise=n/a

## Playbook steps

- Build a hand-validated golden dataset before tuning retrieval.
- Measure dense-only recall@k by question type.
- Trace misses to classify ranking versus coverage failures.
- Add a reranker and fuse rankings with Reciprocal Rank Fusion.
- Gate pull requests on recall measured inside CI.
- Freeze embeddings in CI to remove embedding jitter.
- **Trap / anti-pattern:** Trusting a validator that fails on nearly everything without checking the check.
- **Trap / anti-pattern:** Using reranker order alone when the first stage is already strong.
- **Trap / anti-pattern:** Gating on a baseline measured outside the CI environment.
- **Trap / anti-pattern:** Adding hybrid search without measuring it on the golden set.
- **Trap / anti-pattern:** Hard-gating a 14-question multi-hop set where one flip swings seven points.
- **Ask on scoping call:** What question types and cutoffs define acceptable recall?
- **Ask on scoping call:** How many golden questions are needed for a stable pass/fail gate?
- **Ask on scoping call:** Should multi-hop recall block merges or only report?
- **Ask on scoping call:** Can corpus embeddings be frozen for deterministic CI?

## Key takeaways

- Diagnose misses before adding retrieval complexity.

- Reciprocal Rank Fusion preserved single-hop recall while lifting multi-hop recall.

- A CI gate needs a baseline measured in CI and deterministic inputs.

- A negative hybrid-search result is useful evidence, not a failure to hide.

## Evidence

**T2** — Named author describes first-hand build and measured results.

## Source

[Amr Mohammed](https://www.amr-mohammed.com/documind) · Independent Engineering · unknown
