---
id: "stripe-minions-and-orbit-9-000-agent-pull-requests-per"
title: "Stripe Minions and Orbit: 9,000 agent pull requests per week"
author: "Stripe Developers"
organization: "Stripe"
date: "unknown"
url: "https://www.youtube.com/watch?v=Yuo2V3f0ltY"
source_type: "interview-podcast"
industries: ["financial-services"]
problem_types: ["legacy-integration", "evaluation-measurement", "production-monitoring-drift", "handoff-maintainability"]
software_types: ["code-engineering-ai", "agentic-workflow"]
platforms_used: ["anthropic-claude", "openai-codex", "stripe", "slack", "github"]
engagement_phases: ["prototype-poc", "data-integration", "evaluation-hardening", "production-rollout"]
summary: "Stripe built Minions, a one-prompt to pull request coding agent, and Orbit, a web interface for agent sessions. Minions handle testing setup and realistic fake data so engineers focus on the code change. Stripe added Gru, an on-box adversarial review agent, to check changes before expensive CI runs."
key_takeaways: ["Minions move from prompt to pull request without conversation.", "Orbit provides a central web interface for agent work on devboxes.", "Gru reviews agent changes adversarially before CI.", "Human review, not code creation, is now the main bottleneck."]
evidence_tier: "T2"
evidence_note: "First-hand Stripe developer productivity engineering talk on the official Stripe Developers channel."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Stripe expected Minions to handle only small tasks such as dead code removal or log lines. In practice, Minions now handle larger multi-pull-request stacks and about 20% of all Stripe pull requests."
---

## Context

Stripe built Minions, a one-prompt to pull request coding agent, and Orbit, a web interface for agent sessions. Minions handle testing setup and realistic fake data so engineers focus on the code change. Stripe added Gru, an on-box adversarial review agent, to check changes before expensive CI runs.



- **Other tools mentioned:** Minions, Orbit, Gru, devboxes

## What went wrong

- **Agents stopped when a laptop closed and did not fit Stripe devbox workflow.** — *Root cause:* Stripe writes code on remote VMs, not laptops, for security and codebase size reasons.
- **CI runs are expensive at Stripe scale.** — *Root cause:* Stripe runs millions of unit tests in CI.
- **Human review became the bottleneck as code generation increased.** — *Root cause:* Agents generate far more code than humans can review efficiently.
- **Agents lacked realistic test data for apps such as the Stripe Dashboard.** — *Root cause:* Testing needs fake payments, customers, and products to represent real use.

## How they fixed it

- **Built Orbit as a web app for agent sessions on devboxes.** — Sessions continue on VMs and fit the one-devbox-per-branch model. Trade-off: Stripe maintains its own interface instead of using lab desktop apps.
- **Kept Minions model-agnostic.** — Stripe can switch when a better model appears from Anthropic or another lab. Trade-off: Stripe abstracts model choice instead of locking to one lab.
- **Added Gru as an adversarial on-box review agent before CI.** — Gru catches missed items and errors before expensive CI runs. Trade-off: Developers must opt in and agents debate changes before push.
- **Used TEST.md to standardize agentic testing across the company.** — Agents can verify changes with realistic data at scale. Trade-off: Teams must document test approach in a shared file format.

## Measured outcomes and stack

- **Minion pull requests per week**: about 1,000 → 9,000 *(first-hand)*
- **Share of all Stripe pull requests through Orbit**: 50% *(first-hand)*
- **Share of all Stripe pull requests from Minions**: 20% *(first-hand)*
- **Engineers on developer productivity**: 5% *(first-hand)*
- **Time since Orbit launch to reported adoption**: four months *(first-hand)*
- **Stack:** models=Claude, Codex | orchestration/RAG=Minions one-prompt harness, Orbit web app, Gru on-box review agent, TEST.md | enterprise=Stripe devboxes, one per branch, Stripe CI

## Playbook steps

- Run agents on remote devboxes, one per branch, not on laptops.
- Use a one-prompt harness that always ends in a pull request.
- Bake test data and test setup into the agent workflow.
- Add an adversarial review agent before CI to reduce wasted runs.
- Keep the harness model-agnostic to allow model switching.
- Centralize agent conversations in one web app for security and visibility.
- **Trap / anti-pattern:** Do not trust agent output without verification; use agentic testing and review.
- **Trap / anti-pattern:** Do not run expensive CI on every agent attempt.
- **Trap / anti-pattern:** Do not lock the workflow to one lab model.
- **Trap / anti-pattern:** Do not assume human review scales with agent-generated code volume.
- **Ask on scoping call:** Do engineers already work on remote devboxes or laptops?
- **Ask on scoping call:** What realistic test data does the target app need?
- **Ask on scoping call:** How expensive is CI, and can review happen before CI?
- **Ask on scoping call:** Which models are allowed, and is model switching required?
- **Ask on scoping call:** Where must agent conversations live for security and audit?

## Key takeaways

- Minions move from prompt to pull request without conversation.

- Orbit provides a central web interface for agent work on devboxes.

- Gru reviews agent changes adversarially before CI.

- Human review, not code creation, is now the main bottleneck.

## Evidence

**T2** — First-hand Stripe developer productivity engineering talk on the official Stripe Developers channel.

## Source

[Stripe Developers](https://www.youtube.com/watch?v=Yuo2V3f0ltY) · Stripe · unknown
