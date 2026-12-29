---
id: "microservice-architecture-for-ocr-and-llm-document"
title: "Microservice Architecture for OCR and LLM Document Pipelines in Production"
author: "Yao Fehlis"
organization: "Independent Research"
date: "2026-05-12"
url: "https://arxiv.org/html/2605.18818"
source_type: "research-paper"
industries: ["horizontal-enterprise"]
problem_types: ["unstructured-documents", "latency-cost", "workflow-orchestration"]
software_types: ["document-extraction-idp"]
platforms_used: ["kubernetes", "anthropic-claude", "azure", "aws-textract"]
engagement_phases: ["prototype-poc", "data-integration", "evaluation-hardening", "production-rollout"]
summary: "The paper describes three microservices for classification, OCR, and LLM field extraction. It separates GPU-bound inference from CPU-bound orchestration. It uses asynchronous processing and message queues for work distribution."
key_takeaways: ["Separate inference from orchestration to scale GPU capacity independently.", "Profile OCR first. It dominated latency in this deployment.", "Treat GPU capacity, not worker count, as the concurrency limit."]
evidence_tier: "T2"
evidence_note: "Named authors report first-hand production deployment experience."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected language-model parsing to dominate latency and worker count to set concurrency. Batch profiling showed OCR dominated latency and shared GPU capacity set saturation."
---

## Context

The paper describes three microservices for classification, OCR, and LLM field extraction. It separates GPU-bound inference from CPU-bound orchestration. It uses asynchronous processing and message queues for work distribution.



- **Other tools mentioned:** DocTR, PaddleOCR, Tesseract, LayoutLM, Donut, Pix2Struct

## What went wrong

- **OCR dominated end-to-end latency, not language-model parsing.** — *Root cause:* Batch profiling identified OCR as the bottleneck in the pipeline.
- **System saturated at concurrency set by shared GPU-inference capacity.** — *Root cause:* Inference Service or downstream APIs saturated as worker concurrency increased.
- **Documents arrived in heterogeneous formats and required normalization.** — *Root cause:* Inputs included multi-page TIFFs, scanned PDFs, and photographs.

## How they fixed it

- **Separated GPU-bound inference from CPU-bound orchestration into distinct services.** — GPU capacity could be provisioned based on inference demand, not worker count. Trade-off: Requires independent scaling and API coordination between services.
- **Used asynchronous processing and vertical concurrency within each worker pod.** — One task could progress while another waited on inference or I/O. Trade-off: Concurrency equals pods multiplied by tasks per pod.
- **Used hybrid classification to route documents to the correct extraction pipeline.** — Classification routed each document before OCR and extraction. Trade-off: Balances cost and accuracy rather than using a single classifier.

## Measured outcomes and stack

- **Cost per page**: $0.01 per page → $0.001 per page *(first-hand)*
- **Accuracy**: 96% *(first-hand)*
- **Throughput**: thousands of multi-page documents per hour *(first-hand)*
- **Concurrent processing slots**: 25 with 5 worker pods at 5 tasks per pod *(first-hand)*
- **Stack:** models=DocTR, vision-language models, large language models | orchestration/RAG=three microservices, message queue-based work distribution, asynchronous processing, hybrid classification | enterprise=Kubernetes, object storage

## Playbook steps

- Decompose the pipeline into classification, OCR, text stitching, and LLM field extraction services.
- Isolate GPU-bound inference behind a REST API.
- Distribute work with a message queue and store documents in object storage.
- Use asynchronous processing for I/O-bound operations.
- Profile batches to find latency and saturation limits before scaling workers.
- **Trap / anti-pattern:** Assume LLM parsing dominates latency without profiling OCR.
- **Trap / anti-pattern:** Scale worker pods without checking shared GPU-inference capacity.
- **Trap / anti-pattern:** Build a monolith that couples GPU inference to CPU orchestration.
- **Ask on scoping call:** What document formats and page counts must the pipeline handle?
- **Ask on scoping call:** What GPU capacity is available for OCR and vision-language inference?
- **Ask on scoping call:** What accuracy and cost per page targets apply?
- **Ask on scoping call:** Must processing stay inside a secure cloud enclave or on-premise platform?

## Key takeaways

- Separate inference from orchestration to scale GPU capacity independently.

- Profile OCR first. It dominated latency in this deployment.

- Treat GPU capacity, not worker count, as the concurrency limit.

## Evidence

**T2** — Named authors report first-hand production deployment experience.

## Source

[Yao Fehlis](https://arxiv.org/html/2605.18818) · Independent Research · 2026-05-12
