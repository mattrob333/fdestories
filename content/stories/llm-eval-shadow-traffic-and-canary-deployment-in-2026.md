---
id: "llm-eval-shadow-traffic-and-canary-deployment-in-2026"
title: "LLM Eval: Shadow Traffic and Canary Deployment in 2026"
author: "Rishav Hada"
organization: "futureagi.com"
date: "2026-05-21"
url: "https://futureagi.com/blog/llm-eval-shadow-traffic-canary-2026/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "production-monitoring-drift", "latency-cost"]
software_types: ["llm-evaluation-harness", "model-routing"]
platforms_used: []
engagement_phases: ["evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "Shadow traffic mirrors candidate calls with no user effect. Canary serves a live user slice with rollback. The post separates the two patterns and assigns scoring, cohort selection, promotion, and rollback to the evaluation pipeline and rollout controller."
key_takeaways: ["Shadow answers distribution behavior. Canary answers live user quality.", "Score attachment to routing spans is required for a real gate.", "Canary needs pre-registered rollback, stratification, and a full hold window."]
evidence_tier: "T4"
evidence_note: "Named vendor author at Future AGI; product-specific claims without independent verification."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected offline evals to predict production quality. Real traffic exposed a nine-point function-call drop and a seven-point refusal rise after a 100 percent flip."
---

## Context

Shadow traffic mirrors candidate calls with no user effect. Canary serves a live user slice with rollback. The post separates the two patterns and assigns scoring, cohort selection, promotion, and rollback to the evaluation pipeline and rollout controller.


- **Other tools mentioned:** Agent Command Center, Future AGI

## What went wrong

- **Offline eval set under-represented the real-traffic distribution.** — *Root cause:* Held-out set did not capture the production long tail.
- **100 percent routing flip caused live quality regressions.** — *Root cause:* No per-cohort live monitor and no canary gate.
- **Shadow and canary were confused as the same pattern.** — *Root cause:* Different user visibility and eval questions were not separated.

## How to respond

- **Use shadow or mirror first to score the candidate on real inputs with no user-visible effect.** — It tests distribution behavior before any user sees the candidate. Trade-off: Candidate calls are billed at standard provider rates.
- **Use canary with deterministic hash of user ID, stratified by tenant or feature tag, and a pre-registered rollback rule.** — It gates promotion on live cohort delta against a trailing 7-day production baseline. Trade-off: Requires 24 to 72 hour hold to cover time-of-day and geography spread.
- **Attach eval scores to the same OpenTelemetry span as the routing decision and join by correlation ID.** — Promotion runs on measured delta, not dashboard observation. Trade-off: Requires custom evaluation pipeline work; headers do not implement a promotion gate.

## Measured outcomes and stack

- **Function-call accuracy on billing agent after 100 percent flip**: down nine points *(vendor-claimed)*
- **Refusal rate on support agent after flip**: up seven *(vendor-claimed)*
- **Stack:** models=n/a | orchestration/RAG=Agent Command Center gateway routing, OpenTelemetry spans | enterprise=n/a

## Playbook steps

- Define a shared rubric and score production and candidate outputs the same way.
- Run shadow or mirror on real traffic before live exposure.
- Launch canary on a deterministic, stratified user slice.
- Compute required sample size before launch and hold 24 to 72 hours.
- Attach routing metadata and rubric scores to the same trace span.
- Promote or roll back from the rollout controller using cohort delta.
- **Trap / anti-pattern:** Treating x-agentcc-routing-strategy as a request switch for shadow or canary.
- **Trap / anti-pattern:** Promoting on partial canary signal after a few hours.
- **Trap / anti-pattern:** Assuming the gateway automatically scores shadow results or implements promotion.
- **Trap / anti-pattern:** Using a frozen curated-set number instead of a trailing production baseline.
- **Ask on scoping call:** Is the gateway self-hosted or hosted, and who owns mirror scope?
- **Ask on scoping call:** Which rubric and cohorts will gate promotion?
- **Ask on scoping call:** What sample size and hold period cover the real traffic distribution?

## Key takeaways

- Shadow answers distribution behavior. Canary answers live user quality.

- Score attachment to routing spans is required for a real gate.

- Canary needs pre-registered rollback, stratification, and a full hold window.

## Evidence

**T4** — Named vendor author at Future AGI; product-specific claims without independent verification.

## Source

[Rishav Hada](https://futureagi.com/blog/llm-eval-shadow-traffic-canary-2026/) · futureagi.com · 2026-05-21
