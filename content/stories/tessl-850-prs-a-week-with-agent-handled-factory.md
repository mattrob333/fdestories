---
id: "tessl-850-prs-a-week-with-agent-handled-factory"
title: "Tessl: 850 PRs a Week with Agent-Handled Factory"
author: "Dru Knox"
organization: "exa.ai"
date: "2026-09-02"
url: "https://exa.ai/library/podcast/hz4qlwwpvsc/episode/7xz449wddx7"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "agent-excessive-agency", "handoff-maintainability"]
software_types: ["code-engineering-ai", "agentic-workflow"]
platforms_used: ["openai", "anthropic-claude", "mcp", "github", "git"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "Tessl reports a peak of 850 PRs in one week. Agents handled 85 to 90 percent of those PRs. The team uses specs, context, and skills before it builds loops and a factory. It adds verifiers in CI/CD to check that skills are followed."
key_takeaways: ["Context and specs must come before loops and factory scale.", "Verifiers in CI/CD provide trust but verify control.", "Extra agent capacity can clear long-lived backlog quality work."]
evidence_tier: "T3"
evidence_note: "Named podcast guest from Tessl describing first-hand factory use."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected extra capacity to go only to new features. In reality, staff used capacity to land backlog work such as consistency, copy, brand voice, and border fixes."
---

## Context

Tessl reports a peak of 850 PRs in one week. Agents handled 85 to 90 percent of those PRs. The team uses specs, context, and skills before it builds loops and a factory. It adds verifiers in CI/CD to check that skills are followed.



- **Other tools mentioned:** Tessl

## What went wrong

- **Code review becomes the bottleneck as code production speeds up.** — *Root cause:* Agents generate PRs faster than humans can review them.
- **Generated code quality is uncertain.** — *Root cause:* Teams skip defining what correct means before automation.
- **Agents amplify poor context and messy inputs.** — *Root cause:* Agents follow given instructions without a clear manual for correct work.

## How to respond

- **Define specs and context first, then build skills, loops, and factory.** — It sets what correct means before agents act. Trade-off: Requires upfront definition work before automation.
- **Generate verifiers for skills and run them in CI/CD.** — It adds deterministic checks after trusting the agent to act. Trade-off: Verifiers are still forming and need maintenance.

## Measured outcomes and stack

- **Peak PRs in one week**: 850 *(first-hand)*
- **Share of PRs handled by agents entirely**: 85-90% *(first-hand)*
- **Backlog PRs landed by one design team member**: 13 *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=Skills, Loops, Verifiers in CI/CD | enterprise=n/a

## Playbook steps

- Define the spec and what correct means before automation.
- Build and register skills with clear context.
- Build loops that use the skills.
- Generate verifiers for each skill.
- Run verifiers in CI/CD to enforce skill use.
- Use extra capacity for backlog quality work, not only new features.
- **Trap / anti-pattern:** Vibing requirements without defining success first.
- **Trap / anti-pattern:** Letting agents run without verifiers or review checks.
- **Trap / anti-pattern:** Assuming agents only speed new feature output.
- **Ask on scoping call:** What does correct look like for this workflow?
- **Ask on scoping call:** Which skills and context must agents follow?
- **Ask on scoping call:** How will verifiers prove a skill was followed?
- **Ask on scoping call:** Who reviews agent PRs when volume rises?

## Key takeaways

- Context and specs must come before loops and factory scale.

- Verifiers in CI/CD provide trust but verify control.

- Extra agent capacity can clear long-lived backlog quality work.

## Evidence

**T3** — Named podcast guest from Tessl describing first-hand factory use.

## Source

[Dru Knox](https://exa.ai/library/podcast/hz4qlwwpvsc/episode/7xz449wddx7) · exa.ai · 2026-09-02
