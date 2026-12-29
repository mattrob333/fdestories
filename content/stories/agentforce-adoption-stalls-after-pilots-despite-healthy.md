---
id: "agentforce-adoption-stalls-after-pilots-despite-healthy"
title: "Agentforce Adoption Stalls After Pilots Despite Healthy Budgets"
author: "Mike Patchen"
organization: "exa.ai"
date: "2026-10-30"
url: "https://exa.ai/library/podcast/bxnx7rwbzvy/episode/d3nd6sk06gq"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["user-adoption-change-mgmt", "stakeholder-alignment", "evaluation-measurement", "latency-cost"]
software_types: ["agentic-workflow", "customer-support-automation"]
platforms_used: ["salesforce-agentforce", "salesforce", "anthropic-claude", "slack"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "Mike Patchen states 85% of surveyed customers tried Agentforce, but half remained in piloting and testing. He attributes the stall to adoption, not IT budget. He defines adoption as daily use with trusted answers, not go-live."
key_takeaways: ["Deployment is not adoption.", "Healthy IT budgets did not prevent pilot stalls.", "A measurable outcome and baseline control cost decisions.", "Enforced agent contracts separate guardrails from suggestions."]
evidence_tier: "T3"
evidence_note: "Named podcast guest, Agentforce FDE lead, citing an Oppenheimer Dreamforce survey."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected deployment and healthy budgets to drive use. In reality, half of triers stayed in pilot because adoption is a people problem."
---

## Context

Mike Patchen states 85% of surveyed customers tried Agentforce, but half remained in piloting and testing. He attributes the stall to adoption, not IT budget. He defines adoption as daily use with trusted answers, not go-live.

## What went wrong

- **Agents go live but users do not adopt them daily.** — *Root cause:* No clear measurable outcome, unclear use case, and leadership mandate without replacing real work.
- **Consumption cost grows during build-test cycles.** — *Root cause:* No baseline or defined use case to compare cost against value.
- **Agent behavior lacks enforceable limits.** — *Root cause:* Guardrails written as suggestions instead of platform-enforced rules.

## How to respond

- **Define one clear, measurable outcome before build, such as time saved or cost reduced.** — Gives a comparison point for value and consumption cost. Trade-off: Requires baseline measurement before deployment.
- **Write an agent contract stating what the agent may and may not do, then enforce it with platform rules.** — Turns a guardrail from a suggestion into an enforced limit. Trade-off: Requires upfront scoping of allowed actions.
- **Target adoption, not go-live, as the success standard.** — Shifts focus to daily trusted use and decisions based on answers. Trade-off: Requires ongoing user communication and iteration after launch.

## Measured outcomes and stack

- **Customers who tried Agentforce**: 85% *(vendor-claimed)*
- **Triers still in piloting and testing**: half *(vendor-claimed)*
- **Stack:** models=n/a | orchestration/RAG=salesforce-agentforce | enterprise=salesforce

## Playbook steps

- Define a single measurable outcome and baseline before building.
- Check that company data and processes are in order.
- Write an agent contract for allowed and forbidden actions.
- Enforce the contract with platform rules.
- Build, test, and iterate, then track consumption cost against baseline value.
- Measure daily adoption and trust, not only go-live date.
- **Trap / anti-pattern:** Treating go-live as success.
- **Trap / anti-pattern:** Deploying agents as a leadership mandate without replacing real work.
- **Trap / anti-pattern:** Building without a baseline, then facing uncontrolled consumption cost.
- **Trap / anti-pattern:** Leaving guardrails as unenforced suggestions.
- **Ask on scoping call:** What measurable outcome will prove value?
- **Ask on scoping call:** What baseline time or cost exists today?
- **Ask on scoping call:** What real task will the agent replace?
- **Ask on scoping call:** What actions must the agent never take?
- **Ask on scoping call:** How will daily adoption and trust be measured?

## Key takeaways

- Deployment is not adoption.

- Healthy IT budgets did not prevent pilot stalls.

- A measurable outcome and baseline control cost decisions.

- Enforced agent contracts separate guardrails from suggestions.

## Evidence

**T3** — Named podcast guest, Agentforce FDE lead, citing an Oppenheimer Dreamforce survey.

## Source

[Mike Patchen](https://exa.ai/library/podcast/bxnx7rwbzvy/episode/d3nd6sk06gq) · exa.ai · 2026-10-30
