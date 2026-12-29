---
id: "grafana-on-ai-telemetry-costs-and-agent-observability"
title: "Grafana on AI telemetry costs and agent observability"
author: "Jen Villa"
organization: "Ship It Weekly / exa.ai"
date: "2026-12-16"
url: "https://exa.ai/library/podcast/cxqm3t2sr4k/episode/6r68p0z344x"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["latency-cost", "production-monitoring-drift", "agent-excessive-agency", "evaluation-measurement"]
software_types: ["agent-security-guardrails", "llm-evaluation-harness"]
platforms_used: ["slack", "anthropic-claude", "github", "kubernetes"]
engagement_phases: ["discovery-scoping", "evaluation-hardening", "production-rollout"]
summary: "Jen Villa states AI agents multiply telemetry and make applications non-deterministic. Teams must track model cost and agent behavior, not only latency and error rate. She reports internal spend came from users unknowingly selecting the most expensive model for simple tasks."
key_takeaways: ["AI changes both how software is built and how it must be observed.", "Cost visibility must come before strict budgets to find real waste.", "Agent observability extends APM with behavior, tool calls, and cost.", "Risk appetite should set how far agents go toward production actions."]
evidence_tier: "T3"
evidence_note: "Named podcast guest, Senior Director of Product at Grafana Labs, speaking first-hand."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected AI adoption to fit existing observability and budgets. In practice, spend spread across providers and model choices, and agent behavior required new visibility beyond standard APM."
---

## Context

Jen Villa states AI agents multiply telemetry and make applications non-deterministic. Teams must track model cost and agent behavior, not only latency and error rate. She reports internal spend came from users unknowingly selecting the most expensive model for simple tasks.



- **Other tools mentioned:** Grafana, Grafana Labs

## What went wrong

- **AI spend was hard to trace across many providers.** — *Root cause:* Model calls were not routed through a central place.
- **Users used the most expensive model for simple summaries without realizing it.** — *Root cause:* Model picker setting was not visible or controlled.
- **Agent behavior is non-deterministic and can go off rails.** — *Root cause:* Standard APM tracks latency and errors but not tool calls, user interactions, or cost per agent run.

## How to respond

- **Add first instrumentation and visibility before enforcing budgets.** — Visibility revealed surprising spend sources, such as expensive model use for Slack summaries. Trade-off: Requires initial tracing work before savings appear.
- **Route all model calls through an AI gateway for a centralized view.** — Central routing makes spend and provider use easier to account for. Trade-off: Adds a central routing layer to build or buy.
- **Set agent action limits by environment and customer class.** — Examples given: restart a pod freely in staging, but require approval for production patch fixes. Trade-off: Requires risk decisions per action type.
- **Add agent observability for interactions, tool calls, cost, and guard flags.** — It shows how the agent behaved, not only whether the service responded. Trade-off: Adds telemetry volume on top of existing APM.

## Measured outcomes and stack

- **Stack:** models=n/a | orchestration/RAG=n/a | enterprise=Slack

## Playbook steps

- Instrument model calls first and find where spend actually comes from.
- Check model picker defaults and expensive model use for simple tasks.
- Route model calls through a central gateway when spend spans providers.
- Define which agent actions need human approval by environment.
- Track agent cost, tool calls, and user interactions alongside latency and error rate.
- **Trap / anti-pattern:** Assuming APM alone covers agentic applications.
- **Trap / anti-pattern:** Letting users default to the most expensive model without visibility.
- **Trap / anti-pattern:** Allowing agents to patch production without human approval.
- **Trap / anti-pattern:** Treating telemetry growth as only a dashboard problem.
- **Ask on scoping call:** Which providers and models does the team actually use?
- **Ask on scoping call:** Which agent actions are safe in staging versus production?
- **Ask on scoping call:** What cost limit applies per agent run or customer class?
- **Ask on scoping call:** Which tool calls and user interactions must be logged for review?

## Key takeaways

- AI changes both how software is built and how it must be observed.

- Cost visibility must come before strict budgets to find real waste.

- Agent observability extends APM with behavior, tool calls, and cost.

- Risk appetite should set how far agents go toward production actions.

## Evidence

**T3** — Named podcast guest, Senior Director of Product at Grafana Labs, speaking first-hand.

## Source

[Jen Villa](https://exa.ai/library/podcast/cxqm3t2sr4k/episode/6r68p0z344x) · Ship It Weekly / exa.ai · 2026-12-16
