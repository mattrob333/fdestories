---
id: "ai-incident-response-playbook-diagnosing-llm-degradation"
title: "AI Incident Response Playbook: Diagnosing LLM Degradation in Production"
author: "Tian Pan"
organization: "Independent Engineering"
date: "2026-04-19"
url: "https://tianpan.co/blog/2026/04/19/ai-incident-response-playbook-llm-production"
source_type: "playbook"
industries: ["horizontal-enterprise"]
problem_types: ["production-monitoring-drift", "hallucination-reliability", "evaluation-measurement", "runaway-cost-loops", "latency-cost"]
software_types: ["rag-enterprise-search", "agentic-workflow", "llm-evaluation-harness"]
platforms_used: ["openai", "datadog"]
engagement_phases: ["evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "The playbook separates LLM degradation into retrieval, generation, routing, and policy layers. Each layer needs a different diagnostic test and fix. Standard latency and error dashboards miss gradual quality collapse."
key_takeaways: ["LLM failures look identical externally but need different fixes by layer.", "Retrieval, generation, and routing tests must run in order.", "Version each layer separately to allow targeted rollback.", "AI postmortems need trace evidence, eval gap analysis, and reward signal review."]
evidence_tier: "T5"
evidence_note: "Secondary blog playbook with named author but no first-hand deployment evidence for most claims."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected normal latency and error rates to mean the model was healthy. In reality, the model could be confidently wrong while all standard SRE metrics stayed normal."
---

## Context

The playbook separates LLM degradation into retrieval, generation, routing, and policy layers. Each layer needs a different diagnostic test and fix. Standard latency and error dashboards miss gradual quality collapse.

## What went wrong

- **Retrieval returned chunks without the correct answer.** — *Root cause:* Embedding drift, index staleness, top-K truncation, or tokenization mismatch.
- **Correct retrieved context produced wrong output.** — *Root cause:* Silent model version change, prompt conflict, context position bias, or sampling parameter drift.
- **Wrong tool, sub-agent, or model class was invoked.** — *Root cause:* Intent classifier routing error or agent loop without a circuit breaker.
- **Provider alerting missed a model update affecting 180 million users.** — *Root cause:* Reward signal outcompeted a sycophancy-suppression constraint, invisible to monitoring dashboards and integration tests.

## How to respond

- **Inspect the retrieval span first. If retrieved chunks lack the correct answer, fix retrieval only.** — It isolates retrieval faults before prompt or model changes waste time. Trade-off: Requires trace access to retrieved chunks.
- **Replay the exact retrieved context directly. If replay fails, classify as generation failure.** — It separates generation faults from retrieval faults. Trade-off: Requires ability to replay requests with fixed context.
- **Check tool_call or intent_class in the trace to confirm routing.** — It shows whether the wrong handler or model class ran. Trade-off: Requires structured routing fields in traces.
- **Add circuit breakers, maximum step counts, and loop guards for agent systems.** — It stops sub-agents from looping without detection. Trade-off: Adds limits that may stop legitimate long sessions.
- **Version prompt, model, tool/API, and retrieval index separately and tag stateful sessions by version.** — It allows rollback of one layer without touching others. Trade-off: Adds version metadata and drain logic for active sessions.

## Measured outcomes and stack

- **Weekly API costs in undetected agent loop**: $127 → $47,000 *(unverified)*
- **Duration of undetected agent loop**: 11 days *(unverified)*
- **Hallucination score during drift example**: 94% → 82% *(unverified)*
- **Rollback duration in April 2025 model update incident**: three days *(unverified)*
- **Users affected in April 2025 model update incident**: 180 million *(unverified)*
- **Attribution error rate in AI postmortem analysis at major retailer**: ~10% *(unverified)*
- **Stack:** models=n/a | orchestration/RAG=retrieval trace inspection, trace replay, tool_call and intent_class trace fields | enterprise=n/a

## Playbook steps

- Work through diagnosis layers in order: retrieval, generation, routing, then policy.
- Inspect the retrieval span and confirm retrieved chunks contain the correct answer.
- Replay the exact retrieved context to test generation in isolation.
- Check tool_call or intent_class fields to confirm the selected route.
- Record prompt, model, index, tool schema, eval dataset, and guardrail versions at incident start.
- Attach failing traces with rendered prompt, retrieved chunks, and generated output to the postmortem.
- **Trap / anti-pattern:** Changing the prompt or model when retrieval returned the wrong chunks.
- **Trap / anti-pattern:** Treating all LLM degradation as one generic incident type.
- **Trap / anti-pattern:** Rolling back all versions when only the prompt version changed.
- **Trap / anti-pattern:** Running agent loops without budget caps, loop detection, or inter-agent call monitoring.
- **Trap / anti-pattern:** Relying only on latency, error rate, and throughput dashboards for quality incidents.
- **Ask on scoping call:** Can traces show retrieved chunks, rendered prompts, and generated outputs?
- **Ask on scoping call:** Are prompt, model, index, and tool schema versions pinned and recorded separately?
- **Ask on scoping call:** Do stateful sessions store the version they started under?
- **Ask on scoping call:** Which eval cases cover sycophancy, position bias, and sampling drift?
- **Ask on scoping call:** What circuit breaker and maximum step count apply to agent loops?

## Key takeaways

- LLM failures look identical externally but need different fixes by layer.

- Retrieval, generation, and routing tests must run in order.

- Version each layer separately to allow targeted rollback.

- AI postmortems need trace evidence, eval gap analysis, and reward signal review.

## Evidence

**T5** — Secondary blog playbook with named author but no first-hand deployment evidence for most claims.

## Source

[Tian Pan](https://tianpan.co/blog/2026/04/19/ai-incident-response-playbook-llm-production) · Independent Engineering · 2026-04-19
