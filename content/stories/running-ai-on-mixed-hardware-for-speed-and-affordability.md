---
id: "running-ai-on-mixed-hardware-for-speed-and-affordability"
title: "Cache-aware routing lifted inference throughput on a mixed-vendor GPU pool"
author: "Kim Martineau"
organization: "IBM Research"
date: "2026-06-23"
url: "https://research.ibm.com/blog/fast-inference-mixed-gpus"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["latency-cost", "model-routing-cost"]
software_types: ["model-routing", "llm-caching", "fine-tuning-mlops"]
platforms_used: ["vllm", "kubernetes"]
engagement_phases: ["prototype-poc", "evaluation-hardening"]
summary: "IBM Research, Red Hat and NxtGen Cloud Technologies tested llm-d on mixed GPU clusters. Routing requests to the instance holding matching cached prefixes beat round-robin Kubernetes serving on throughput and time to first token."
key_takeaways: ["Round-robin balancing can rebuild the same key-value cache on many nodes.", "On mixed hardware, compare routing policies under rising load, since slower GPUs can drag total output down.", "Splitting prefill and decode across vendors still depends on compatible cache transfer."]
evidence_tier: "T2"
evidence_note: "IBM research blog summarizing the partners' own benchmarks. Savings are a modeled estimate and the text does not describe a production customer rollout."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Kim Martineau reports experiments by IBM Research, Red Hat and India's NxtGen Cloud Technologies on NxtGen's sovereign cloud. Enterprises serving models on owned or leased hardware often want to use GPUs from several vendors, including older ones. The open-source llm-d project orchestrates inference engines such as vLLM and SGLang and was designed, at least in theory, for such clusters.

## What went wrong

In practice, building one serving layer from different GPUs meant reconciling divergent driver stacks and container runtimes and draining in-flight requests without breaking latency objectives. Under a conventional Kubernetes setup, requests were spread round-robin and often landed on instances without the cached prefix, so the key-value cache was recomputed. Balancing evenly also let slower GPUs pull down overall throughput. In a pool of 20 GPU pods from three vendors, the conventional setup peaked at about 9,600 tokens per second under moderate traffic and fell to 7,500 as demand rose.

## How they fixed it

The partners reconfigured llm-d for the mixed cluster. Its router tracks the cache state of each vLLM instance in real time and sends each request to the instance most likely to hold a matching prefix, whatever the accelerator. On the same three-vendor pool it reached 14,200 tokens per second under heavy traffic and cut response times by nearly half a minute. Across the experiments, IBM and Sarvam AI models ran three to five times faster and could serve potentially twice as many users. The researchers estimate savings of up to 5.25 million US dollars a year on average for a Sarvam-30B service with a thousand concurrent users at 3 dollars per GPU hour. Cross-vendor separation of prefill and decode is still planned.

## Key takeaways

- Round-robin balancing can rebuild the same key-value cache on many nodes.
- On mixed hardware, compare routing policies under rising load, since slower GPUs can drag total output down.
- Splitting prefill and decode across vendors still depends on compatible cache transfer.

## Evidence

**T2**: IBM research blog summarizing the partners' own benchmarks. Savings are a modeled estimate and the text does not describe a production customer rollout.

## Source

[Kim Martineau](https://research.ibm.com/blog/fast-inference-mixed-gpus) · IBM Research · 2026-06-23
