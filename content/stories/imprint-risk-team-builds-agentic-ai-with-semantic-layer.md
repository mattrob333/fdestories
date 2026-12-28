---
id: "imprint-risk-team-builds-agentic-ai-with-semantic-layer"
title: "Imprint Risk Team Builds Agentic AI With Semantic Layer and Shared Skills"
author: "Lalitha Rao"
organization: "The Saturday Fraud Strategist"
date: "2026-10-10"
url: "https://exa.ai/library/podcast/qkp4b4x4lw0/episode/v2nlqylb6d1"
source_type: "interview-podcast"
industries: ["financial-services"]
problem_types: ["semantic-business-logic", "data-quality-silos", "hallucination-reliability", "user-adoption-change-mgmt"]
software_types: ["agentic-workflow"]
platforms_used: ["github", "anthropic-claude", "mcp", "snowflake", "slack", "stripe", "notion-ai"]
engagement_phases: ["prototype-poc", "data-integration", "evaluation-hardening", "production-rollout"]
summary: "Imprint rebuilt risk systems around AI. The risk team builds agents itself. A central team provides tools, peer review, a shared skills repository, and a semantic data layer. The team did not downsize."
key_takeaways: ["Domain teams with technical chops can build agents faster than central teams alone.", "A semantic layer prevents confident but wrong agent answers.", "Shared reviewed skills reduce repeated errors across teams.", "Adoption improved employee quality of life without downsizing."]
evidence_tier: "T3"
evidence_note: "Named podcast guest, Chief Risk Officer at Imprint, speaking first-hand."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected AI adoption to require downsizing. Instead, adoption improved quality of life and the risk team became the second largest AI user after engineering."
---

## Context

Imprint rebuilt risk systems around AI. The risk team builds agents itself. A central team provides tools, peer review, a shared skills repository, and a semantic data layer. The team did not downsize.

## What went wrong

- **Agents queried wrong tables or fields from the data mart.** — *Root cause:* No canonical definitions for data tables and fields.
- **Agents returned incorrect results in a confident manner.** — *Root cause:* Missing semantic context and domain definitions.
- **Initial adoption caused proposals to get much longer.**

## How to respond

- **Built a semantic layer with well-defined data tables and canonical definitions.** — Agents knew exactly which data model and field to query.
- **Created a shared skills repository with version-controlled, peer-reviewed skills.** — Teams could build on reviewed skills that documented gotchas.
- **Risk team built agents, with independent peer review by a data scientist.** — Domain experts owned definitions and implementation.

## Measured outcomes and stack

- **Fraud losses saved**: hundreds of thousands of dollars *(first-hand)*

## Playbook steps

- Give the domain team technical skills in data structures, features, and model training.
- Document semantic definitions with domain owners.
- Build a semantic layer with canonical table and field definitions.
- Create a shared, version-controlled skills repository with peer review.
- Require independent code review before production.
- Let the risk team build and maintain its own agents.
- **Trap / anti-pattern:** Letting agents query raw data marts without canonical definitions.
- **Trap / anti-pattern:** Accepting confident agent output without checking table and field selection.
- **Trap / anti-pattern:** Assuming AI adoption requires team downsizing.
- **Ask on scoping call:** Who owns canonical definitions for dispute rate numerator and denominator?
- **Ask on scoping call:** Which table and field should an agent use for each data need?
- **Ask on scoping call:** Who peer reviews agent code before production?
- **Ask on scoping call:** What gotchas should be recorded in shared skills?

## Key takeaways

- Domain teams with technical chops can build agents faster than central teams alone.

- A semantic layer prevents confident but wrong agent answers.

- Shared reviewed skills reduce repeated errors across teams.

- Adoption improved employee quality of life without downsizing.

## Evidence

**T3** — Named podcast guest, Chief Risk Officer at Imprint, speaking first-hand.

## Source

[Lalitha Rao](https://exa.ai/library/podcast/qkp4b4x4lw0/episode/v2nlqylb6d1) · The Saturday Fraud Strategist · 2026-10-10 · Transcript via Exa Podcast Library
