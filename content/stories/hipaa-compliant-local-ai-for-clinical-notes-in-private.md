---
id: "hipaa-compliant-local-ai-for-clinical-notes-in-private"
title: "HIPAA-Compliant Local AI for Clinical Notes in Private VPC Enclaves"
author: "Danisur Rahman"
organization: "insight.knetwork.live"
date: "2026-09-28"
url: "https://insight.knetwork.live/hipaa-gdpr-compliant-local-ai-clinical-notes-private-vpc-enclaves"
source_type: "engineering-blog"
industries: ["healthcare"]
problem_types: ["security-compliance-rbac", "latency-cost", "unstructured-documents", "hallucination-reliability", "production-monitoring-drift"]
software_types: ["clinical-workflow-automation", "rag-enterprise-search", "ambient-clinical-documentation"]
platforms_used: ["vllm", "huggingface", "hl7-fhir", "openai", "anthropic-claude", "docker", "qdrant"]
engagement_phases: ["discovery-scoping", "data-integration", "evaluation-hardening", "security-governance"]
summary: "The article describes self-hosted clinical LLMs inside a zero-egress private VPC. It uses Presidio de-identification, confidential GPU compute, and vLLM serving. Quantized models reduce VRAM and latency versus FP16 baselines."
key_takeaways: ["Zero-egress enclaves remove the PHI path to external APIs.", "Presidio plus date shifting reduces identifiers before the model sees data.", "AWQ INT4 cut 70B VRAM from 140 GB to 42 GB in the stated benchmark.", "vLLM batching raised stated concurrency from 16 to 128 notes per GPU."]
evidence_tier: "T4"
evidence_note: "Named author on vendor insight blog; benchmarks presented without independent verification."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected public multi-tenant APIs to be acceptable for clinical notes. In practice, PHI egress, retention, and latency made a local enclave necessary."
---

## Context

The article describes self-hosted clinical LLMs inside a zero-egress private VPC. It uses Presidio de-identification, confidential GPU compute, and vLLM serving. Quantized models reduce VRAM and latency versus FP16 baselines.



- **Other tools mentioned:** Presidio, Triton Inference Server, NVIDIA H100, NVIDIA A100, AMD SEV-SNP, Nitro Enclaves, Llama 3 Med42, BioMistral, Envoy, Next.js

## What went wrong

- **PHI could leak to public multi-tenant APIs through logging, telemetry, or prompt injection.** — *Root cause:* Untrusted network perimeters and third-party retention rights for ePHI.
- **Public API latency and token-metered cost blocked real-time clinician workflows.** — *Root cause:* Variable token latency of 3 to 12 seconds per document and per-token pricing.
- **Unoptimized HuggingFace Python scripts gave low inference throughput.** — *Root cause:* No optimized serving engine or batching.
- **Longitudinal history summarization risked hallucination without source records.** — *Root cause:* LLM alone lacked access to lab panels, surgical notes, and medication histories.

## How to respond

- **Deploy models in a zero-egress private subnet with egress blocked and mTLS 1.3 between EHR gateway and app.** — Removes external IP routing and WAN egress paths for plaintext PHI. Trade-off: Requires private GPU infrastructure and operations.
- **Run Presidio NER and token scrubbing in memory before inference and purge token maps from RAM on completion.** — Sanitized tokens reach the model instead of raw identifiers. Trade-off: Adds a de-identification step before model serving.
- **Shift clinical dates by a deterministic patient-specific offset in [-30, +30] days.** — Preserves temporal relationships while reducing chronological re-identification risk. Trade-off: Absolute dates are no longer shown.
- **Serve quantized models with vLLM PagedAttention and scale batch concurrency from 16 to 128 notes per GPU.** — Higher throughput and lower P99 latency than FP16 serving. Trade-off: Quantization causes a small benchmark drop.
- **Couple the local LLM with an in-enclave vector store over longitudinal EHR records.** — Grounds summaries in lab, surgical, and medication history. Trade-off: Requires encrypted vector storage inside the enclave.

## Measured outcomes and stack

- **Llama-3-70B-AWQ VRAM**: 140 GB (2x A100 80GB) → 42 GB (1x A100 80GB) *(vendor-claimed)*
- **Llama-3-70B-AWQ throughput**: 850 t/s → 1,480 t/s *(vendor-claimed)*
- **Llama-3-70B-AWQ P99 latency**: 1,420 ms → 610 ms *(vendor-claimed)*
- **Llama-3-70B-AWQ Clinical MMLU**: 82.4% → 81.8% *(vendor-claimed)*
- **Batch concurrency per GPU**: 16 → 128 *(vendor-claimed)*
- **Unoptimized HuggingFace throughput**: under 8 requests/second *(vendor-claimed)*
- **Stack:** models=Llama-3-70B-Instruct, Llama-3-70B-AWQ, Llama-3-8B-Clinical, BioMistral-7B-AWQ, Llama 3 Med42, BioMistral | orchestration/RAG=vLLM with PagedAttention, Triton Inference Server, Presidio PHI De-ID Engine, in-enclave vector search for RAG | enterprise=Hospital EHR / PACS, HL7 / FHIR Gateway, Next.js Clinical App, API Gateway (Envoy)

## Playbook steps

- Define a zero-egress private subnet boundary and block NAT egress.
- Route EHR data through an HL7/FHIR gateway with mTLS 1.3.
- De-identify PHI with Presidio in memory before inference.
- Shift dates deterministically per patient to preserve intervals.
- Serve AWQ INT4 or FP8 quantized models with vLLM PagedAttention.
- Add in-enclave RAG over longitudinal EHR records.
- **Trap / anti-pattern:** Sending un-deidentified ePHI to public multi-tenant APIs.
- **Trap / anti-pattern:** Relying on zero-retention clauses alone without egress controls.
- **Trap / anti-pattern:** Running unoptimized HuggingFace scripts in production.
- **Trap / anti-pattern:** Summarizing long histories without retrieval grounding.
- **Ask on scoping call:** Which PHI fields must be de-identified before inference?
- **Ask on scoping call:** Can GPU inference run entirely inside a zero-egress VPC?
- **Ask on scoping call:** What P99 latency does the clinician workflow require?
- **Ask on scoping call:** Which model size fits available GPU VRAM after quantization?

## Key takeaways

- Zero-egress enclaves remove the PHI path to external APIs.

- Presidio plus date shifting reduces identifiers before the model sees data.

- AWQ INT4 cut 70B VRAM from 140 GB to 42 GB in the stated benchmark.

- vLLM batching raised stated concurrency from 16 to 128 notes per GPU.

## Evidence

**T4** — Named author on vendor insight blog; benchmarks presented without independent verification.

## Source

[Danisur Rahman](https://insight.knetwork.live/hipaa-gdpr-compliant-local-ai-clinical-notes-private-vpc-enclaves) · insight.knetwork.live · 2026-09-28
