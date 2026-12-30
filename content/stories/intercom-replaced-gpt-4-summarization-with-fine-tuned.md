---
id: "intercom-replaced-gpt-4-summarization-with-fine-tuned"
title: "Intercom Replaced GPT-4 Summarization With Fine-Tuned Qwen 14B"
author: "Fergal Reid"
organization: "Intercom"
date: "2026-02-26"
url: "https://www.youtube.com/watch?v=M3jIBplHl1w"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["latency-cost", "evaluation-measurement", "hallucination-reliability"]
software_types: ["customer-support-automation", "rag-enterprise-search", "fine-tuning-mlops"]
platforms_used: ["openai-gpt-4", "cohere-north", "anthropic-claude", "claude-code", "intercom"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "Intercom spent $250K per month on GPT for one query summarization task. The team replaced it with a fine-tuned 14B parameter Qwen model. Fin resolution rose from 30% to nearly 70%. Most gains came from retrieval and reranking systems, not the core model."
key_takeaways: ["Fine-tune open models for narrow, high-volume tasks when API cost dominates.", "Retrieval and reranking systems drove most Fin resolution gains.", "Validate benchmark leaders with your own production-like evals."]
evidence_tier: "T2"
evidence_note: "Named Intercom Chief AI Officer gives first-hand account in podcast transcript."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Intercom expected frontier models to improve fast enough to skip fine-tuning. Cost and control needs pushed the team to fine-tune open-weight models in production."
---

## Context

Intercom spent $250K per month on GPT for one query summarization task. The team replaced it with a fine-tuned 14B parameter Qwen model. Fin resolution rose from 30% to nearly 70%. Most gains came from retrieval and reranking systems, not the core model.



- **Other tools mentioned:** Qwen 14B, ModernBERT, H200, LoRA, GRPO, Cohere reranker

## What went wrong

- **High cost for query summarization and canonicalization** — *Root cause:* GPT API use for a high-volume pre-retrieval task
- **Early GPT models hallucinated and followed instructions poorly** — *Root cause:* Model capability limits for constrained RAG answers
- **Benchmark results did not prove production quality** — *Root cause:* Possible benchmark contamination and over-optimization

## How they fixed it

- **Fine-tuned a 14B Qwen model for query canonicalization** — Replaced expensive GPT calls for a narrow, repeatable task Trade-off: Requires training infrastructure and evaluation work
- **Built a custom ModernBERT re-ranker** — Outperformed Cohere in the team's tests Trade-off: Custom model maintenance versus vendor reranker
- **Ran prompts on the smallest, cheapest, lowest latency model that met quality needs** — Improved end-user experience and cost control Trade-off: More model selection work per task

## Measured outcomes and stack

- **Monthly GPT spend on single summarization task**: $250K/month → Saved almost all of it after Qwen replacement *(first-hand)*
- **Fin resolution rate**: 30% → nearly 70% *(first-hand)*
- **Stack:** models=GPT-4, GPT-3.5, Qwen 14B, ModernBERT | orchestration/RAG=Query canonicalization before retrieval, Custom re-ranker, Retrieval models | enterprise=Fin customer service agent

## Playbook steps

- Use an LLM to summarize and canonicalize user queries before retrieval.
- Test benchmark-leading open models on your own eval sets before production use.
- Fine-tune a small open model for narrow, high-volume tasks.
- Build custom rerankers and retrieval improvements around the core model.
- A/B test AI changes in production with soft and hard resolution measures.
- **Trap / anti-pattern:** Trusting public benchmarks without local evaluation.
- **Trap / anti-pattern:** Assuming frontier model gains remove the need for fine-tuning.
- **Trap / anti-pattern:** Using per-customer prompt branching, described as technical debt.
- **Ask on scoping call:** Which high-volume task drives most model spend?
- **Ask on scoping call:** Can a small fine-tuned model match frontier quality on that narrow task?
- **Ask on scoping call:** What local eval set proves quality before rollout?
- **Ask on scoping call:** Where do retrieval and reranking gains exceed core model gains?

## Key takeaways

- Fine-tune open models for narrow, high-volume tasks when API cost dominates.

- Retrieval and reranking systems drove most Fin resolution gains.

- Validate benchmark leaders with your own production-like evals.

## Evidence

**T2** — Named Intercom Chief AI Officer gives first-hand account in podcast transcript.

## Source

[Fergal Reid](https://www.youtube.com/watch?v=M3jIBplHl1w) · Intercom · 2026-02-26
