---
id: "dispatch-tower-central-governance-for-competing-marketing"
title: "Dispatch tower: central governance for competing marketing AI agents"
author: "Phil Gamache"
organization: "Humans of Martech / exa.ai"
date: "2026-07-14"
url: "https://exa.ai/library/podcast/9c26y74wgb5/episode/q1qwf7gnjwz"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["agent-excessive-agency", "security-compliance-rbac", "workflow-orchestration", "stakeholder-alignment"]
software_types: ["agentic-workflow", "agent-security-guardrails"]
platforms_used: ["mcp", "openai", "zapier", "salesforce", "hubspot"]
engagement_phases: ["discovery-scoping", "security-governance", "production-rollout", "handoff-maintenance"]
summary: "Vendors activate autonomous agents that write, segment, and message customers from separate customer models. Guests argue a central dispatch layer must control instructions, authority, consent, and ownership. Teams should enforce permissions and lineage before agents act on customer data."
key_takeaways: ["A central referee is needed when many vendors activate agents at once.", "Privacy and consent must become architecture, not documentation.", "Shared agent skills need named owners and compliance review."]
evidence_tier: "T3"
evidence_note: "Named podcast guests discuss martech agent governance in first person."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected vendor AI features to work independently. In practice, agents conflicted over the same records, messages, and goals without a central referee."
---

## Context

Vendors activate autonomous agents that write, segment, and message customers from separate customer models. Guests argue a central dispatch layer must control instructions, authority, consent, and ownership. Teams should enforce permissions and lineage before agents act on customer data.



- **Other tools mentioned:** MoEngage

## What went wrong

- **Multiple vendor agents update the same record or message the same person.** — *Root cause:* Each agent uses its own customer model and no shared orchestration layer.
- **Consent and permissions are not enforced at collection or agent action time.** — *Root cause:* Privacy and compliance work lags visible AI use cases.
- **Shared skills lack a named accountable owner.** — *Root cause:* Teams adopt vendor-led orchestration without explicit decisions.

## How to respond

- **Build a dispatch layer that controls which instructions pass and which agent has customer authority.** — Guests describe it as the accountable group for all marketing communications. Trade-off: Adds central coordination before agents can act freely.
- **Require a named owner for every shared skill used across a team.** — Creates clear accountability for maintenance at Zapier. Trade-off: Slows sharing until ownership is assigned.
- **Build a skill that reviews skills for data and security compliance with security and data teams.** — Gives teams a reference check before pushing a skill to shared state. Trade-off: Requires joint work between data partners and security.

## Measured outcomes and stack

- **Average distinct AI use cases pursued by marketers**: 70 *(unverified)*
- **Stack:** models=n/a | orchestration/RAG=dispatch layer, MCP, harness engineering | enterprise=CRM, Zapier

## Playbook steps

- Inventory vendor agents that can write, recommend, segment, or suppress.
- Define a dispatch layer for instructions, authority, and customer actions.
- Enforce consent, permissions, lineage, and approval paths at action time.
- Assign a named owner to each shared skill.
- Review shared skills for data and security compliance before release.
- **Trap / anti-pattern:** Drifting into vendor-led orchestration without explicit decisions.
- **Trap / anti-pattern:** Keeping consent only in a PDF, chat box, or policy document.
- **Trap / anti-pattern:** Scaling AI copy and audiences before data lineage and compliance foundations.
- **Ask on scoping call:** Which agents can write to customer records or send messages?
- **Ask on scoping call:** Who owns the decision when an agent acts?
- **Ask on scoping call:** How does the system prove consent and permission at action time?
- **Ask on scoping call:** What happens when two agents target the same customer with conflicting goals?

## Key takeaways

- A central referee is needed when many vendors activate agents at once.

- Privacy and consent must become architecture, not documentation.

- Shared agent skills need named owners and compliance review.

## Evidence

**T3** — Named podcast guests discuss martech agent governance in first person.

## Source

[Phil Gamache](https://exa.ai/library/podcast/9c26y74wgb5/episode/q1qwf7gnjwz) · Humans of Martech / exa.ai · 2026-07-14
