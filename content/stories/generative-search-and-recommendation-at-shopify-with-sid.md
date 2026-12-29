---
id: "generative-search-and-recommendation-at-shopify-with-sid"
title: "Generative Search and Recommendation at Shopify with SID-LLM"
author: "Juhana Kangaspunta, Khalil Hajji, Darshan Fofadiya, Kyumin Park, Michael Garner, Anthony Maltsev, Ryan Synk, José Sepúlveda, Joshua Crisologo, Shuying Sun, Akshay Soni"
organization: "Shopify"
date: "2026-11-05"
url: "https://arxiv.org/abs/2611.08804"
source_type: "research-paper"
industries: ["retail-ecommerce"]
problem_types: ["latency-cost", "evaluation-measurement"]
software_types: ["agentic-workflow"]
platforms_used: ["shopify", "bm25"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "Shopify built SID-LLM to handle search and recommendation over billions of products. The model generates short semantic IDs for products instead of searching an index. Joint training, reinforcement learning, distillation, and multi-token prediction improved quality and latency in offline and online tests."
key_takeaways: ["Semantic-ID generation can unify search and recommendation in one model.", "Distillation from task experts can recover task-specific quality in a unified student.", "Multi-token prediction plus a lightweight ranker can cut latency without losing retrieval quality."]
evidence_tier: "T5"
evidence_note: "ArXiv preprint by named Shopify authors; no peer review or numeric results in excerpt."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected separate search and recommendation models. A shared semantic-ID model met production latency and matched the existing multi-model search stack as a standalone system."
---

## Context

Shopify built SID-LLM to handle search and recommendation over billions of products. The model generates short semantic IDs for products instead of searching an index. Joint training, reinforcement learning, distillation, and multi-token prediction improved quality and latency in offline and online tests.



- **Other tools mentioned:** SID-LLM, RQ-KMeans

## What went wrong

- **Retrieval must cover billions of changing products under strict latency limits.** — *Root cause:* Large catalog scale and low-latency serving requirements.
- **Buyers and merchants use different words for the same product.** — *Root cause:* Vocabulary mismatch limits lexical matching.
- **Search and recommendation used separate formulations.** — *Root cause:* Task-specific models and training objectives.

## How they fixed it

- **Represent each product as a short semantic ID from quantized content embeddings.** — Search and recommendation share one generation task and representation.
- **Jointly pre-train SID-LLM on catalog and behavioral data.** — Both tasks use a shared representation and training objective.
- **Apply reinforcement learning to improve judged search relevance.** — Authors report further improvement in judged relevance.
- **Distill task-specific experts into the unified model.** — Recommendation quality improved over joint supervised fine-tuning without a statistically detected loss in search quality.
- **Pair multi-token prediction with a lightweight ranker for serving.** — Retrieval quality improved over the autoregressive baseline while latency fell.

## Measured outcomes and stack

- **Stack:** models=SID-LLM | orchestration/RAG=semantic-ID generation, constrained decoding, multi-token prediction, lightweight ranker | enterprise=Shopify search stack, Shopify recommendation stack, Shop App, Catalog API

## Playbook steps

- Tokenize products into short semantic IDs from content embeddings.
- Jointly pre-train one model on catalog and behavioral data for search and recommendation.
- Use constrained decoding to generate candidate IDs and resolve them to eligible products.
- Apply reinforcement learning for search relevance and distill task experts for recommendation.
- Serve with multi-token prediction plus a lightweight ranker.
- Evaluate as a standalone retriever and inside production stacks with offline tests and online A/B tests.
- **Trap / anti-pattern:** Do not rely only on lexical matching when buyers and merchants use different terms.
- **Trap / anti-pattern:** Do not assume joint training alone matches task-specific experts; test distillation.
- **Ask on scoping call:** What catalog size and latency budget must the retriever meet?
- **Ask on scoping call:** Can search and recommendation share product representations?
- **Ask on scoping call:** What offline and online metrics prove relevance gains?

## Key takeaways

- Semantic-ID generation can unify search and recommendation in one model.

- Distillation from task experts can recover task-specific quality in a unified student.

- Multi-token prediction plus a lightweight ranker can cut latency without losing retrieval quality.

## Evidence

**T5** — ArXiv preprint by named Shopify authors; no peer review or numeric results in excerpt.

## Source

[Juhana Kangaspunta, Khalil Hajji, Darshan Fofadiya, Kyumin Park, Michael Garner, Anthony Maltsev, Ryan Synk, José Sepúlveda, Joshua Crisologo, Shuying Sun, Akshay Soni](https://arxiv.org/abs/2611.08804) · Shopify · 2026-11-05
