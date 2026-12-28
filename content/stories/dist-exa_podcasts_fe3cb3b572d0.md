---
id: "dist-exa_podcasts_fe3cb3b572d0"
title: "Coinbase cut AI inference cost by half while token use rose"
author: "Kyle Cesmat"
organization: "exa.ai"
date: "2026-07-20"
url: "https://exa.ai/library/podcast/6pdl1kq4m8y/episode/r8rhbcwvyt8"
source_type: "interview-podcast"
industries: ["financial-services"]
problem_types: ["latency-cost", "model-routing-cost", "user-adoption-change-mgmt", "evaluation-measurement"]
software_types: ["code-engineering-ai", "model-routing", "llm-caching"]
platforms_used: ["openai-codex", "claude-code", "cursor", "google-cloud-run", "openai", "anthropic-claude", "mcp", "servicenow", "slack", "aws-bedrock"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "Coinbase moved inference from developer laptops to cloud harnesses. The team used model routing and caching to control cost. Token use rose while cost fell by more than half."
key_takeaways: ["Harness design controls routing, caching, and safety.", "Cost can fall while token use rises if routing and caching work.", "Adoption fails if the cloud harness feels less useful than local tools."]
evidence_tier: "T3"
evidence_note: "Named Coinbase guest on a podcast; claims are first-hand but not independently verified."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected enterprise control to replace local tools. Engineers still preferred local harnesses such as Claude Code, so change remained hard."
---

## Context

Coinbase moved inference from developer laptops to cloud harnesses. The team used model routing and caching to control cost. Token use rose while cost fell by more than half.

## What went wrong

- **Local harnesses gave engineers little evaluation, guardrails, or safety control.** — *Root cause:* Work ran on developer laptops outside a managed harness.
- **Routing during a session could bust prompt cache and erase cost gains.** — *Root cause:* Model choice changed mid-session.
- **Engineers resisted moving from preferred local tools.** — *Root cause:* Local harnesses still produced strong individual results.

## How to respond

- **Move workloads to cloud harnesses with evaluations and guardrails.** — Central harnesses allow control of routing, caching, and safety. Trade-off: Adoption is slow when local tools work well.
- **Use discrete and just-in-time model routing inside the harness.** — The harness can select models while preserving cache and user control. Trade-off: Auto-routing must balance magic with developer control.
- **Optimize inference observability and harness and gateway performance end to end.** — Visibility shows where tokens waste cost. Trade-off: Requires internal eval suites and routing knowledge.

## Measured outcomes and stack

- **AI inference cost vs token use**: Cost down more than half while tokens went up *(vendor-claimed)*
- **Engineer population**: 1000+ engineers *(vendor-claimed)* [check source: number unverified]
- **Stack:** models=n/a | orchestration/RAG=cloud harnesses, model routing, prompt caching | enterprise=n/a

## Playbook steps

- Move inference from laptops to managed cloud harnesses.
- Add evaluations, guardrails, and safety controls to the harness.
- Route models in the harness, not only by manual selection.
- Protect prompt cache during routing decisions.
- Measure inference observability and optimize harness and gateway end to end.
- **Trap / anti-pattern:** Assume local tools designed for independent workers fit enterprise control.
- **Trap / anti-pattern:** Route mid-session and bust prompt cache.
- **Trap / anti-pattern:** Trust a router vendor without checking its incentive to steer traffic.
- **Ask on scoping call:** Which local harnesses do engineers use today?
- **Ask on scoping call:** Where does model routing happen now?
- **Ask on scoping call:** Does routing change mid-session and bust cache?
- **Ask on scoping call:** What eval suite proves a cheaper model is safe for a task?

## Key takeaways

- Harness design controls routing, caching, and safety.

- Cost can fall while token use rises if routing and caching work.

- Adoption fails if the cloud harness feels less useful than local tools.

## Evidence

**T3** — Named Coinbase guest on a podcast; claims are first-hand but not independently verified.

## Source

[Kyle Cesmat](https://exa.ai/library/podcast/6pdl1kq4m8y/episode/r8rhbcwvyt8) · exa.ai · 2026-07-20
