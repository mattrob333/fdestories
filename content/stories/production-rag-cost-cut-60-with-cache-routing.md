---
id: "production-rag-cost-cut-60-with-cache-routing"
title: "Production RAG cost cut 60% with cache, routing, and retrieval floor"
author: "Bashar Ayyash"
organization: "Independent Engineering"
date: "2026-03-05"
url: "https://yabasha.dev/blog/cutting-llm-costs-60-a-production-rag-post-mortem-1"
source_type: "postmortem"
industries: ["horizontal-enterprise"]
problem_types: ["latency-cost", "evaluation-measurement"]
software_types: ["rag-enterprise-search", "model-routing", "llm-caching"]
platforms_used: ["openai", "qdrant"]
engagement_phases: ["discovery-scoping", "evaluation-hardening", "production-rollout"]
summary: "A client RAG system billed $4,200 in week zero. Five stacked changes cut week six to $1,680. Cost per query fell from $0.08 to $0.032. The changes used semantic caching, prompt compression, model routing, a relevance floor, and output caps."
key_takeaways: ["Semantic caching moved about four times more money than routing.", "Latency fell when context shrank and cache hits bypassed the model.", "Output caps cost an afternoon and remove surprise bills.", "Instrumentation preceded every change."]
evidence_tier: "T2"
evidence_note: "Named author reports first-hand recorded client figures."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected cost cuts to risk quality and latency. Instead latency fell from 1,400 ms to 890 ms and satisfaction stayed unchanged or slightly up."
---

## Context

A client RAG system billed $4,200 in week zero. Five stacked changes cut week six to $1,680. Cost per query fell from $0.08 to $0.032. The changes used semantic caching, prompt compression, model routing, a relevance floor, and output caps.



- **Other tools mentioned:** Next.js, Convex, Redis, Langfuse

## What went wrong

- **Retrieval returned 10 chunks per query, each over 800 tokens.** — *Root cause:* No relevance floor or context limit was applied.
- **No cache, so repeat questions paid full price.** — *Root cause:* Every query reached the model.
- **No routing, so simple lookups paid reasoning-model rates.** — *Root cause:* All query classes used the same model tier.
- **System prompt grew to roughly 420 tokens of boilerplate.** — *Root cause:* Prompt was not measured per call.
- **Uncapped output allowed a 2,400-token response.** — *Root cause:* No maxTokens value was set per intent.

## How they fixed it

- **Added semantic cache in Redis with 0.92 cosine threshold and seven-day expiry.** — Repeat questions never reached the model. Hit rate settled at 62%. Trade-off: Cache entries age out only on timer; nothing invalidates early.
- **Compressed system prompt to 47 tokens and reduced chunks from 10 to 3.** — Fewer input tokens per call lowered cost and latency. Trade-off: Context tokens per call fell from 8,000 to 1,200.
- **Added query classifier routing to gpt-3.5-turbo, gpt-4o-mini, or gpt-4o.** — About 40% of queries used the cheap path. Trade-off: Slight quality dip on edge cases where classifier guessed wrong.
- **Applied 0.78 relevance floor to drop low-scoring chunks.** — Average chunk relevance rose from 0.65 to 0.89. Trade-off: Chunks are dropped, not truncated.
- **Set hard output caps by intent, from 150 to 800 tokens.** — Removed runaway response cost class. Trade-off: Early stop shows a Continue button instead of truncation.
- **Instrumented cost per query, tokens, model, latency, and cache hit before changes.** — Each change started from a dashboard number. Trade-off: First day changed nothing.

## Measured outcomes and stack

- **LLM spend, one week**: $4,200 → $1,680 *(first-hand)*
- **Cost per query**: $0.08 → $0.032 *(first-hand)*
- **Cache hit rate**: 0% → 62% *(first-hand)*
- **Context tokens per call**: 8,000 → 1,200 *(first-hand)*
- **Average latency**: 1,400 ms → 890 ms *(first-hand)*
- **Chunks injected per query**: 10 → 3 *(first-hand)*
- **Stack:** models=gpt-3.5-turbo, gpt-4o, gpt-4o-mini | orchestration/RAG=Qdrant vector search, Redis semantic cache, Langfuse tracing | enterprise=Next.js, Convex

## Playbook steps

- Instrument cost per query with model name before changing anything.
- Record input tokens, output tokens, latency, cache hit, and rendered prompt.
- Add semantic cache with a tested cosine threshold.
- Compress system prompt and reduce injected chunks.
- Add a relevance floor to drop low-scoring chunks.
- Route query classes to different model tiers.
- **Trap / anti-pattern:** Caching compressed summaries that expand on read; expansion invented details.
- **Trap / anti-pattern:** Dynamic chunk sizing by complexity; brittle, added latency, gained roughly 2%.
- **Trap / anti-pattern:** Client-side caching on shared workstations; created a privacy problem.
- **Trap / anti-pattern:** Treating attributed shares as additive; changes stack on smaller numbers.
- **Ask on scoping call:** What is current cost per query by model?
- **Ask on scoping call:** What share of queries repeat or near-repeat?
- **Ask on scoping call:** How many chunks and tokens are injected per query?
- **Ask on scoping call:** Which queries need reasoning versus simple lookup?
- **Ask on scoping call:** Who shares the workstations that would hold client-side cache?

## Key takeaways

- Semantic caching moved about four times more money than routing.

- Latency fell when context shrank and cache hits bypassed the model.

- Output caps cost an afternoon and remove surprise bills.

- Instrumentation preceded every change.

## Evidence

**T2** — Named author reports first-hand recorded client figures.

## Source

[Bashar Ayyash](https://yabasha.dev/blog/cutting-llm-costs-60-a-production-rag-post-mortem-1) · Independent Engineering · 2026-03-05
