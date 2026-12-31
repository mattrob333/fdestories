---
id: "hill-climbing-inkling-2-mini-inference-on-one-rtx-pro-6000"
title: "Tuning Inkling 2 Mini serving on a GPU the published recipes skipped"
author: "Niels Rogge"
organization: "Hugging Face"
date: "2026-11-25"
url: "https://huggingface.co/blog/inkling-2-mini-inference-hillclimb"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["latency-cost", "evaluation-measurement", "legacy-integration"]
software_types: ["fine-tuning-mlops", "code-engineering-ai"]
platforms_used: ["vllm", "huggingface"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "Published serving recipes for Inkling 2 Mini targeted sm100 GPUs, leaving out the RTX PRO 6000. A coding agent ran controlled benchmarks and raised single-user decode from 136 to 190.6 tokens per second, and the winning setup was deployed."
key_takeaways: ["Bracket each candidate setting between control runs.", "Warm up servers before timing prefill.", "Estimate the hardware ceiling to know when flag tuning is finished."]
evidence_tier: "T2"
evidence_note: "First-party engineering report that states a public repository holds logs, scripts and raw measurements. Results apply to one model on one GPU type."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Inkling 2 Mini is a looped mixture-of-experts model with about 26B total parameters. vLLM and SGLang support it on nightly builds, but the published recipes target B200 and GB300 GPUs. The author wanted to serve it quickly on one RTX PRO 6000 96 GB, where kernel compatibility can differ, and gave a coding agent an optimization skill and access to Hugging Face Jobs.

## What went wrong

The existing endpoint configuration used SGLang without speculative decoding and decoded 134 to 139 tokens per second for one user. The DSpark setup in vLLM needed two memory flags to start on 96 GB. Many candidate flags were unsupported, noisy or slower, and one apparent 4% gain failed to reproduce. Measurement also misled: a first 4K prefill read 202 tokens per second instead of about 20K because Triton was compiling kernels during the timed request, and orphaned servers held GPU memory.

## How they fixed it

The protocol changed one variable at a time, bracketed it between controls and logged every run. Switching to vLLM nightly, enabling DSpark with seven drafts and probabilistic sampling, and adding the memory flags raised single-user decode to 190.6 tokens per second (+40%) and eight-user aggregate throughput from about 570 to 716 (+26%) across 46 valid runs. An unmeasured warmup fixed the 4K prefill reading. Greedy outputs matched with and without speculation, needle retrieval passed three of three up to 250K tokens, and the configuration was deployed from a pinned image digest. The estimated bandwidth ceiling showed the result was at about 95% of hardware limits.

## Key takeaways

- Bracket each candidate setting between control runs.
- Warm up servers before timing prefill.
- Estimate the hardware ceiling to know when flag tuning is finished.

## Evidence

**T2** — First-party engineering report that states a public repository holds logs, scripts and raw measurements. Results apply to one model on one GPU type.

## Source

[Niels Rogge](https://huggingface.co/blog/inkling-2-mini-inference-hillclimb) · Hugging Face · 2026-11-25
