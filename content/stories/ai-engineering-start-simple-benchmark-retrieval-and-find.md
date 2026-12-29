---
id: "ai-engineering-start-simple-benchmark-retrieval-and-find"
title: "AI Engineering: Start Simple, Benchmark Retrieval, and Find Bottlenecks First"
author: "Chip Huyen"
organization: "The Pragmatic Engineer"
date: "unknown"
url: "https://www.youtube.com/watch?v=98o_L3jlixw"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "latency-cost", "workflow-orchestration"]
software_types: ["rag-enterprise-search", "customer-support-automation", "llm-evaluation-harness"]
platforms_used: ["bm25", "anthropic-claude", "slack", "github", "docker"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "Chip Huyen defines AI engineering as building applications through model APIs instead of training models from scratch. She advises teams to start simple, benchmark retrieval against BM25, and use hybrid retrieval when needed. She also advises teams to find the real bottleneck before they build a solution."
key_takeaways: ["AI engineering now centers on APIs, engineering, and product work.", "BM25 remains a hard baseline for retrieval.", "Hybrid retrieval combines meaning and exact match.", "Fix the bottleneck before you add model complexity."]
evidence_tier: "T3"
evidence_note: "Named podcast guest interviewed by The Pragmatic Engineer."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams often assume a complex model or fine-tuning will fix performance. In practice, simple approaches and better retrieval often work first, and fine-tuning comes later."
---

## Context

Chip Huyen defines AI engineering as building applications through model APIs instead of training models from scratch. She advises teams to start simple, benchmark retrieval against BM25, and use hybrid retrieval when needed. She also advises teams to find the real bottleneck before they build a solution.


- **Other tools mentioned:** discord, nemo

## What went wrong

- **Retrieval systems are adopted without a strong baseline.** — *Root cause:* Teams skip comparison against a simple, proven method.
- **Teams invest early in fine-tuning and complex stacks.** — *Root cause:* Teams chase small performance gains on existing use cases.
- **Customer support teams answer the same questions repeatedly.** — *Root cause:* Support requests stay private and triage creates a bottleneck.

## How to respond

- **Benchmark any retrieval system against BM25 before you adopt it.** — BM25 is simple and hard to beat, so it exposes weak retrieval designs. Trade-off: BM25 requires no embeddings, but it misses semantic matches.
- **Combine semantic retrieval with term-based keyword matching in a hybrid system.** — Semantic search handles meaning and keyword search handles exact matches. Trade-off: Hybrid search adds complexity over a single method.
- **Move repeated support questions to a public channel such as Discord.** — Users help answer each other and future users reuse prior discussions. Trade-off: Public answers require moderation and quality control.
- **Route requests by department to fix a triage bottleneck.** — The bottleneck was triage, not answer quality. Trade-off: Routing adds handoff steps.

## Measured outcomes and stack

- **GitHub repositories mapped in research**: more than 900 *(unverified)*
- **Stack:** models=n/a | orchestration/RAG=hybrid retrieval combining semantic and term-based search, BM25 baseline | enterprise=n/a

## Playbook steps

- Find the bottleneck in the current workflow first.
- Start with the simplest approach that gives the largest gain.
- Benchmark retrieval against BM25.
- Add hybrid retrieval only if the baseline fails.
- Delay fine-tuning until simpler methods reach their limit.
- Prefer new use cases over small gains on existing use cases.
- **Trap / anti-pattern:** Adopt a retrieval system without a BM25 baseline.
- **Trap / anti-pattern:** Move to fine-tuning before you test simple methods.
- **Trap / anti-pattern:** Spend effort on small performance gains instead of new use cases.
- **Trap / anti-pattern:** Keep repeated support questions private.
- **Ask on scoping call:** What is the current bottleneck: triage, answers, or volume?
- **Ask on scoping call:** Can users answer each other in a public channel?
- **Ask on scoping call:** What does BM25 return for your hardest queries?
- **Ask on scoping call:** Do you need semantic search, exact keyword match, or both?

## Key takeaways

- AI engineering now centers on APIs, engineering, and product work.

- BM25 remains a hard baseline for retrieval.

- Hybrid retrieval combines meaning and exact match.

- Fix the bottleneck before you add model complexity.

## Evidence

**T3** — Named podcast guest interviewed by The Pragmatic Engineer.

## Source

[Chip Huyen](https://www.youtube.com/watch?v=98o_L3jlixw) · The Pragmatic Engineer · unknown
