---
id: "evaluation-driven-customer-support-ai-agents-at-nubank"
title: "Evaluation-Driven Customer Support AI Agents at Nubank"
author: "Aman Gupta, Kevin Rossell, Edesio Alcobaça, and others"
organization: "Nubank"
date: "2026-08-08"
url: "https://arxiv.org/abs/2606.08867"
source_type: "research-paper"
industries: ["financial-services"]
problem_types: ["evaluation-measurement", "llm-as-judge-bias", "user-adoption-change-mgmt"]
software_types: ["customer-support-automation", "llm-evaluation-harness"]
platforms_used: ["langgraph", "dspy"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "Nubank built customer support agents for more than 100 million users. The team used structured context engineering, human-in-the-loop prompt iteration, and LLM judge evaluation. Five production agents covered card delivery, debt management, credit-limit support, card management, and product explanation."
key_takeaways: ["Evaluation-pipeline quality directly determines iteration velocity.", "Offline eval scores predicted online business metrics in the reported deployments.", "AI satisfaction reached within a few percentage points of expert human agents on most use cases."]
evidence_tier: "T2"
evidence_note: "Named Nubank authors report first-hand production deployments."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected evaluation, context, training, and online measurement to work in isolation. In practice, those pillars created blind spots that only appeared after deployment."
---

## Context

Nubank built customer support agents for more than 100 million users. The team used structured context engineering, human-in-the-loop prompt iteration, and LLM judge evaluation. Five production agents covered card delivery, debt management, credit-limit support, card management, and product explanation.



- **Other tools mentioned:** GEPA

## What went wrong

- **Evaluation, context, training, and online measurement were developed in isolation.** — *Root cause:* Separate pillars created blind spots that surfaced after deployment.
- **LLM judge consistency required control.** — *Root cause:* Judge outputs needed measured inter-rater agreement and optimization.
- **Product Explainer self-service rate dipped slightly.** — *Root cause:* Transient LLM request failures.

## How they fixed it

- **Built a unified eval-driven framework linking offline development to online impact.** — Offline simulation metrics correlated strongly with online outcomes.
- **Used systematic human-in-the-loop prompt iteration.** — Iteration velocity depended on evaluation-pipeline quality.
- **Used rigorous LLM judge evaluation with inter-rater agreement and GEPA-optimization.** — The method improved judge consistency.

## Measured outcomes and stack

- **Card-delivery AI transactional Net Promoter Score gain**: +37 percentage points *(first-hand)*
- **Card-delivery self-service rate gain**: +29 percentage points *(first-hand)*
- **Debt management AI tNPS gain**: +40 p.p. *(first-hand)*
- **Card management AI tNPS gain**: +38.3 p.p. *(first-hand)*
- **Card-delivery gap vs expert human-agent tNPS**: 10 p.p. lower *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=ReACT agent paradigm, Structured context engineering, LLM judge evaluation | enterprise=n/a

## Playbook steps

- Define structured context for each support domain.
- Run human-in-the-loop prompt iteration.
- Measure LLM judge inter-rater agreement.
- Optimize judge consistency with GEPA.
- Validate offline simulation against online A/B tests.
- Deploy and feed online metrics into the next iteration.
- **Trap / anti-pattern:** Build evaluation, context, training, and online measurement in isolation.
- **Trap / anti-pattern:** Trust LLM judges without inter-rater agreement checks.
- **Trap / anti-pattern:** Assume offline gains predict production impact without A/B validation.
- **Ask on scoping call:** Which support domains have measurable tNPS and self-service baselines?
- **Ask on scoping call:** What offline simulation metrics correlate with online outcomes?
- **Ask on scoping call:** What human review capacity exists for prompt iteration?
- **Ask on scoping call:** What judge agreement threshold blocks promotion?

## Key takeaways

- Evaluation-pipeline quality directly determines iteration velocity.

- Offline eval scores predicted online business metrics in the reported deployments.

- AI satisfaction reached within a few percentage points of expert human agents on most use cases.

## Evidence

**T2** — Named Nubank authors report first-hand production deployments.

## Source

[Aman Gupta, Kevin Rossell, Edesio Alcobaça, and others](https://arxiv.org/abs/2606.08867) · Nubank · 2026-08-08
