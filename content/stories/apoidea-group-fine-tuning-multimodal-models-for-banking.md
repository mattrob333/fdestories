---
id: "apoidea-group-fine-tuning-multimodal-models-for-banking"
title: "Fine-tuning a vision-language model for banking table extraction at Apoidea Group"
author: "ZenML LLMOps Database"
organization: "Apoidea Group"
date: "unknown"
url: "https://www.zenml.io/llmops-database/fine-tuning-multimodal-models-for-banking-document-processing"
source_type: "case-study"
industries: ["financial-services"]
problem_types: ["unstructured-documents", "model-capability-gaps", "data-quality-silos"]
software_types: ["document-extraction-idp", "fine-tuning-mlops"]
platforms_used: ["vllm"]
engagement_phases: ["data-integration", "evaluation-hardening", "production-rollout"]
summary: "Apoidea Group fine-tuned Qwen2-VL-7B-Instruct for table structure recognition in banking documents. The reported TEDS score rose from 23.4 to 81.1 on the FinTabNet dataset."
key_takeaways: ["Benchmark the untuned model on real table structure before choosing it.", "Domain data gave a 5-point TEDS gain using 10% of the data volume of general sets.", "Compare a small tuned model with larger hosted models on the same metric."]
evidence_tier: "T5"
evidence_note: "A third-party database summary of a vendor and AWS collaboration. Benchmark results use public annual report tables and the ROI and time savings are claims."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Apoidea Group is a Hong Kong fintech software vendor whose SuperAcc product processes bank statements, financial statements and KYC documents. The case study says it is deployed with more than 10 financial services clients. The work with AWS focused on recognizing table structure, including merged cells and hierarchical headers.

## What went wrong

Bank statement layouts differ across institutions, and scans are often blurry, faded or misaligned, which challenges OCR. Traditional pipelines chain separate models for layout, entities and table structure, which adds complexity and compounds errors between stages. The untuned Qwen2-VL-7B-Instruct model scored only 23.4 TEDS and 25.3 on the structure-only TEDS-S measure on FinTabNet.

## How they fixed it

The team fine-tuned the model with LLaMA-Factory on Amazon SageMaker HyperPod using QLoRA and data parallel training, with images as input and HTML tables as output. The tuned model reached 81.1 TEDS and 89.7 TEDS-S. Claude 3 Haiku scored 69.9 TEDS and Claude 3.5 Sonnet 86.4, so the tuned model surpassed the first and approached the second. Production inference uses 4-bit quantization served by vLLM behind REST APIs. The case study reports financial spreading time falling from 4 to 6 hours to 10 minutes.

## Key takeaways

- Benchmark the untuned model on real table structure before choosing it.
- Domain data gave a 5-point TEDS gain using 10% of the data volume of general sets.
- Compare a small tuned model with larger hosted models on the same metric.

## Evidence

**T5** — A third-party database summary of a vendor and AWS collaboration. Benchmark results use public annual report tables and the ROI and time savings are claims.

## Source

[ZenML LLMOps Database](https://www.zenml.io/llmops-database/fine-tuning-multimodal-models-for-banking-document-processing) · Apoidea Group · unknown
