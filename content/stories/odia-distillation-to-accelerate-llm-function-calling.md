---
id: "odia-distillation-to-accelerate-llm-function-calling"
title: "ODIA: Distillation to Accelerate LLM Function Calling in a Music App"
author: "Huixian ZHANG, Jingsheng Yang, Hao Xiang Li, Yuhao He, Franck Gong"
organization: "ByteDance"
date: "2025-07-10"
url: "https://arxiv.org/abs/2507.08877"
source_type: "research-paper"
industries: ["media-entertainment"]
problem_types: ["latency-cost", "model-capability-gaps"]
software_types: ["agentic-workflow", "fine-tuning-mlops"]
platforms_used: []
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "ByteDance deployed ODIA to speed LLM function calling in a music application. The system routes simple queries from production traffic to smaller distilled models. The smaller model handled 60% of traffic with negligible accuracy loss."
key_takeaways: ["Production traffic can identify simple queries for targeted distillation.", "Routing simple queries to smaller models cut median latency by 78% in the reported deployment.", "Continuous trace collection supports model updates with minimal human intervention."]
evidence_tier: "T2"
evidence_note: "Named ByteDance authors report a production deployment; source is an arXiv preprint, not peer-reviewed."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected generic inference speedups to solve function-calling latency. In practice, function calling took 1-2 seconds and reached 2-3 seconds at P90, so they needed query-specific distillation and routing."
---

## Context

ByteDance deployed ODIA to speed LLM function calling in a music application. The system routes simple queries from production traffic to smaller distilled models. The smaller model handled 60% of traffic with negligible accuracy loss.



- **Other tools mentioned:** ODIA

## What went wrong

- **Function calling latency reached 1-2 seconds normally and 2-3 seconds at P90 during peak traffic.** — *Root cause:* Large LLM inference for function selection and parameter generation acted as a black-box intermediate step.
- **Generic acceleration methods such as quantization and optimized serving gave limited gains for function calling.** — *Root cause:* Function calling has task-specific routing and parameter needs, not only token generation speed.

## How they fixed it

- **Automatically identified simple queries from production traffic and distilled knowledge from larger models to smaller ones.** — Simple queries could be handled by smaller models without large accuracy loss. Trade-off: Requires production trace collection and filtering to build training data.
- **Added online routing with an Intent Classification model under 100ms and a Parameter Generation model under 300ms.** — Allowed fast handling of eligible traffic while keeping the large model for other queries. Trade-off: Adds a routing layer and two specialized models to maintain.
- **Built an offline pipeline that joins online traces with business tables, filters function-calling records, and retrains models.** — Enabled improvement with minimal human intervention. Trade-off: Requires continuous data collection and model updating.

## Measured outcomes and stack

- **Expected response latency reduction**: 45% *(first-hand)*
- **Median response latency reduction**: 78% *(first-hand)*
- **Traffic handled by smaller model**: 60% *(first-hand)*
- **Typical function-calling latency before**: 1-2 seconds → n/a *(first-hand)*
- **P90 latency during high traffic before**: 2-3 seconds → n/a *(first-hand)*
- **Stack:** models=Large LLM for function calling, Smaller distilled model, Intent Classification model, Parameter Generation model | orchestration/RAG=Online query routing, Offline training pipeline using production traces | enterprise=Music application tools and APIs

## Playbook steps

- Measure baseline function-calling latency, including P90 during peak traffic.
- Collect production traces and join them with business tables.
- Filter traces to identify simple queries suitable for distillation.
- Distill knowledge from the large model to smaller intent and parameter models.
- Route eligible queries online to the smaller models and keep the large model for the rest.
- Retrain and evaluate models continuously from new production data.
- **Trap / anti-pattern:** Do not assume quantization or generic serving gains will fix function-calling latency.
- **Trap / anti-pattern:** Do not route write-action or complex queries to approximate matching without accuracy checks.
- **Trap / anti-pattern:** Do not rely on a static distilled model without production data refresh.
- **Ask on scoping call:** What share of production function calls are simple and repeatable?
- **Ask on scoping call:** What latency budget applies at P90 during peak traffic?
- **Ask on scoping call:** Can production traces be joined with business data for filtering?
- **Ask on scoping call:** What accuracy loss is acceptable for the smaller model?

## Key takeaways

- Production traffic can identify simple queries for targeted distillation.

- Routing simple queries to smaller models cut median latency by 78% in the reported deployment.

- Continuous trace collection supports model updates with minimal human intervention.

## Evidence

**T2** — Named ByteDance authors report a production deployment; source is an arXiv preprint, not peer-reviewed.

## Source

[Huixian ZHANG, Jingsheng Yang, Hao Xiang Li, Yuhao He, Franck Gong](https://arxiv.org/abs/2507.08877) · ByteDance · 2025-07-10
