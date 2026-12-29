---
id: "orchestrating-local-llms-for-sensitive-data-with-airflow"
title: "Orchestrating local LLMs for sensitive data with Airflow"
author: "Chhayank Jain"
organization: "exA.ai / The Data Flowcast"
date: "2026-10-01"
url: "https://exa.ai/library/podcast/6ks77y5rchd/episode/h6dzyz09hkw"
source_type: "interview-podcast"
industries: ["financial-services", "healthcare"]
problem_types: ["unstructured-documents", "data-quality-silos", "security-compliance-rbac", "workflow-orchestration", "production-monitoring-drift"]
software_types: ["document-extraction-idp", "agentic-workflow", "fine-tuning-mlops"]
platforms_used: ["airflow", "kubernetes", "langgraph", "pydantic-ai", "epic", "mcp", "postgres", "huggingface"]
engagement_phases: ["discovery-scoping", "data-integration", "evaluation-hardening", "security-governance"]
summary: "The guest runs local LLMs for sensitive payments and healthcare data because hosted APIs are off the table for PHI and payment data. Airflow orchestrates ingest, GPU inference, validation, and feature-store load. The model is only one task in a larger pipeline of data, quality, and failure handling."
key_takeaways: ["Orchestration, data quality, and failure design dominate LLM pipeline work.", "Loud failures are retryable. Silent failures need schema and distribution checks.", "Reproducibility requires pinning model, features, temperature, and seed.", "Keep fine-tuning separate from nightly inference DAGs."]
evidence_tier: "T3"
evidence_note: "Named podcast guest, senior ML engineer at Visa, speaking first-hand."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected model logic to dominate the work. In practice, most time went to Airflow DAGs, data quality, and the 39 non-model tasks around it."
---

## Context

The guest runs local LLMs for sensitive payments and healthcare data because hosted APIs are off the table for PHI and payment data. Airflow orchestrates ingest, GPU inference, validation, and feature-store load. The model is only one task in a larger pipeline of data, quality, and failure handling.



- **Other tools mentioned:** ONNX Runtime, Llama 3

## What went wrong

- **Hosted LLM APIs cannot handle PHI and payment data.** — *Root cause:* Sensitive data restrictions require local inference.
- **Silent failures produce clean-looking but wrong output.** — *Root cause:* LLM output can pass basic checks while being incorrect.
- **Loud failures include OOM kills, busy GPUs, and model timeouts.** — *Root cause:* GPU capacity and runtime limits under parallel load.
- **Output drifts when model version, features, or temperature are not pinned.** — *Root cause:* Fast AI-assisted iteration without reproducibility controls.
- **More tasks were scheduled in parallel than GPUs available.** — *Root cause:* Parallel scheduling exceeded GPU capacity.

## How to respond

- **Use a four-stage DAG: ingest and normalize, GPU inference, validation, load to feature store.** — Separates data preparation, inference, and quality gates.
- **Use sensors per site and dependency ordering for multi-site ingest.** — Handles different formats and delivery times across sites.
- **Retry loud failures with exponential backoff and task isolation.** — Airflow treats OOM kills and timeouts as ordinary task failures.
- **Validate silent failures with Pydantic schemas, cross-checks against structured records, and distribution monitoring.** — Catches wrong output that looks structurally clean.
- **Pin model version, features, temperature, and seed on every run.** — Preserves reproducibility and traceability when failures occur.
- **Run LoRA fine-tuning in a separate monthly or quarterly DAG.** — Keeps training separate from nightly inference.

## Measured outcomes and stack

- **Stack:** models=Llama 3 | orchestration/RAG=Airflow DAGs, KubernetesPodOperator, LangGraph, Pydantic schemas | enterprise=Epic, Feature store

## Playbook steps

- Scope local inference first when data includes PHI or payment data.
- Build ingest and normalize stage with per-site sensors.
- Run inference on GPU pods through KubernetesPodOperator.
- Add validation with schemas, structured-record cross-checks, and distribution monitoring.
- Load validated output to the feature store.
- Pin model version, features, temperature, and seed for every run.
- **Trap / anti-pattern:** Treating the model as the whole pipeline.
- **Trap / anti-pattern:** Scheduling more parallel tasks than GPUs available.
- **Trap / anti-pattern:** Relying only on loud failure alerts and missing silent wrong output.
- **Trap / anti-pattern:** Changing model, features, or temperature without pinning versions.
- **Ask on scoping call:** Does the data include PHI, payment data, or other restricted fields?
- **Ask on scoping call:** Can inference run locally, or is a hosted API allowed?
- **Ask on scoping call:** How many sites feed data, and do formats or delivery times differ?
- **Ask on scoping call:** What structured records can validate unstructured LLM output?
- **Ask on scoping call:** How many GPUs are available for parallel inference?

## Key takeaways

- Orchestration, data quality, and failure design dominate LLM pipeline work.

- Loud failures are retryable. Silent failures need schema and distribution checks.

- Reproducibility requires pinning model, features, temperature, and seed.

- Keep fine-tuning separate from nightly inference DAGs.

## Evidence

**T3** — Named podcast guest, senior ML engineer at Visa, speaking first-hand.

## Source

[Chhayank Jain](https://exa.ai/library/podcast/6ks77y5rchd/episode/h6dzyz09hkw) · exA.ai / The Data Flowcast · 2026-10-01
