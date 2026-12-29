---
id: "airbnb-dynamic-response-agentic-orchestration-replaces"
title: "Airbnb Dynamic Response: Agentic Orchestration Replaces Monolithic Blending"
author: "Cen (Mia) Zhao et al."
organization: "Airbnb, Inc."
date: "unknown"
url: "https://aclanthology.org/2026.emnlp-industry.153.pdf"
source_type: "research-paper"
industries: ["horizontal-enterprise"]
problem_types: ["hallucination-reliability", "latency-cost", "evaluation-measurement", "handoff-maintainability"]
software_types: ["customer-support-automation", "agentic-workflow"]
platforms_used: ["langchain", "langgraph", "crewai", "vllm", "huggingface"]
engagement_phases: ["data-integration", "evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "Airbnb replaced a single blended responder with Dynamic Response. A large orchestrator plans and calls typed tools. A smaller generator writes the reply from a backend-validated context contract. The system serves millions of conversations per month in 11 languages under a 10-second P90 budget."
key_takeaways: ["Typed selection and action IDs fixed precision and hallucination on replayed turns.", "A bounded orchestrator plus a smaller generator keeps decisions observable.", "Two-stage rollout with fallback separated migration risk.", "Serving changes cut P90 and GPU footprint independently of architecture changes."]
evidence_tier: "T2"
evidence_note: "Named Airbnb authors report first-hand production migration with replay and A/B evidence."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected one blended model to handle routing and wording together. In production, routing and prose failures could not be localized in one generation trace. Separating those roles made failures observable and gateable."
---

## Context

Airbnb replaced a single blended responder with Dynamic Response. A large orchestrator plans and calls typed tools. A smaller generator writes the reply from a backend-validated context contract. The system serves millions of conversations per month in 11 languages under a 10-second P90 budget.



- **Other tools mentioned:** Qwen3-235B-A22B, Qwen3-Next-80B-A3B, FlashInfer, EAGLE-3, H100 GPUs

## What went wrong

- **Wrong entity cards and unsupported action language appeared in one generation trace.** — *Root cause:* Routing, retrieval, action selection, and wording shared one blended model path.
- **Structured-action hallucination occurred in the blended baseline.** — *Root cause:* The model could produce action language without typed action IDs and membership checks.
- **Orchestrator latency threatened the 10-second end-to-end P90 budget.** — *Root cause:* Large-model serving used tensor plus expert parallelism on H100 GPUs.

## How they fixed it

- **Split the system into an orchestrator for decisions and a smaller generator for wording.** — Each orchestration step became a structured, logged event that could be localized and gated. Trade-off: Adds a second model call and requires a stable context contract.
- **Use typed entity selection and typed action IDs with a membership check.** — Selection moved to a precision-first operating point and removed observed structured-action hallucination on replayed turns. Trade-off: Requires backend validation of IDs, reason codes, and source membership before generation.
- **Ship in two stages with fallback to the previous path.** — Stage 1 validated structured routing and a separate generator before Stage 2 enabled tool-mediated retrieval. Trade-off: Stage 1 kept pre-fetched context and did not validate the full tool loop.
- **Switch serving to tensor-parallel-only, enable asynchronous scheduling, and use FlashInfer kernels.** — P90 fell while the GPU footprint shrank by roughly one-third. Trade-off: Serving changes were measured separately from architecture effects.

## Measured outcomes and stack

- **Reservation selector precision and recall on identical replayed turns**: precision 8.3%, recall 75.2% → precision 89.1%, recall 67.3% *(first-hand)*
- **Structured-action hallucination on replayed turns**: 2.14% → 0.0% *(first-hand)*
- **Hard-escalation responses in low-ramp A/B test**: 5.60% → 3.08% *(first-hand)*
- **Soft-escalation responses in low-ramp A/B test**: 9.56% → 2.49% *(first-hand)*
- **Orchestrator P90 latency**: 3.87s → 2.24s *(first-hand)*
- **Estimated annual model-serving cost from self-hosting**: reduced by more than an order of magnitude *(vendor-claimed)*
- **Stack:** models=Qwen3-235B-A22B orchestrator, Qwen3-Next-80B-A3B generator | orchestration/RAG=bounded ReAct loop, max 3 steps, typed tool registry, backend-validated context contract | enterprise=reservation, listing, payment, and account state services, policy and help-center retrieval

## Playbook steps

- Separate routing, action, and escalation decisions from final wording.
- Define typed tools with schema, eligibility, logging fields, and guardrail hooks.
- Validate IDs, reason codes, and source membership in the backend before generation.
- Ship Stage 1 with one orchestrator call over pre-fetched context and a separate generator.
- Ship Stage 2 with the full bounded tool-mediated loop and fallback to the previous path.
- Attribute architecture effects only on identical replayed turns.
- **Trap / anti-pattern:** Do not claim architecture effects when prompts, alignment, and serving changed at the same time.
- **Trap / anti-pattern:** Do not let the generator select a new action, call retrieval, or initiate escalation.
- **Trap / anti-pattern:** Do not rely on constrained decoding alone; routing and prose would still share one trace.
- **Trap / anti-pattern:** Do not enlarge a blended prompt with every capability exposed to the prose path.
- **Ask on scoping call:** Which decisions must stay backend-validated before any wording is generated?
- **Ask on scoping call:** What is the end-to-end P90 budget, including translation?
- **Ask on scoping call:** Can routing and wording be replayed on identical turns for attribution?
- **Ask on scoping call:** What fallback path remains available during each migration stage?

## Key takeaways

- Typed selection and action IDs fixed precision and hallucination on replayed turns.

- A bounded orchestrator plus a smaller generator keeps decisions observable.

- Two-stage rollout with fallback separated migration risk.

- Serving changes cut P90 and GPU footprint independently of architecture changes.

## Evidence

**T2** — Named Airbnb authors report first-hand production migration with replay and A/B evidence.

## Source

[Cen (Mia) Zhao et al.](https://aclanthology.org/2026.emnlp-industry.153.pdf) · Airbnb, Inc. · unknown
