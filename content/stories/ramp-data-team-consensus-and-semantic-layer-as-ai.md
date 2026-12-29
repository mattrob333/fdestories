---
id: "ramp-data-team-consensus-and-semantic-layer-as-ai"
title: "Ramp data team: consensus and semantic layer as AI bottleneck"
author: "Ian Macomber"
organization: "Ramp / The Analytics Engineering Podcast"
date: "2026-07-16"
url: "https://exa.ai/library/podcast/vs4rzc8sz61/episode/09vj0kkvffz"
source_type: "interview-podcast"
industries: ["financial-services"]
problem_types: ["stakeholder-alignment", "semantic-business-logic", "data-quality-silos", "runaway-cost-loops", "user-adoption-change-mgmt"]
software_types: ["text-to-sql-analytics", "rag-enterprise-search", "erp-data-foundation"]
platforms_used: ["dbt", "snowflake", "anthropic-claude", "openai-codex", "claude-code", "mcp", "databricks-lakehouse", "salesforce", "slack"]
engagement_phases: ["discovery-scoping", "data-integration", "evaluation-hardening", "production-rollout"]
summary: "Ian Macomber leads Ramp's data team. He said building data artifacts became faster and cheaper, so company-wide consensus became the scarce resource. Ramp used dbt, data modeling, and semantic layers to create single sources of truth. Self-serve access then raised daily question volume sharply."
key_takeaways: ["Consensus, not artifact production speed, became the bottleneck.", "Semantic modeling work enabled later AI use.", "Self-serve access revealed latent demand at 50X volume.", "Harness, tools, and context matter as much as model quality."]
evidence_tier: "T3"
evidence_note: "Named podcast guest, Ramp data team lead, first-hand account."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected data answers needed to be right 100% of the time or users would lose trust. In practice, Macomber said that standard was not required. Users valued access and speed even with imperfect answers."
---

## Context

Ian Macomber leads Ramp's data team. He said building data artifacts became faster and cheaper, so company-wide consensus became the scarce resource. Ramp used dbt, data modeling, and semantic layers to create single sources of truth. Self-serve access then raised daily question volume sharply.



- **Other tools mentioned:** Claude CoWork, Help Data

## What went wrong

- **Daily question volume rose 10X then 50X in six months after self-serve launch.** — *Root cause:* Users previously did not ask because they thought it took too long or was not worth the bother.
- **Claude CoWork connectors on finance team computers did not work well at first.** — *Root cause:* Tools and context were weak, not only the model.
- **Token use became expensive during a token maxing era.** — *Root cause:* Teams used tools daily without outcome or cost controls.

## How to respond

- **Built modern data stack with dbt, data modeling, semantic layers, and single sources of truth.** — Macomber said AI gains depended on that prior modeling and semantics work. Trade-off: Required upfront modeling work before AI use.
- **Gave teams primitives to build their own stateful apps on Snowflake and semantic model.** — Finance team built an app that calculated from three credit card statements in 30 seconds instead of three hours. Trade-off: Some use cases were specific to one team and not reusable company-wide.
- **Retired token board and required teams to justify time and money saved and customer outcomes.** — Shifted focus from token volume to value on intelligence. Trade-off: Removed simple token cap as proxy for control.

## Measured outcomes and stack

- **Daily questions asked**: baseline → 50X *(first-hand)*
- **Time to go from launch to 50X questions**: Six months *(first-hand)*
- **Credit card statement calculation time**: three hours → 30 seconds *(first-hand)*
- **Stack:** models=Claude | orchestration/RAG=dbt, semantic layer, stateful data apps | enterprise=Snowflake

## Playbook steps

- Build dbt models and a semantic layer before scaling AI access.
- Create single sources of truth and put data in one place.
- Give business teams primitives to build stateful apps, not only dashboards.
- Improve connectors, tools, and context before judging the model.
- Replace token caps with outcome and cost justification.
- **Trap / anti-pattern:** Require 100% correctness before launch and block self-serve access.
- **Trap / anti-pattern:** Set token limits to zero or to one million as a proxy for control.
- **Trap / anti-pattern:** Blame the model when connectors and context are weak.
- **Trap / anti-pattern:** Assume central team must propose every agent idea.
- **Ask on scoping call:** Which definitions need company-wide consensus before AI access scales?
- **Ask on scoping call:** Which use cases need stateful apps beyond one dashboard?
- **Ask on scoping call:** How will teams prove time and money saved per token spend?
- **Ask on scoping call:** Which connectors and context sources must work before rollout?

## Key takeaways

- Consensus, not artifact production speed, became the bottleneck.

- Semantic modeling work enabled later AI use.

- Self-serve access revealed latent demand at 50X volume.

- Harness, tools, and context matter as much as model quality.

## Evidence

**T3** — Named podcast guest, Ramp data team lead, first-hand account.

## Source

[Ian Macomber](https://exa.ai/library/podcast/vs4rzc8sz61/episode/09vj0kkvffz) · Ramp / The Analytics Engineering Podcast · 2026-07-16
