---
id: "dist-exa_podcasts_w2_fe3543fa3a2e"
title: "Taito.ai Rebuilt HRIS From Scratch to Be Agent-Native"
author: "Juho Eräste"
organization: "exa.ai"
date: "2026-10-04"
url: "https://exa.ai/library/podcast/wp9ww2sntrs/episode/bcwb3g5rbdj"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["security-compliance-rbac", "hallucination-reliability", "evaluation-measurement", "legacy-integration", "model-routing-cost"]
software_types: ["agentic-workflow", "copilot-assistant", "model-routing"]
platforms_used: ["slack", "mcp", "anthropic-claude", "openai"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "Taito.ai builds an HRIS for people operations, performance, and payroll export. The team discarded more than a year of work and rebuilt the product to run as an agent. The rebuild centered on field-level role-based access control, bi-temporal data, and real-time UI updates."
key_takeaways: ["Agent-native access control must operate at field level, not just user level.", "Bi-temporal data supports trust and audit when agents make mistakes.", "Model routing matters more than a single vendor headline.", "Regression testing with LLM judges does not replace human review for new features."]
evidence_tier: "T3"
evidence_note: "Named co-founder and CTO speaking as podcast guest about his own product rebuild."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected an existing HR system could be adapted for agents. In reality, permissions, historical queries, and real-time updates required a rewrite from scratch."
---

## Context

Taito.ai builds an HRIS for people operations, performance, and payroll export. The team discarded more than a year of work and rebuilt the product to run as an agent. The rebuild centered on field-level role-based access control, bi-temporal data, and real-time UI updates.

## What went wrong

- **Agent hallucinated an employee who did not exist in source data.** — *Root cause:* The person was not in any spreadsheet or information the LLM could see.
- **Sensitive people data could leak across organization boundaries.** — *Root cause:* The agent needed field-level role-based access control synced for UI and agents.
- **Historical questions required knowing what was true six months ago.** — *Root cause:* Standard data structures did not support bi-temporal queries.
- **LLM-as-judge did not cover new features well.** — *Root cause:* Judges checked regression, but human taste and feel still required manual review.

## How to respond

- **Prototyped three gates first: historical queries, real-time UI, and role and field permissions.** — The prototype validated the core data and permission design before full rebuild. Trade-off: About a month of prototyping before committing to a rewrite.
- **Built a model routing platform instead of locking to one vendor.** — The team could switch from OpenAI to Claude and use any model type. Trade-off: Added routing complexity to support different models for different purposes.
- **Restricted tool sets on public Slack surfaces and mapped Slack users to platform users for authorization.** — Authorization followed the platform user, not the input surface. Trade-off: Public channels received fewer capabilities than direct messages.
- **Used bi-temporal data architecture to support audit of past states.** — The team could query what was real based on knowledge held at a past time. Trade-off: Required major data model change.

## Measured outcomes and stack

- No quantified before/after metrics stated in the source excerpt.
- **Stack:** models=OpenAI, Claude | orchestration/RAG=MCP, Model routing platform | enterprise=Slack, Payroll system

## Playbook steps

- List the data, permission, and UI requirements agents must meet.
- Prototype those requirements for about a month before committing.
- Enforce field-level role-based access control for both UI and agents.
- Design bi-temporal data so past states can be queried and audited.
- Build a model routing layer instead of binding to one model vendor.
- Restrict agent tools on public surfaces such as Slack channels.
- **Trap / anti-pattern:** Assuming prompt controls alone prevent sensitive data leakage.
- **Trap / anti-pattern:** Treating a vendor switch as the strategy instead of building model routing.
- **Trap / anti-pattern:** Relying only on LLM-as-judge for new feature quality.
- **Trap / anti-pattern:** Allowing full agent tool access in public Slack channels.
- **Ask on scoping call:** Which fields must be hidden by role, even from the agent?
- **Ask on scoping call:** Can the system answer what was true at a past date?
- **Ask on scoping call:** Which actions are safe in public channels versus direct messages?
- **Ask on scoping call:** Which use cases must work before a rewrite is approved?

## Key takeaways

- Agent-native access control must operate at field level, not just user level.

- Bi-temporal data supports trust and audit when agents make mistakes.

- Model routing matters more than a single vendor headline.

- Regression testing with LLM judges does not replace human review for new features.

## Evidence

**T3** — Named co-founder and CTO speaking as podcast guest about his own product rebuild.

## Source

[Juho Eräste](https://exa.ai/library/podcast/wp9ww2sntrs/episode/bcwb3g5rbdj) · exa.ai · 2026-10-04
