---
id: "building-an-ai-platform-sdk-design-model-routing-vector"
title: "Building an AI Platform: SDK Design, Model Routing, Vector Search and Evals"
author: "Suhas Suresha"
organization: "DataTalks.Club"
date: "2026-10-09"
url: "https://exa.ai/library/podcast/gmzkzjzsr74/episode/qjl4yk3259k"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["latency-cost", "evaluation-measurement", "dependency-lock-in", "workflow-orchestration", "production-monitoring-drift"]
software_types: ["agentic-workflow", "model-routing", "llm-evaluation-harness"]
platforms_used: ["anthropic-claude", "mcp", "databricks-lakehouse", "slack", "github", "postgres", "elasticsearch"]
engagement_phases: ["prototype-poc", "data-integration", "evaluation-hardening", "production-rollout"]
summary: "Suhas Suresha describes moving generative AI prototypes to production at Adobe. He states most work was engineering, not model work. He argues a platform should hide scaling, vector database access, model invocation, and guardrails from developers."
key_takeaways: ["Production work is mostly platform engineering, not model prompting.", "Hide scaling, retrieval, model access, and guardrails behind a platform.", "Design failover and rate limits into model routing from the start.", "Measure latency by step before choosing an optimization."]
evidence_tier: "T3"
evidence_note: "Named podcast guest, senior ML engineer at Adobe, speaking first-hand about platform work."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected prototype success to mean production was close. In reality, production required far more engineering for accuracy, state, grounding, and safe tool use."
---

## Context

Suhas Suresha describes moving generative AI prototypes to production at Adobe. He states most work was engineering, not model work. He argues a platform should hide scaling, vector database access, model invocation, and guardrails from developers.

## What went wrong

- **Prototype to production gap** — *Root cause:* Production needed high accuracy, conversation state, grounding in real documents or data, and safe tool use
- **Model provider failure and cost risk** — *Root cause:* A single provider can fail or become expensive at scale
- **Latency optimization without visibility** — *Root cause:* Request time was spread across model, data, and other services without per-step breakdown

## How to respond

- **Build a platform layer for scaling, vector database connection, model service connection, invocation, and guardrails** — Developers no longer handle those concerns directly Trade-off: Platform team must build and maintain shared services
- **Add a model router with failover, provider choice, and rate limits** — A failed request can switch to another provider instead of failing abruptly Trade-off: Router alone is not enough; failure handling must be designed
- **Trace time per request step and aggregate results** — The team can identify whether the bottleneck is the model service or data service Trade-off: Requires instrumentation across services

## Measured outcomes and stack

- **Share of time spent on Gen AI work versus engineering**: 5% or 2% *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=model service, model router, vector database, agentic request flow | enterprise=n/a

## Playbook steps

- Map the agentic request flow first.
- Work backwards to list required platform services.
- Build a model service so developers can choose providers.
- Add failover, rate limits, and guardrails in the platform.
- Trace latency per step and aggregate by service.
- **Trap / anti-pattern:** Treat a successful prototype as production-ready.
- **Trap / anti-pattern:** Rely on a single model vendor without failover.
- **Trap / anti-pattern:** Assume a router alone solves provider failure.
- **Trap / anti-pattern:** Optimize latency without per-step timing data.
- **Ask on scoping call:** Which steps in the agentic request flow must be sequential?
- **Ask on scoping call:** What accuracy and grounding requirements apply in production?
- **Ask on scoping call:** Which model providers are allowed, and what is the failover rule?
- **Ask on scoping call:** What latency target applies, such as P50 under one second?
- **Ask on scoping call:** Which guardrails must the platform enforce for all developers?

## Key takeaways

- Production work is mostly platform engineering, not model prompting.

- Hide scaling, retrieval, model access, and guardrails behind a platform.

- Design failover and rate limits into model routing from the start.

- Measure latency by step before choosing an optimization.

## Evidence

**T3** — Named podcast guest, senior ML engineer at Adobe, speaking first-hand about platform work.

## Source

[Suhas Suresha](https://exa.ai/library/podcast/gmzkzjzsr74/episode/qjl4yk3259k) · DataTalks.Club · 2026-10-09
