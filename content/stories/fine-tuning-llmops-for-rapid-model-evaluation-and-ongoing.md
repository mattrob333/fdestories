---
id: "fine-tuning-llmops-for-rapid-model-evaluation-and-ongoing"
title: "Amdocs automated model evaluation for amAIz"
author: "Liad Levi-Raz"
organization: "NVIDIA"
date: "2025-06-17"
url: "https://developer.nvidia.com/blog/fine-tuning-llmops-for-rapid-model-evaluation-and-ongoing-optimization/"
source_type: "case-study"
industries: ["telecom"]
problem_types: ["evaluation-measurement", "model-governance-mrm"]
software_types: ["fine-tuning-mlops", "llm-evaluation-harness"]
platforms_used: ["git", "kubernetes", "azure"]
engagement_phases: ["evaluation-hardening"]
summary: "Amdocs integrated a GitOps pipeline with amAIz to evaluate and fine-tune candidate models. A vendor case study reports higher task accuracy after telecom-specific fine-tuning."
key_takeaways: ["Compare domain-task accuracy with general-capability regression tests.", "Store model and workflow configuration together so runs can be traced."]
evidence_tier: "T3"
evidence_note: "The NVIDIA vendor case study documents the integration and a model comparison. The reported accuracy numbers appear in the article's generated summary."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Amdocs needed to evaluate newly released models for use in its amAIz GenAI platform. The workflow had to manage configuration, schedule GPU-dependent work, and compare task performance with regression benchmarks. NVIDIA describes the pipeline as an integration into the platform's existing continuous integration and delivery processes.

## What went wrong

The account identifies rapid validation and reproducible evaluation as operational challenges. It describes the work of coordinating fine-tuning, testing subjective model outputs, and linking model artifacts to their configuration and data. It does not describe a production release that failed or cite an incident caused by an earlier process.

## Response and open gaps

Amdocs stored configurations and workflows in Git. A configuration change triggered orchestration with Argo on Kubernetes, including GPU workloads on NVIDIA DGX Cloud. NVIDIA describes data preparation, fine-tuning, evaluation, guardrails, and inference packaging as parts of this workflow. The article's summary reports an increase in task accuracy from 0.74 to 0.83 after LoRA tuning on 50 telecom examples, with regression checks including TriviaQA.

## Key takeaways

- Compare domain-task accuracy with general-capability regression tests.
- Store model and workflow configuration together so runs can be traced.

## Evidence

**T3**. The NVIDIA vendor case study documents the integration and a model comparison. The reported accuracy numbers appear in the article's generated summary.

## Source

[Liad Levi-Raz](https://developer.nvidia.com/blog/fine-tuning-llmops-for-rapid-model-evaluation-and-ongoing-optimization/) · NVIDIA · 2025-06-17
