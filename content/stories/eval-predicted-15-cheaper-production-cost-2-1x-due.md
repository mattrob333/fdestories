---
id: "eval-predicted-15-cheaper-production-cost-2-1x-due"
title: "Eval predicted 15% cheaper; production cost 2.1x due to cache misses"
author: "Shahriar Tajbakhsh"
organization: "Metaview Labs"
date: "unknown"
url: "https://fillmore.ai/blog/eval-vs-prod"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["latency-cost", "evaluation-measurement"]
software_types: ["recruiting-conversational-ai", "llm-evaluation-harness", "model-routing"]
platforms_used: []
engagement_phases: ["evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "The team moved triage tasks to a newer model after a blind eval showed equal quality and about 15% lower cost per task. Production cost rose to 2.1 times the previous level because the new endpoint cached far fewer input tokens and sessions carried larger context. The team rolled back within an hour and now watches live cache hit rate, context per call, round trips, and cost per session before wider rollout."
key_takeaways: ["Quality is a model property; cache behavior is an endpoint-under-load property.", "Agent cost depends on round trips, context size, and cache-read rate.", "An eval earns the right to run a live experiment; the first hour of traffic decides.", "Compare dollars or per-session cost, never raw token volume."]
evidence_tier: "T2"
evidence_note: "First-hand account from the team that ran the model change and rollback."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected a cheaper per-token price and equal eval quality to mean lower production cost. Production showed 77% cache hits instead of 95 to 97%, and about 1.8 times the context, so cost rose sharply."
---

## Context

The team moved triage tasks to a newer model after a blind eval showed equal quality and about 15% lower cost per task. Production cost rose to 2.1 times the previous level because the new endpoint cached far fewer input tokens and sessions carried larger context. The team rolled back within an hour and now watches live cache hit rate, context per call, round trips, and cost per session before wider rollout.

## What went wrong

- **New model endpoint cached poorly in production.** — *Root cause:* Cache behavior depends on endpoint routing, replicas, prefix lifetime, and competing load, not on model weights alone.
- **Production context was larger than eval cases showed.** — *Root cause:* Eval ran each frozen case once; real sessions accumulate context through tool results and retries.
- **Offline eval could not predict endpoint cache-read cost.** — *Root cause:* Eval sent a few dozen sessions to a quiet endpoint, unlike production load.

## How they fixed it

- **Rolled triage back to the previous model within an hour using a single setting.** — Live per-session metrics showed the problem quickly and rollback required one value change. Trade-off: Gave up the expected eval saving until endpoint behavior could be verified live.
- **Kept the newer model available only for tasks that request it by name.** — Prevented the poorly caching endpoint from becoming the default for triage. Trade-off: Reduced automatic use of the newer model.
- **Changed rollout criteria to watch cache hit rate, context per call, round trips, and cost per session on live traffic.** — These four queries exposed the cost problem in under an hour. Trade-off: Added a production observation step after eval approval.
- **Attributed cost by the endpoint that actually served each call, not the task name.** — Fallbacks would otherwise hide which endpoint drove cost. Trade-off: Required call-level attribution when sessions can fall back to another model.

## Measured outcomes and stack

- **Triage cost per session**: $0.73 → $1.56 *(first-hand)*
- **Prompt cache hit rate on new endpoint**: 95 to 97% → 77% *(first-hand)*
- **Context size in production sessions**: baseline → about 1.8 times *(first-hand)*
- **Cost per session-hour after default model change**: baseline → 36% drop *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=Blind evaluation harness with frozen production cases and cross-family judges | enterprise=n/a

## Playbook steps

- Freeze real production cases and run candidate models with the real system prompt and skills.
- Score anonymized results with judges from different model families.
- Record eval cost per task, but treat it as a quiet-endpoint estimate.
- Roll out to one task type first.
- Watch cache hit rate, context per call, round trips, and cost per session against the prior day.
- Keep rollback to one setting change.
- **Trap / anti-pattern:** Trusting list price as a production cost prediction.
- **Trap / anti-pattern:** Comparing raw token volume across models with different tokenizers.
- **Trap / anti-pattern:** Assuming an eval pass proves endpoint cache behavior under load.
- **Trap / anti-pattern:** Making a model the default without a one-change rollback path.
- **Ask on scoping call:** Which task type will be the first live canary?
- **Ask on scoping call:** What cache hit rate and cost per session trigger rollback?
- **Ask on scoping call:** Can cost be attributed by serving endpoint when fallback occurs?
- **Ask on scoping call:** How will context growth over long sessions be measured live?

## Key takeaways

- Quality is a model property; cache behavior is an endpoint-under-load property.

- Agent cost depends on round trips, context size, and cache-read rate.

- An eval earns the right to run a live experiment; the first hour of traffic decides.

- Compare dollars or per-session cost, never raw token volume.

## Evidence

**T2** — First-hand account from the team that ran the model change and rollback.

## Source

[Shahriar Tajbakhsh](https://fillmore.ai/blog/eval-vs-prod) · Metaview Labs · unknown
