---
id: "honeycomb-ai-adoption-context-scaffolding-and-cost-caps"
title: "Honeycomb AI adoption: context, scaffolding, and cost caps"
author: "Alyson van Hardenberg"
organization: "exa.ai"
date: "2026-12-07"
url: "https://exa.ai/library/podcast/s7g1thqlzzr/episode/h8gmcfx92wg"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["user-adoption-change-mgmt", "latency-cost", "evaluation-measurement", "stakeholder-alignment"]
software_types: ["code-engineering-ai"]
platforms_used: ["anthropic-claude", "slack", "mcp", "openai", "github", "workday"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "adoption-training", "production-rollout"]
summary: "Honeycomb engineers use AI agents for coding and a daily morning brief to manage context. The team built a PR review bot that checks design-system patterns. Adoption used small-team workshops and per-seat cost caps to surface problems early."
key_takeaways: ["Context limits human work more than PR review speed.", "Small-team workshops surface setup failures early.", "Cost caps create a review that reveals usage patterns.", "A more expensive model can cost less if it needs fewer turns."]
evidence_tier: "T3"
evidence_note: "Named podcast guest, Director of Engineering at Honeycomb, speaking first-hand."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected PR review to be the bottleneck. The guest said context is the bottleneck because humans can hold only so much in their brains."
---

## Context

Honeycomb engineers use AI agents for coding and a daily morning brief to manage context. The team built a PR review bot that checks design-system patterns. Adoption used small-team workshops and per-seat cost caps to surface problems early.



- **Other tools mentioned:** Fable, Opus

## What went wrong

- **Engineers had weird system prompts and MCP auth failures.** — *Root cause:* New AI tools required setup help before teams could use them.
- **Anthropic billing change made costs visible and expensive.** — *Root cause:* Per-seat usage grew without a control to review patterns.
- **Engineers worked alone with agents for long periods.** — *Root cause:* Agents allowed solo work on a problem space, reducing shared context.

## How to respond

- **Ran a hands-on workshop with small teams first.** — Trust let engineers ask questions and surface failures early. Trade-off: Workshop seemed like overkill at first.
- **Built a PR bot that reviews code from a design-system lens.** — Feedback and evals built trust that engineers could rely on the review. Trade-off: Rollout took about three months as a side project.
- **Set a flexible cap per seat and required a talk to uncap.** — Reviews showed patterns for what worked, what was expensive, and what failed. Trade-off: Engineers must explain work before getting more budget.
- **Ran a morning brief about half an hour before the workday.** — Brief caught the guest up before the first meeting. Trade-off: Guest is last online in the day across time zones.

## Measured outcomes and stack

- **Stack:** models=Fable, Opus, Claude | orchestration/RAG=Agent harness, Morning brief routine in cloud | enterprise=Slack

## Playbook steps

- Start adoption with small teams and a hands-on workshop.
- Use scaffolding: add structure first, then remove it as capability grows.
- Build a PR review bot for design-system and anti-pattern checks.
- Write evals for the bot and collect feedback before wider rollout.
- Set a flexible per-seat cap and review uncapping requests.
- Compare Fable and Opus by task and engineer turns, not price alone.
- **Trap / anti-pattern:** Treat PR review as the main bottleneck when context is the limit.
- **Trap / anti-pattern:** Roll out AI tools without fixing system prompts and MCP auth first.
- **Trap / anti-pattern:** Judge a more expensive model as wasteful without counting engineer turns.
- **Ask on scoping call:** Which tasks need fewer engineer turns versus higher-touch review?
- **Ask on scoping call:** What design-system anti-patterns should a PR bot flag?
- **Ask on scoping call:** What per-seat cap triggers a budget review?
- **Ask on scoping call:** How will a morning brief cover work done in other time zones?

## Key takeaways

- Context limits human work more than PR review speed.

- Small-team workshops surface setup failures early.

- Cost caps create a review that reveals usage patterns.

- A more expensive model can cost less if it needs fewer turns.

## Evidence

**T3** — Named podcast guest, Director of Engineering at Honeycomb, speaking first-hand.

## Source

[Alyson van Hardenberg](https://exa.ai/library/podcast/s7g1thqlzzr/episode/h8gmcfx92wg) · exa.ai · 2026-12-07
