---
id: "impel-enhances-automotive-dealership-customer-experience"
title: "Impel moves dealership AI from a per-token provider to a tuned Llama model"
author: "Nicholas Scozzafava, Deepam Mishra, Dmitry Soldatkin, Sam Sudakoff, Vivek Gangasani, Tatia Tsmindashvili, Ana Kolkhidashvili, Guram Dentoshvili, Dachi Choladze"
organization: "Impel"
date: "2025-06-04"
url: "https://aws.amazon.com/blogs/machine-learning/impel-enhances-automotive-dealership-customer-experience-with-fine-tuned-llms-on-amazon-sagemaker/"
source_type: "case-study"
industries: ["retail-ecommerce"]
problem_types: ["latency-cost", "dependency-lock-in", "model-capability-gaps", "evaluation-measurement"]
software_types: ["customer-support-automation", "fine-tuning-mlops"]
platforms_used: []
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "Per-token pricing became too costly and fine-tuning was limited for Impel's Sales AI. Impel deployed a fine-tuned Meta Llama model on Amazon SageMaker AI and reports a 20% accuracy gain."
key_takeaways: ["Check how per-token pricing behaves at projected volume before committing to a provider.", "Grade the incumbent and the replacement model on the same product use cases.", "Validate latency and throughput before moving a self-hosted model into production."]
evidence_tier: "T3"
evidence_note: "A vendor blog co-written by AWS and Impel authors. Accuracy figures come from Impel's own structured human grading."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Impel sells customer lifecycle software to car dealerships. Its Sales AI product answers prospective buyers by email and text, summarizes past engagements, generates follow-ups and personalizes replies. It had been running on a third-party large language model.

## What went wrong

Two pressures pushed Impel to change. The provider charged per token, which became cost-prohibitive as transaction volume grew. Its limits on fine-tuning also stopped Impel from making full use of proprietary interaction data to improve the model. The post also presents in-house processing and lower reliance on external APIs as advantages of moving.

## How they fixed it

Impel fine-tuned a Meta Llama model with LoRA on anonymized customer interaction data, applied AWQ quantization, and served it from SageMaker endpoints using Large Model Inference containers with automatic scaling. Its research team graded use cases from both the incumbent and the tuned model. Reported accuracy moved from 73% to 86% for personalized replies, 70% to 83% for summarization and 59% to 92% for follow-up generation. The team also checked latency and throughput before production. The post does not quantify the cost change.

## Key takeaways

- Check how per-token pricing behaves at projected volume before committing to a provider.
- Grade the incumbent and the replacement model on the same product use cases.
- Validate latency and throughput before moving a self-hosted model into production.

## Evidence

**T3**: A vendor blog co-written by AWS and Impel authors. Accuracy figures come from Impel's own structured human grading.

## Source

[Nicholas Scozzafava, Deepam Mishra, Dmitry Soldatkin, Sam Sudakoff, Vivek Gangasani, Tatia Tsmindashvili, Ana Kolkhidashvili, Guram Dentoshvili, Dachi Choladze](https://aws.amazon.com/blogs/machine-learning/impel-enhances-automotive-dealership-customer-experience-with-fine-tuned-llms-on-amazon-sagemaker/) · Impel · 2025-06-04
