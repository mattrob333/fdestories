---
id: "vector-search-is-not-a-strategy-hybrid-retrieval-and"
title: "Vector Search Is Not a Strategy: Hybrid Retrieval and Caching for Copilot Accuracy"
author: "Mirko Peters"
organization: "M365.FM"
date: "2026-05-01"
url: "https://exa.ai/library/podcast/k4z5pj62w7f/episode/gvnp8lxy1fc"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["hallucination-reliability", "evaluation-measurement", "latency-cost"]
software_types: ["rag-enterprise-search", "llm-caching"]
platforms_used: ["bm25", "openai-gpt-4", "haystack", "microsoft-sharepoint", "azure"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "Pure vector search retrieves similar text, not verified business answers. The episode argues for hybrid retrieval that combines embeddings with BM25 keyword matching. It also argues for reranking and semantic caching to control cost and distractor documents."
key_takeaways: ["Similarity is a proxy for truth, not truth itself.", "Hybrid retrieval plus reranking is the stated production baseline.", "Semantic caching can cut repeated LLM calls.", "Accuracy, cost, and user trust must be managed together."]
evidence_tier: "T3"
evidence_note: "Named host on a podcast; guest claims are first-hand in format but not independently verified."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected embeddings and a vector database to solve enterprise retrieval. In practice, similar vectors often returned the wrong product code, project, or clause for the task."
---

## Context

Pure vector search retrieves similar text, not verified business answers. The episode argues for hybrid retrieval that combines embeddings with BM25 keyword matching. It also argues for reranking and semantic caching to control cost and distractor documents.

## What went wrong

- **Vector search returned semantically similar but business-wrong documents.** — *Root cause:* Embeddings measure similarity, not exact terms such as SKUs, legal terms, or project codenames.
- **Top-K retrieval included distractor documents that misled the LLM.** — *Root cause:* Result order and confident wrong documents affected answer selection, including lost-in-the-middle effects.
- **Repeated similar employee questions triggered full retrieval and LLM calls.** — *Root cause:* Standard RAG pipelines did not reuse verified answers for the same intent.

## How to respond

- **Use hybrid search combining embeddings with BM25 keyword matching.** — Keyword matching restores precision for exact terms that embeddings blur. Trade-off: Hybrid search creates a candidate set but does not by itself select the correct document.
- **Add semantic reranking after hybrid retrieval.** — Reranking filters candidates before the LLM sees them. Trade-off: Adds a processing step between retrieval and generation.
- **Use semantic caching for repeated intents such as holiday policy questions.** — A lightweight embedding check can reuse a cached answer instead of a full LLM call. Trade-off: Cache must return verified answers for matching intents.

## Measured outcomes and stack

- **LLM call reduction from semantic caching**: 60% to 80% *(vendor-claimed)*
- **Stack:** models=n/a | orchestration/RAG=hybrid retrieval, BM25, semantic reranking, semantic caching | enterprise=n/a

## Playbook steps

- Test retrieval on exact terms such as SKUs, legal clauses, and internal codenames.
- Combine vector search with BM25 instead of using vectors alone.
- Rerank hybrid candidates before passing them to the LLM.
- Cache verified answers by intent to avoid repeated LLM calls.
- Target a stated precision level, such as 0.85, at a cost that scales with use.
- **Trap / anti-pattern:** Treating vector search as the brain of the system instead of a commodity layer.
- **Trap / anti-pattern:** Assuming top-K similarity equals business relevance.
- **Trap / anti-pattern:** Giving the LLM the top 5 results and assuming it will pick the correct one.
- **Trap / anti-pattern:** Optimizing benchmarks while ignoring operating cost and user trust.
- **Ask on scoping call:** Which exact terms must retrieval match, such as SKUs or codenames?
- **Ask on scoping call:** What precision level is required before production rollout?
- **Ask on scoping call:** How often do users repeat the same questions in different wording?
- **Ask on scoping call:** What cost per answer is acceptable at expected volume?

## Key takeaways

- Similarity is a proxy for truth, not truth itself.

- Hybrid retrieval plus reranking is the stated production baseline.

- Semantic caching can cut repeated LLM calls.

- Accuracy, cost, and user trust must be managed together.

## Evidence

**T3** — Named host on a podcast; guest claims are first-hand in format but not independently verified.

## Source

[Mirko Peters](https://exa.ai/library/podcast/k4z5pj62w7f/episode/gvnp8lxy1fc) · M365.FM · 2026-05-01 · Transcript via Exa Podcast Library
