---
id: "why-ai-coding-slows-down-code-review"
title: "Why AI Coding Slows Down Code Review"
author: "Viktor Farcic, Darren Pope"
organization: "DevOps Paradox"
date: "2026-06-17"
url: "https://exa.ai/library/podcast/pflx55kbyf0/episode/qklqtn1n8y1"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["handoff-maintainability", "user-adoption-change-mgmt", "evaluation-measurement"]
software_types: ["code-engineering-ai"]
platforms_used: ["github", "jira", "anthropic-claude", "kubernetes"]
engagement_phases: ["prototype-poc", "production-rollout", "adoption-training"]
summary: "AI coding agents speed up code generation. Review then becomes the bottleneck. Hosts argue teams must split work into smaller chunks and keep manual review."
key_takeaways: ["Generation speed shifts the bottleneck to review.", "Small chunks matter more with AI-generated code.", "Manual review remains the trust gate for merge."]
evidence_tier: "T3"
evidence_note: "Named podcast hosts discuss AI coding and review bottlenecks first-hand."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected faster coding to speed the full delivery cycle. In practice, larger AI-assisted pull requests waited longer in review and created a bottleneck."
---

## Context

AI coding agents speed up code generation. Review then becomes the bottleneck. Hosts argue teams must split work into smaller chunks and keep manual review.



- **Other tools mentioned:** CodeRabbit, Opus, Sonnet, Haiku, Llama

## What went wrong

- **AI-assisted pull requests take longer to process.** — *Root cause:* Pull requests are larger and queue for review.
- **Developers do not highly trust AI-generated code.** — *Root cause:* Manual review remains required before merge.
- **AI-generated code shows high duplication and missed security issues.** — *Root cause:* Agents generate code without sufficient prior analysis.

## How to respond

- **Split AI work into smaller tasks and smaller pull requests.** — Hosts state reviewers struggle with large change sets regardless of author. Trade-off: More pull requests to manage, but each review is smaller.
- **Keep manual review before merge.** — Most developers refuse to merge without manual review. Trade-off: Review time remains a constraint.
- **Use a detection and iteration loop to reduce issues per feature.** — Host focuses on final issue count per feature, not initial issue count. Trade-off: Requires a reliable detection mechanism.

## Measured outcomes and stack

- **AI-assisted PR processing time**: four and five times longer *(unverified)*
- **Developers who highly trust AI-generated code**: 3% *(unverified)*
- **Developers who refuse to merge without manual review**: 71% *(unverified)*
- **Stack:** models=n/a | orchestration/RAG=n/a | enterprise=GitHub Issues, Jira

## Playbook steps

- Split agent work into small tasks before opening a pull request.
- Keep a human review step before merge.
- Measure issues per feature after detection and iteration.
- Do not roll out coding agents instantly to all teams.
- **Trap / anti-pattern:** Letting an agent write 10,000 lines in one pull request.
- **Trap / anti-pattern:** Rolling out coding agents instantly to everything.
- **Trap / anti-pattern:** Assuming faster generation removes the need for review.
- **Ask on scoping call:** What is the maximum pull request size reviewers can handle?
- **Ask on scoping call:** How will issues per feature be measured after iteration?
- **Ask on scoping call:** Which teams will pilot agents before wider rollout?

## Key takeaways

- Generation speed shifts the bottleneck to review.

- Small chunks matter more with AI-generated code.

- Manual review remains the trust gate for merge.

## Evidence

**T3** — Named podcast hosts discuss AI coding and review bottlenecks first-hand.

## Source

[Viktor Farcic, Darren Pope](https://exa.ai/library/podcast/pflx55kbyf0/episode/qklqtn1n8y1) · DevOps Paradox · 2026-06-17
