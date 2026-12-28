---
id: "on-prem-llm-deployment-for-air-gapped-federal-environments"
title: "On-Prem LLM Deployment for Air-Gapped Federal Environments"
author: "Bo Peng"
organization: "Precision Federal"
date: "2026-01-18"
url: "https://precisionfederal.com/insights/on-prem-llm-deployment-air-gapped"
source_type: "engineering-blog"
industries: ["defense-gov"]
problem_types: ["legacy-integration", "production-monitoring-drift", "security-compliance-rbac", "latency-cost", "model-governance-mrm"]
software_types: ["copilot-assistant", "llm-evaluation-harness"]
platforms_used: ["vllm", "elasticsearch", "datadog", "openai", "huggingface", "kubernetes"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "The post describes a reference design for LLM serving inside disconnected federal enclaves. It covers open-weight model choice, GPU sizing, signed cross-domain update bundles, and in-enclave observability. It lists failure modes from CUDA mismatch, tokenizer drift, and KV cache exhaustion."
key_takeaways: ["The update pipeline is the most important deliverable, not the first model install.", "Llama 3.1 70B or Mixtral 8x22B is presented as the baseline; 405B needs 8x H100 or 4x H200.", "In-enclave Prometheus, Grafana, OpenTelemetry, and eval-as-monitoring replace outbound telemetry.", "Every inference request needs identity, timestamp, classification, and input/output hash in an audit store."]
evidence_tier: "T4"
evidence_note: "Named author at vendor site; no independent verification stated."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected cloud patterns to transfer to air-gapped networks. In reality, no vendor API, automatic update, outbound telemetry, or dynamic scaling exists, so each decision must be made once and updated through a deliberate cross-domain process."
---

## Context

The post describes a reference design for LLM serving inside disconnected federal enclaves. It covers open-weight model choice, GPU sizing, signed cross-domain update bundles, and in-enclave observability. It lists failure modes from CUDA mismatch, tokenizer drift, and KV cache exhaustion.

- **Other tools mentioned:** Llama 3.1, Llama 3.3, Mixtral 8x22B, Qwen 2.5, DeepSeek V3, DeepSeek R1, Phi-4, Gemma 2, TensorRT-LLM, Prometheus

## What went wrong

- **H100 MIG misconfiguration left a subset of the GPU unusable.** — *Root cause:* MIG slices configured for a prior workload.
- **TensorRT-LLM engines would not load after transfer.** — *Root cause:* Bundle built against CUDA 12.4; high-side hosts pinned to 12.2.
- **Context overflow in production after model update.** — *Root cause:* New model version shipped a tokenizer change; downstream RAG chunking assumed old tokens.
- **Latency spiked and requests were dropped.** — *Root cause:* Production prompt length exceeded sizing assumptions; KV cache exhausted.
- **AWQ 4-bit lost quality on structured-extraction tasks.** — *Root cause:* Quantization quality collapse on narrow tasks; aggregate eval missed it.

## How to respond

- **Build a signed install bundle with weights, wheel files, container image, eval harness, and signed manifest.** — Verification on the high side re-computes every hash, validates the signature, and runs the eval set before promotion. Trade-off: Requires low-side staging, malware scan, and high-side hash and signature verification.
- **Run Prometheus and Grafana in-enclave for serving metrics.** — vLLM and TensorRT-LLM expose Prometheus endpoints for latency, queue depth, KV cache, and GPU use. Trade-off: No outbound telemetry to SaaS tools.
- **Run eval harness on a cadence and alert on regression.** — Eval-as-monitoring provides early warning for model-serving drift in a disconnected environment. Trade-off: Requires maintaining a local eval set and champion comparison.
- **Promote through staging, then canary, then full production with a documented rollback plan.** — High-side verify and eval steps gate promotion. Trade-off: Slower rollout than cloud continuous deployment.

## Measured outcomes and stack

- **Llama 3.1 70B bf16 throughput**: 1500-3000 tok/s (batched) *(vendor-claimed)*
- **Llama 3.1 70B AWQ 4-bit GPU memory**: ~140 GB → ~40 GB *(vendor-claimed)*
- **Llama 3.1 405B bf16 GPU memory**: ~810 GB *(vendor-claimed)*
- **Mixtral 8x22B parameters activated per token**: ~39B *(vendor-claimed)*
- **Stack:** models=Llama 3.1 8B, Llama 3.1 70B, Llama 3.1 405B, Mixtral 8x22B, Qwen 2.5, Phi-4 | orchestration/RAG=vLLM, TensorRT-LLM, Secure API Gateway, Prompt Audit Log | enterprise=SIEM, PKI or CAC auth, Internal artifact registry

## Playbook steps

- Select an open-weight model that fits enclave hardware and license policy.
- Size GPUs using worst-case context length, not average prompt length.
- Pull weights on the low side, hash them, and log source provenance.
- Scan the bundle for malware and verify supply-chain provenance.
- Assemble and sign the full install bundle with a manifest.
- Transfer via approved media or cross-domain solution and log receipt.
- **Trap / anti-pattern:** Assume cloud patterns transfer to air-gapped networks.
- **Trap / anti-pattern:** Use hosted frontier models in a disconnected enclave.
- **Trap / anti-pattern:** Ship traces or metrics to outbound SaaS telemetry.
- **Trap / anti-pattern:** Build bundles against a CUDA version not pinned on high-side hosts.
- **Trap / anti-pattern:** Assume tokenizer stays stable across model versions.
- **Ask on scoping call:** Which enclave class applies: SIPR, JWICS, isolated research, or OCONUS?
- **Ask on scoping call:** What GPU memory and count are available for serving?
- **Ask on scoping call:** What is the foreign-weights policy for model selection?
- **Ask on scoping call:** What approved cross-domain transfer path exists?
- **Ask on scoping call:** What worst-case context length must the serving config support?

## Key takeaways

- The update pipeline is the most important deliverable, not the first model install.

- Llama 3.1 70B or Mixtral 8x22B is presented as the baseline; 405B needs 8x H100 or 4x H200.

- In-enclave Prometheus, Grafana, OpenTelemetry, and eval-as-monitoring replace outbound telemetry.

- Every inference request needs identity, timestamp, classification, and input/output hash in an audit store.

## Evidence

**T4** — Named author at vendor site; no independent verification stated.

## Source

[Bo Peng](https://precisionfederal.com/insights/on-prem-llm-deployment-air-gapped) · Precision Federal · 2026-01-18
