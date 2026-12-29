---
id: "stripe-minions-part-2-devboxes-blueprints-and-unattended"
title: "Stripe Minions Part 2: Devboxes, Blueprints, and Unattended Coding Agents"
author: "Alistair Gray"
organization: "Stripe"
date: "2026-02-19"
url: "https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents-part-2"
source_type: "engineering-blog"
industries: ["financial-services"]
problem_types: ["agent-excessive-agency", "latency-cost", "evaluation-measurement", "handoff-maintainability"]
software_types: ["code-engineering-ai", "agentic-workflow"]
platforms_used: ["mcp", "stripe", "anthropic-claude", "claude-code", "slack", "notion-ai"]
engagement_phases: ["prototype-poc", "data-integration", "evaluation-hardening", "production-rollout"]
summary: "Stripe runs unattended coding agents called minions on isolated devboxes. Each minion produces pull requests with no human-written code. A custom harness, blueprints, and local lint and CI loops provide feedback before human review."
key_takeaways: ["Isolation made full agent permissions safe inside a devbox.", "A warm devbox pool removed startup delay for parallel agent runs.", "Blueprints and local feedback loops mattered more than a generic agent loop.", "Human review remained the final gate after bounded autonomous retries."]
evidence_tier: "T2"
evidence_note: "Named Stripe engineer describes first-hand internal agent system."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Stripe expected local agents on laptops to work for unattended coding. Isolation, parallelism, and credential safety made cloud devboxes the practical base instead."
---

## Context

Stripe runs unattended coding agents called minions on isolated devboxes. Each minion produces pull requests with no human-written code. A custom harness, blueprints, and local lint and CI loops provide feedback before human review.



- **Other tools mentioned:** goose, AWS EC2, Bazel, Toolshed

## What went wrong

- **Local agents lacked isolation and predictable parallel environments.** — *Root cause:* Laptops and personal credentials exposed agents to destructive actions and interference between runs.
- **Agents wasted tokens and CI minutes iterating on lint and formatting.** — *Root cause:* Feedback arrived only after push to CI instead of locally in the dev loop.
- **Off-the-shelf agents assumed a supervising human.** — *Root cause:* Interruptibility and confirmation prompts do not fit fully unattended runs.

## How they fixed it

- **Run minions on pre-warmed, isolated devboxes in the QA environment.** — Devboxes gave parallelism, predictability, and a limited blast radius without real user data or production access. Trade-off: Requires maintaining a warm pool and large repository clones.
- **Fork Block's goose and build a custom harness for unattended runs.** — The harness removed human-facing controls and allowed full permissions inside the quarantined devbox. Trade-off: Stripe maintains its own agent harness instead of using Cursor or Claude Code.
- **Use blueprints with a small curated tool subset and a local lint node before push.** — Local deterministic checks gave fast feedback and improved first CI pass rate. Trade-off: Blueprints require Stripe-specific tuning for each development flow.
- **Allow one CI iteration with autofixes, then one agent retry, then human review.** — Bounded iteration kept cost and risk controlled while still fixing common failures. Trade-off: Limits autonomous retries to two pushes.

## Measured outcomes and stack

- **Minion-produced pull requests merged per week**: 1,000 → 1,300 *(first-hand)*
- **Devbox ready time target**: 10 seconds *(first-hand)*
- **Existing test battery size**: over three million tests *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=custom goose fork, blueprints, MCP tools | enterprise=Stripe devboxes on AWS EC2, Stripe CI, git repositories

## Playbook steps

- Provision a warm pool of isolated devboxes with repositories and caches preloaded.
- Run the agent in a QA-only devbox with no production data or arbitrary network egress.
- Give each agent a small, task-specific MCP tool subset via a blueprint.
- Run deterministic lint checks locally before push.
- Run CI once, auto-apply autofixes, and allow one agent retry on failures.
- Send the branch to a human for review after the second push.
- **Trap / anti-pattern:** Running unattended agents on a developer laptop with personal credentials.
- **Trap / anti-pattern:** Giving agents broad tool access by default.
- **Trap / anti-pattern:** Relying only on CI for lint and test feedback.
- **Trap / anti-pattern:** Using human-supervised agent features for fully unattended runs.
- **Ask on scoping call:** Do you already have isolated, disposable developer environments?
- **Ask on scoping call:** Can agents run without production data or production service access?
- **Ask on scoping call:** Which lint and test checks can run locally before CI?
- **Ask on scoping call:** How many autonomous retry rounds are acceptable before human review?

## Key takeaways

- Isolation made full agent permissions safe inside a devbox.

- A warm devbox pool removed startup delay for parallel agent runs.

- Blueprints and local feedback loops mattered more than a generic agent loop.

- Human review remained the final gate after bounded autonomous retries.

## Evidence

**T2** — Named Stripe engineer describes first-hand internal agent system.

## Source

[Alistair Gray](https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents-part-2) · Stripe · 2026-02-19
