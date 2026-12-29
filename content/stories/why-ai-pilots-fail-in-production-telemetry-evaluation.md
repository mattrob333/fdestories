---
id: "why-ai-pilots-fail-in-production-telemetry-evaluation"
title: "Why AI Pilots Fail in Production: Telemetry, Evaluation, and Human Change"
author: "Paul Bayer, Andrew Lau, Pankaj, Rahul Torker"
organization: "Imagination in Action"
date: "unknown"
url: "https://www.youtube.com/watch?v=mXihffsw-YY"
source_type: "interview-podcast"
industries: ["financial-services", "healthcare", "insurance", "horizontal-enterprise"]
problem_types: ["production-monitoring-drift", "evaluation-measurement", "user-adoption-change-mgmt", "latency-cost", "stakeholder-alignment"]
software_types: ["code-engineering-ai", "llm-evaluation-harness", "model-routing"]
platforms_used: ["claude-code", "cursor", "openai-codex", "datadog", "anthropic-claude", "salesforce", "notion-ai"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "Panelists said AI pilots fail mainly after testing. Teams lack telemetry to debug production agents. Teams also trust desktop evals that do not match messy real-world data. Human roles and processes change more slowly than the models."
key_takeaways: ["Telemetry is the first production requirement for agents.", "Desktop evals do not predict messy production data.", "Human and process change is the harder lift.", "Cost control needs a model mix, not only a budget."]
evidence_tier: "T3"
evidence_note: "Named panelists speaking as company representatives at a conference panel."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected a good eval result to prove production readiness. Real-world data and missing telemetry exposed failures that evals did not show."
---

## Context

Panelists said AI pilots fail mainly after testing. Teams lack telemetry to debug production agents. Teams also trust desktop evals that do not match messy real-world data. Human roles and processes change more slowly than the models.



- **Other tools mentioned:** Copilot, Jellyfish, CloudTruths, Nasika

## What went wrong

- **Production agents fail without telemetry to explain why or how long they took.** — *Root cause:* Telemetry patterns built for apps with SLOs do not yet exist for agents.
- **Evals pass on a desktop but fail in production.** — *Root cause:* Development data is cleaner than real-world data.
- **Teams do not adopt AI tools at full yield.** — *Root cause:* Roles, people, and processes do not change at the speed of the tools.
- **Closed-model costs rise at scale.** — *Root cause:* High token volume on closed models.

## How to respond

- **Build telemetry for agents before scaling pilots.** — Panelists stated agents are only as good as the telemetry underneath them. Trade-off: Requires new observability work beyond app metrics.
- **Start agents with read-only access and let humans set guardrails.** — Humans gain confidence before agents gain write access. Trade-off: Slower initial autonomy.
- **Cap closed-model spend and shift part of volume to open-weight models.** — AT&T example cited in panel used a 60% cap on closed-model spend. Trade-off: Requires model quality checks for open-weight alternatives.

## Measured outcomes and stack

- **AT&T monthly token volume**: 45 billion tokens a month *(vendor-claimed)*
- **AT&T closed-model spend cap**: 60% *(vendor-claimed)*
- **Training and licensed software spend per employee per year**: $3,000 to $8,000 per year per employee *(first-hand)*
- **Stack:** models=Closed models, Open-weight models | orchestration/RAG=Production observability: metrics, logs, traces, Agent telemetry | enterprise=n/a

## Playbook steps

- Define the outcome before starting a pilot.
- Add agent telemetry for metrics, logs, and traces.
- Test on messy real-world data, not only desktop evals.
- Start with read-only agent access.
- Let humans set guardrails before expanding access.
- Track model spend and set a closed-model cap.
- **Trap / anti-pattern:** Treating a passing eval as proof of production readiness.
- **Trap / anti-pattern:** Scaling pilots without agent telemetry.
- **Trap / anti-pattern:** Assuming tool rollout equals team and process change.
- **Trap / anti-pattern:** Running pilots from board pressure without a clear outcome.
- **Ask on scoping call:** What outcome will prove this pilot worked?
- **Ask on scoping call:** What telemetry will show why an agent failed?
- **Ask on scoping call:** What real-world data will test the agent?
- **Ask on scoping call:** Should the agent start read-only?
- **Ask on scoping call:** What share of spend may go to closed models?

## Key takeaways

- Telemetry is the first production requirement for agents.

- Desktop evals do not predict messy production data.

- Human and process change is the harder lift.

- Cost control needs a model mix, not only a budget.

## Evidence

**T3** — Named panelists speaking as company representatives at a conference panel.

## Source

[Paul Bayer, Andrew Lau, Pankaj, Rahul Torker](https://www.youtube.com/watch?v=mXihffsw-YY) · Imagination in Action · unknown
