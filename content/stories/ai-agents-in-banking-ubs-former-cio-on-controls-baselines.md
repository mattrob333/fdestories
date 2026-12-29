---
id: "ai-agents-in-banking-ubs-former-cio-on-controls-baselines"
title: "AI Agents in Banking: UBS Former CIO on Controls, Baselines, and Trust"
author: "Oliver Bussmann"
organization: "CXOTalk / exa.ai"
date: "2026-07-21"
url: "https://exa.ai/library/podcast/pwkt8mxsfv7/episode/wxgxh3hqdw4"
source_type: "interview-podcast"
industries: ["financial-services"]
problem_types: ["hallucination-reliability", "security-compliance-rbac", "evaluation-measurement", "stakeholder-alignment", "model-governance-mrm"]
software_types: ["agentic-workflow", "code-engineering-ai", "copilot-assistant", "kyc-aml-screening"]
platforms_used: ["anthropic-claude", "salesforce", "sap-s4hana"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "security-governance"]
summary: "Bussmann says most banks use agents only in proof of concept, mainly in software development. Regulated banks must adjust risk, control, and policy frameworks before production use. He advises selective use in non-customer-facing areas, baseline measurement, audit logs, and rollback capability."
key_takeaways: ["Technology availability does not equal production readiness in banking.", "Baselines are required to judge agent quality.", "Selective, non-customer-facing use fits regulated banks better than broad rollout.", "Auditability and rollback are core agent requirements, not add-ons."]
evidence_tier: "T3"
evidence_note: "Named former UBS group CIO speaking as podcast guest; claims are first-hand opinion and industry observation, not independent verification."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Banks expected agent technology to move quickly into production. In practice, regulation and control requirements slow adoption, so most work stays in testing and proof of concept."
---

## Context

Bussmann says most banks use agents only in proof of concept, mainly in software development. Regulated banks must adjust risk, control, and policy frameworks before production use. He advises selective use in non-customer-facing areas, baseline measurement, audit logs, and rollback capability.



- **Other tools mentioned:** Mythos

## What went wrong

- **Production agent use is slow in regulated banking.** — *Root cause:* Risk methods, control environments, processes, and policies must change for new technology.
- **Hallucination or other agent errors can damage trust and reputation quickly.** — *Root cause:* Bank output must be accurate, traceable, and auditable for customers.
- **Agent-produced code quality is hard to compare without a baseline.** — *Root cause:* Teams need prior KPIs for volume, quality, structure, and coding standards.

## How to respond

- **Set baseline KPIs before agent implementation.** — Baseline gives a comparison point for agent output quality. Trade-off: Requires measurement work before rollout.
- **Use agents selectively, first in non-customer-facing areas.** — Limits exposure while control and risk frameworks are built. Trade-off: Slower expansion to customer-facing work.
- **Keep audit logs and rollback capability for agent actions.** — Teams can trace incidents and reverse changes. Trade-off: Adds logging and recovery design work.
- **Build control and risk frameworks before scaling adoption.** — Keeps use safe and compliant with regulation. Trade-off: Delays production cases.

## Measured outcomes and stack

- **Financial institutions already using agents**: Roughly 50% *(unverified)*
- **Software development productivity with co-piloting in non-regulated business**: 20, 40% productivity gain *(unverified)*
- **Software output with agentic AI in non-regulated business**: factor 2, 4x more output *(unverified)*

## Playbook steps

- Inventory existing AI and agent use.
- Set baseline KPIs for code volume, quality, structure, and standards.
- Start with proof of concept in software development and other non-customer-facing areas.
- Update risk, control, and policy frameworks before production.
- Add audit logs and rollback paths for agent actions.
- Measure agent output against the baseline.
- **Trap / anti-pattern:** Moving agents to production before control frameworks are ready.
- **Trap / anti-pattern:** Treating co-pilot gains as proof that autopilot agents are safe.
- **Trap / anti-pattern:** Skipping baseline measurement and then claiming quality improvement.
- **Trap / anti-pattern:** Using agents in customer-facing work before trust and audit controls exist.
- **Ask on scoping call:** Which functions are non-customer-facing and safe for first agent use?
- **Ask on scoping call:** What baseline KPIs exist for current human work?
- **Ask on scoping call:** Which controls, audit logs, and rollback paths are required?
- **Ask on scoping call:** What regulator and policy changes are needed before production?

## Key takeaways

- Technology availability does not equal production readiness in banking.

- Baselines are required to judge agent quality.

- Selective, non-customer-facing use fits regulated banks better than broad rollout.

- Auditability and rollback are core agent requirements, not add-ons.

## Evidence

**T3** — Named former UBS group CIO speaking as podcast guest; claims are first-hand opinion and industry observation, not independent verification.

## Source

[Oliver Bussmann](https://exa.ai/library/podcast/pwkt8mxsfv7/episode/wxgxh3hqdw4) · CXOTalk / exa.ai · 2026-07-21
