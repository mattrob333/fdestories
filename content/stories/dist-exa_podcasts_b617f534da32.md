---
id: "dist-exa_podcasts_b617f534da32"
title: "Metrics-First Evaluation Framework for LLM Hallucinations"
author: "Vikram Chatterjee, Atendrio Sanyal"
organization: "DeepLearningAI"
date: "2026-11-28"
url: "https://exa.ai/library/podcast/fpmxft7pnhj/episode/3d2zk5skgh0"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["hallucination-reliability", "evaluation-measurement"]
software_types: ["llm-evaluation-harness", "rag-enterprise-search"]
platforms_used: ["openai-gpt-4", "pinecone", "notion-ai"]
engagement_phases: ["evaluation-hardening", "prototype-poc"]
summary: "Guests present a metrics-first approach to evaluate LLM inputs and outputs. They separate output quality, custom business metrics, and hallucination metrics. They also separate RAG workflows from non-RAG workflows, including fine-tuning."
key_takeaways: ["Evaluate inputs and outputs with separate metrics.", "Hallucination measurement depends on whether context is involved.", "Custom metrics are needed for policy and business rules."]
evidence_tier: "T3"
evidence_note: "Named podcast guests from Galileo present evaluation methods."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams often evaluate outputs by manual review or notebooks. The guests state that manual review and spreadsheet experimentation do not scale for LLM applications."
---

## Context

Guests present a metrics-first approach to evaluate LLM inputs and outputs. They separate output quality, custom business metrics, and hallucination metrics. They also separate RAG workflows from non-RAG workflows, including fine-tuning.



- **Other tools mentioned:** Galileo, Guardrails Metrics Store

## What went wrong

- **Output evaluation reduced to eyeballing.** — *Root cause:* No consistent metric for LLM output correctness.
- **Input experimentation done manually in notebooks, Excel, and Notion.** — *Root cause:* No structured experimentation framework for prompts, data, and RAG context.
- **Self-check hallucination detection lacks explainability.** — *Root cause:* Black-box method asks a model whether output is hallucinated without reasons.

## How to respond

- **Use research-backed guardrail metrics for output evaluation.**
- **Split hallucination measurement by context use: RAG versus non-RAG or fine-tuning.**
- **Add custom metrics for policy adherence, compliance, and business rules.**

## Measured outcomes and stack

- No quantified before/after metrics stated in the source excerpt.
- **Stack:** models=GPT-4 | orchestration/RAG=RAG workflows, fine-tuning | enterprise=n/a

## Playbook steps

- Define input metrics for data quality and RAG context quality.
- Define output quality metrics such as tone, PII, toxicity, and bias.
- Define custom metrics for policy and business adherence.
- Select hallucination metrics based on RAG versus non-RAG workflow.
- Run experiments in a structured framework instead of notebooks or spreadsheets.
- **Trap / anti-pattern:** Rely on eyeballing LLM outputs.
- **Trap / anti-pattern:** Experiment with prompts and data in Notion documents or Google Docs.
- **Trap / anti-pattern:** Use a black-box self-check without explainability for corrective action.
- **Ask on scoping call:** Does the workflow use RAG context, fine-tuning, or both?
- **Ask on scoping call:** Which output quality and compliance metrics apply to this product?
- **Ask on scoping call:** What hallucination types must the evaluation detect?

## Key takeaways

- Evaluate inputs and outputs with separate metrics.

- Hallucination measurement depends on whether context is involved.

- Custom metrics are needed for policy and business rules.

## Evidence

**T3** — Named podcast guests from Galileo present evaluation methods.

## Source

[Vikram Chatterjee, Atendrio Sanyal](https://exa.ai/library/podcast/fpmxft7pnhj/episode/3d2zk5skgh0) · DeepLearningAI · 2026-11-28
