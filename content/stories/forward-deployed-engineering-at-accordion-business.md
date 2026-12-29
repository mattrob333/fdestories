---
id: "forward-deployed-engineering-at-accordion-business"
title: "Forward Deployed Engineering at Accordion: Business Inertia and Last-Mile Automation"
author: "Ash Pembroke"
organization: "exa.ai"
date: "2026-10-22"
url: "https://exa.ai/library/podcast/z27lf056dtz/episode/9x7rxw03lwl"
source_type: "interview-podcast"
industries: ["financial-services"]
problem_types: ["stakeholder-alignment", "user-adoption-change-mgmt", "semantic-business-logic", "security-compliance-rbac", "legacy-integration"]
software_types: ["agentic-workflow"]
platforms_used: ["anthropic-claude", "salesforce", "slack"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "security-governance"]
summary: "Ash Pembroke describes forward deployed engineers at Accordion, a financial services consulting firm serving private equity backed businesses. She argues the role needs one deep technology pillar plus business or industry knowledge. She reports that business inertia, not tool speed, limits AI value and adoption."
key_takeaways: ["Business inertia limits AI value more than delivery speed.", "Forward deployed engineers need depth in one pillar plus domain knowledge.", "Foundational data and security work must precede last-mile automation.", "Federated, safe self-service beats IT-only delivery for scale."]
evidence_tier: "T3"
evidence_note: "Named podcast guest, managing director of AI strategy at Accordion, speaking first-hand."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected fast delivery in about 16 weeks to drive use. In practice, business rhythms, quarterly cycles, and month-end close slowed decisions and adoption."
---

## Context

Ash Pembroke describes forward deployed engineers at Accordion, a financial services consulting firm serving private equity backed businesses. She argues the role needs one deep technology pillar plus business or industry knowledge. She reports that business inertia, not tool speed, limits AI value and adoption.

## What went wrong

- **Stakeholders stop using tools after abstraction and integration work.** — *Root cause:* Commercial and finance teams no longer understand the tool value after technical layers are added.
- **Teams put the wrong part of the thinking sequence in the LLM instead of the database.** — *Root cause:* Foundational investments in semantic layer, security, and identity management were skipped.
- **IT becomes the bottleneck for AI use cases.** — *Root cause:* Central entry point for access and admin rights limits business-led automation.

## How to respond

- **Build foundational infrastructure so business teams can do last-mile automation themselves.** — Lets domain owners define what good looks like for their own workflows. Trade-off: Requires upfront investment in semantic layer, security, and identity management.
- **Federate AI work back to business users safely instead of routing all use cases through IT.** — Domain experts, such as accountants for accounting workflows, know the work best. Trade-off: Requires safe admin controls for non-technical product owners of agents.

## Measured outcomes and stack

- **Stack:** models=Anthropic Claude | orchestration/RAG=n/a | enterprise=n/a

## Playbook steps

- Hire for one deep technology pillar plus business or industry depth.
- Plan around business decision cycles, not only delivery speed.
- Build semantic layer, security, and identity management before scaling agents.
- Place reasoning steps in the database where appropriate, not only in the LLM.
- Give business owners safe tools to own last-mile automation.
- **Trap / anti-pattern:** Assuming a single unicorn engineer can cover all technology areas.
- **Trap / anti-pattern:** Trying to magic away foundational investments in semantic layer and identity management.
- **Trap / anti-pattern:** Keeping IT as the central bottleneck for every AI use case.
- **Trap / anti-pattern:** Delivering faster than stakeholders can adopt.
- **Ask on scoping call:** What is the business decision rhythm for this team?
- **Ask on scoping call:** Who owns the definition of good output for this workflow?
- **Ask on scoping call:** What semantic layer and identity controls already exist?
- **Ask on scoping call:** Can business users safely own and change the agent after handoff?

## Key takeaways

- Business inertia limits AI value more than delivery speed.

- Forward deployed engineers need depth in one pillar plus domain knowledge.

- Foundational data and security work must precede last-mile automation.

- Federated, safe self-service beats IT-only delivery for scale.

## Evidence

**T3** — Named podcast guest, managing director of AI strategy at Accordion, speaking first-hand.

## Source

[Ash Pembroke](https://exa.ai/library/podcast/z27lf056dtz/episode/9x7rxw03lwl) · exa.ai · 2026-10-22
