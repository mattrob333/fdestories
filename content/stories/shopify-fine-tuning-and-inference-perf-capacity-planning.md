---
id: "shopify-fine-tuning-and-inference-perf-capacity-planning"
title: "Shopify fine-tuning and inference-perf capacity planning for agentic AI"
author: "Ashok Chandrasekar; Navjot Singh"
organization: "Google; Shopify"
date: "unknown"
url: "https://cdn.sessionize.com/download/ciqkawxe~TYnLvt2gEXav9neXR3KfFi.pdf~from-fine-tuning-to-production_-scaling-agentic-ai-at-shopify-via-inference-perf-kubecon-na-2026.pdf"
source_type: "engineering-blog"
industries: ["retail-ecommerce"]
problem_types: ["evaluation-measurement", "latency-cost", "model-capability-gaps"]
software_types: ["agentic-workflow", "fine-tuning-mlops", "llm-evaluation-harness"]
platforms_used: ["kubernetes", "shopify", "openai", "anthropic-claude", "vllm", "ollama", "huggingface"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "Shopify fine-tuned open models on improved task trajectories to beat frontier baselines on its tasks at lower cost. The team used held-out evaluations, calibrated judges, and production feedback to repeat training and serving iterations. They used inference-perf conversation replay to measure latency and useful throughput before deployment."
key_takeaways: ["Measure quality, latency, and cost per successful task together.", "Replay stateful multi-turn sessions with tool waits before capacity planning.", "Treat benchmark bias as a serving risk, not only an infrastructure issue."]
evidence_tier: "T2"
evidence_note: "Named first-hand speakers from Google and Shopify presented at KubeCon NA 2026."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected fine-tuned open models could beat frontier baselines on Shopify tasks at lower cost. Benchmark results showed measurement bias could corrupt numbers, so they required unbiased clients, standardized workloads, and causal replay before trusting serving decisions."
---

## Context

Shopify fine-tuned open models on improved task trajectories to beat frontier baselines on its tasks at lower cost. The team used held-out evaluations, calibrated judges, and production feedback to repeat training and serving iterations. They used inference-perf conversation replay to measure latency and useful throughput before deployment.



- **Other tools mentioned:** inference-perf, llm-d, GKE, Qwen3.5-0.8B

## What went wrong

- **Benchmark numbers were corrupted by sampling variance, dataset drift, unseeded cache hits, and client/server token drift.** — *Root cause:* Unpinned datasets, unseeded prefixes, temperature differences, and mismatched tokenizers changed load and cache behavior.
- **Multi-turn agentic workloads had growing history, tool waits, and high prefill to decode ratios.** — *Root cause:* Pulse alternated model and tool calls while conversation history grew across turns.

## How they fixed it

- **Used conversation_replay to preserve turn order, growing context, tool waits, and concurrency.** — Replay exercised the full conversation shape instead of isolated single requests. Trade-off: Required version-pinned configuration and measured workload distributions.
- **Sized replicas from measured safe tasks per hour per replica and held the quality bar fixed during tuning.** — Capacity planning used useful throughput, latency SLOs, and cost per completed job. Trade-off: Required controlled experiments and fleet-scale validation.
- **Ran a repeatable benchmark Job that produced a durable report bundle with config, revisions, and telemetry.** — The bundle linked queues, KV cache, preemptions, and GPU activity to each stage. Trade-off: Required synchronized server and GPU telemetry collection.

## Measured outcomes and stack

- **Requests per second, 1 H100 Qwen3.5-0.8B buyer profile**: 1.64 → 3.24 *(vendor-claimed)*
- **Output tokens per second, 1 H100 Qwen3.5-0.8B**: 5,097 → 10,084 *(vendor-claimed)*
- **Benchmark shift from temperature change**: temp=0.0 → temp=0.7 *(first-hand)*
- **Stack:** models=Qwen3.5-0.8B, open models, frontier baselines | orchestration/RAG=inference-perf conversation_replay, llm-d, Kubernetes batch Job benchmark | enterprise=Shopify Pulse

## Playbook steps

- Ship a frontier MVP and collect real failures.
- Build ground truth from product specs and expert labels.
- Calibrate a judge against human judgment.
- Fine-tune open models on improved trajectories.
- Evaluate candidates on held-out task quality, latency, and cost per completed job.
- Replay realistic multi-turn workloads with inference-perf.
- **Trap / anti-pattern:** Trust single-request benchmarks for multi-turn agentic workloads.
- **Trap / anti-pattern:** Use unseeded prefixes and mistake silent cache hits for speed.
- **Trap / anti-pattern:** Use unpinned dataset filtering and compare results across runs.
- **Trap / anti-pattern:** Size GPUs from raw throughput without latency SLOs and quality checks.
- **Ask on scoping call:** What held-out tasks define success for this agent?
- **Ask on scoping call:** What are the input length, output length, turn count, and tool wait distributions?
- **Ask on scoping call:** What TTFT and inter-token latency SLOs must hold at target concurrency?
- **Ask on scoping call:** What is the safe tasks per hour per replica under production-like replay?

## Key takeaways

- Measure quality, latency, and cost per successful task together.

- Replay stateful multi-turn sessions with tool waits before capacity planning.

- Treat benchmark bias as a serving risk, not only an infrastructure issue.

## Evidence

**T2** — Named first-hand speakers from Google and Shopify presented at KubeCon NA 2026.

## Source

[Ashok Chandrasekar; Navjot Singh](https://cdn.sessionize.com/download/ciqkawxe~TYnLvt2gEXav9neXR3KfFi.pdf~from-fine-tuning-to-production_-scaling-agentic-ai-at-shopify-via-inference-perf-kubecon-na-2026.pdf) · Google; Shopify · unknown
