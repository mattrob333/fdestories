---
id: "harness-lm-a-three-phase-training-recipe-for-harnessing"
title: "Bing Ads distills retrieval models for online latency"
author: "Vipul Gupta"
organization: "Microsoft"
date: "unknown"
url: "https://www.microsoft.com/en-us/research/publication/harness-lm-a-three-phase-training-recipe-for-harnessing-slms-in-sponsored-search-retrieval/"
source_type: "research-paper"
industries: ["media-entertainment"]
problem_types: ["latency-cost", "evaluation-measurement"]
software_types: ["fine-tuning-mlops"]
platforms_used: []
engagement_phases: ["evaluation-hardening", "production-rollout"]
summary: "Microsoft trained a compact sponsored search retriever from a larger reference model and measured retrieval precision, online latency and business outcomes."
key_takeaways: ["Evaluate student retrieval precision against the teacher.", "Verify encoder latency and traffic outcomes before judging the production trade-off."]
evidence_tier: "T2"
evidence_note: "Microsoft Research summarizes an arXiv study and reports benchmark and Bing Ads A/B results. The excerpt gives no test duration or traffic split."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Sponsored search retrieval selects candidates for matching ads to a query under tight online response constraints. The Microsoft study compared a compact query encoder with larger embedding models as a quality reference. Its training framework, HARNESS-LM, was designed to retain the larger retriever's precision at a size suitable for the serving environment.

## What went wrong

The larger reference models delivered strong benchmark quality, but the study describes them as impractical to serve in high-throughput, latency-sensitive conditions. A model selected on retrieval quality alone could therefore be unsuitable for the production workload. The comparison needed a measure of how much ranking quality the smaller model retained alongside its serving performance.

## How they fixed it

The team fine-tuned a larger reference retriever, aligned a smaller encoder's query representations to it, then refined the student with contrastive training. The study reports over 98% of the reference retriever's precision across multiple evaluation settings, up to 27 times lower online query-encoder latency and up to 20 times higher throughput on NVIDIA A100 GPUs. A production A/B test of the deployed 190-million-parameter model reported 1% higher revenue, 0.6% more impressions and 0.4% more clicks than the existing retrieval ensemble.

## Key takeaways

- Evaluate student retrieval precision against the teacher.
- Verify encoder latency and traffic outcomes before judging the production trade-off.

## Evidence

**T2**. Microsoft Research summarizes an arXiv study and reports benchmark and Bing Ads A/B results. The excerpt gives no test duration or traffic split.

## Source

[Vipul Gupta](https://www.microsoft.com/en-us/research/publication/harness-lm-a-three-phase-training-recipe-for-harnessing-slms-in-sponsored-search-retrieval/) · Microsoft · unknown
