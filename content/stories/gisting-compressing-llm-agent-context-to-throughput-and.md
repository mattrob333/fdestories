---
id: "gisting-compressing-llm-agent-context-to-throughput-and"
title: "Shopify shortened Sidekick’s GraphQL prompt with learned tokens"
author: "Cody Mazza-Anthony, Paige Vegna"
organization: "Shopify"
date: "2026-08-19"
url: "https://shopify.engineering/gisting"
source_type: "engineering-blog"
industries: ["retail-ecommerce"]
problem_types: ["latency-cost", "model-capability-gaps"]
software_types: ["fine-tuning-mlops", "agentic-workflow"]
platforms_used: ["shopify"]
engagement_phases: ["prototype-poc", "production-rollout"]
summary: "Shopify compressed about 6,000 instruction tokens into about 1,500 learned tokens for its GraphQL agent. The shorter context reduced latency even with prefix caching enabled."
key_takeaways: ["Measure decoding costs even when repeated prompt prefixes come from cache.", "Compare prediction quality at different compression ratios before choosing a serving configuration."]
evidence_tier: "T2"
evidence_note: "At 350 requests per minute, Shopify reports median request latency falling from 6.8 to 4.2 seconds. Median time to first token fell from 438 to 354 milliseconds."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Sidekick’s GraphQL agent needed extensive instructions on every request. Shopify served the model on dedicated hardware, so the amount of work per request affected how many GPUs it needed to support a given volume of merchant traffic. The team already reused the common prompt prefix across requests.

## What went wrong

A cached prompt still consumed memory bandwidth every time the model generated a token. Attention reached back over the entire sequence, including the cached portion. As the sequence grew, each step read more data from GPU memory. The repeated expense became particularly important when serving requests in larger batches.

## How they fixed it

Shopify kept the model weights fixed while training embeddings for special tokens to reproduce the behavior of the original prompt. An automated loop trained and evaluated alternative recipes. Initializing each embedding from the average of its corresponding prompt chunk reduced initial loss. The team served the learned sequence in place of the instructions and retained prefix caching.

## Key takeaways

- Measure decoding costs even when repeated prompt prefixes come from cache.
- Compare prediction quality at different compression ratios before choosing a serving configuration.

## Evidence

**T2** At 350 requests per minute, Shopify reports median request latency falling from 6.8 to 4.2 seconds. Median time to first token fell from 438 to 354 milliseconds.

## Source

[Cody Mazza-Anthony, Paige Vegna](https://shopify.engineering/gisting) · Shopify · 2026-08-19
