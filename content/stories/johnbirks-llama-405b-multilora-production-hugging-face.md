---
id: "johnbirks-llama-405b-multilora-production-hugging-face"
title: "Serving seven Llama adapters on one GPU node"
author: "John Birks"
organization: "Independent Engineering"
date: "unknown"
url: "https://huggingface.co/JohnBirks/llama-405b-multilora-production"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["latency-cost"]
software_types: ["fine-tuning-mlops"]
platforms_used: ["huggingface", "vllm"]
engagement_phases: ["prototype-poc"]
summary: "A Hugging Face model card documents a single-node deployment of seven specialized adapters on Meta’s Llama 3.1 405B Instruct."
key_takeaways: ["Measure adapter switching with the complete resident set.", "Retest domain quality when serving quantization changes."]
evidence_tier: "T2"
evidence_note: "The self-published model card describes one hardware configuration and internal workloads. Its narrow domain comparison used a model judge."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

A Hugging Face model card documents a single-node deployment of seven specialized adapters on Meta’s Llama 3.1 405B Instruct. All adapters shared one base model in vLLM. The author describes an internal production workload for a private pre-launch platform.

## What went wrong

The deployment had to fit the base model and multiple adapters into the memory of eight A100 GPUs on one node. Loading a model on demand would have introduced a delay for users switching tasks. Training and serving also had different constraints, including fitting the base during adapter training and achieving sufficient output throughput after deployment.

## How they fixed it

The author loaded the base with on-the-fly NF4 quantization and trained the adapters sequentially. For serving, vLLM kept all seven adapters resident with one base. The author reports switching in under 200 milliseconds and a five- to sevenfold throughput increase after migrating serving to AWQ-int4 with Marlin kernels. The existing adapters were reused following the quantization change.

## Key takeaways

- Measure adapter switching with the complete resident set.
- Retest domain quality when serving quantization changes.

## Evidence

**T2**. The self-published model card describes one hardware configuration and internal workloads. Its narrow domain comparison used a model judge.

## Source

[John Birks](https://huggingface.co/JohnBirks/llama-405b-multilora-production) · Independent Engineering · unknown
