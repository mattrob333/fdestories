---
id: "stripe-ai-security-agents-threat-modeling-and-routing"
title: "Stripe AI Security Agents: Threat Modeling and Routing Guardrails"
author: "Jeffrey Zhang, Siddh Shah"
organization: "thecyberarchive.com"
date: "2026-04-03"
url: "https://thecyberarchive.com/talks/ai-security-agents-production-stripe-guardrails-playbook/"
source_type: "engineering-blog"
industries: ["financial-services"]
problem_types: ["hallucination-reliability", "evaluation-measurement", "agent-excessive-agency", "latency-cost", "workflow-orchestration"]
software_types: ["agentic-workflow", "llm-evaluation-harness", "agent-security-guardrails"]
platforms_used: ["stripe", "slack"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "Stripe built two production security agents. One handled threat modeling as an async sequential pipeline. The other handled security routing as a fast conversational agent. The team gated changes with a human-anchored LLM-as-judge eval pipeline."
key_takeaways: ["Async design favors accuracy. Conversational design favors latency.", "Sequential pipelines suit consequential security decisions.", "Prune tools against a golden set to find the minimum viable set.", "Eval gates prevent prompt and architecture regressions."]
evidence_tier: "T2"
evidence_note: "Named Stripe presenters described in a talk deep dive."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected a single agent pattern could fit both tasks. In reality, threat modeling needed slow, structured depth, while routing needed fast, open-ended answers."
---

## Context

Stripe built two production security agents. One handled threat modeling as an async sequential pipeline. The other handled security routing as a fast conversational agent. The team gated changes with a human-anchored LLM-as-judge eval pipeline.

## What went wrong

- **Backlog of hundreds of threat modeling tickets and routing requests.** — *Root cause:* Security team scale did not match ticket volume.
- **Threat model scoring by exact match or keywords missed semantic meaning.** — *Root cause:* Threat modeling has no single correct answer.
- **Full orchestrator autonomy caused inconsistent sub-agent invocation.** — *Root cause:* Unbounded agency skipped relevant specialized agents.

## How to respond

- **Used async sequential pipeline for threat modeling and a two-tool conversational structure for routing.** — Architecture matched each task failure mode and latency need. Trade-off: Threat modeling accepted minutes of latency for accuracy.
- **Anchored LLM-as-judge scoring in human judgment and a golden test set.** — Semantic equivalence scoring captured risk meaning better than exact match. Trade-off: Required human labeling to trust judge scores.
- **Pruned routing tools one by one against a golden baseline until accuracy dropped.** — Left a smaller, faster tool set with preserved accuracy. Trade-off: Removed tools that did not improve accuracy.
- **Required eval pipeline passage before merging prompt or architecture changes.** — Caught regressions before production release. Trade-off: Slowed changes with offline gating.

## Measured outcomes and stack

- **Routing agent runtime after tool pruning**: approximately 30 seconds *(first-hand)*
- **Routing agent performance vs Phase 2**: 20x improvement *(first-hand)*
- **Threat modeling accuracy after adding security domains to prompt**: +10% *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=sequential multi-agent pipeline, LLM-as-judge evaluation | enterprise=security review intake form

## Playbook steps

- Decide async vs conversational before coding.
- Build a golden baseline with known correct answers.
- Use bounded sequential orchestration for high-stakes tasks.
- Prune tools one by one and retest accuracy.
- Anchor LLM-as-judge scores in human judgment.
- Gate production changes through the eval pipeline.
- **Trap / anti-pattern:** Giving the orchestrator full autonomy to select sub-agents.
- **Trap / anti-pattern:** Scoring threat models with exact match or keyword matching.
- **Trap / anti-pattern:** Using a one-size-fits-all agent architecture.
- **Trap / anti-pattern:** Trusting LLM-as-judge without human anchoring.
- **Ask on scoping call:** What is the failure mode if the agent is wrong?
- **Ask on scoping call:** What latency is acceptable for this task?
- **Ask on scoping call:** How predictable must the pipeline be?
- **Ask on scoping call:** What accuracy threshold is safe for production?

## Key takeaways

- Async design favors accuracy. Conversational design favors latency.

- Sequential pipelines suit consequential security decisions.

- Prune tools against a golden set to find the minimum viable set.

- Eval gates prevent prompt and architecture regressions.

## Evidence

**T2** — Named Stripe presenters described in a talk deep dive.

## Source

[Jeffrey Zhang, Siddh Shah](https://thecyberarchive.com/talks/ai-security-agents-production-stripe-guardrails-playbook/) · thecyberarchive.com · 2026-04-03
