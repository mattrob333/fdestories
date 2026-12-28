---
id: "why-vibe-coding-fails-in-brownfield-production"
title: "Why Vibe Coding Fails in Brownfield Production"
author: "Krishna Kumar Sharma"
organization: "Industry Podcast"
date: "2026-08-25"
url: "https://exa.ai/library/podcast/7wt061hyb67/episode/rxtp7gg6mgc"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["legacy-integration", "handoff-maintainability", "security-compliance-rbac", "latency-cost", "evaluation-measurement"]
software_types: ["code-engineering-ai", "agentic-workflow"]
platforms_used: ["openai", "openai-codex", "anthropic-claude", "github", "google-gemini"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "security-governance"]
summary: "Guest argues public vibe-coding demos are greenfield experiments. Real enterprises run brownfield code with years of undocumented decisions. He proposes a structured Discover-Define-Deliver framework with review at each phase instead of direct production coding."
key_takeaways: ["Most enterprises operate in brownfield environments.", "Greenfield speed does not prove production safety.", "Structured phases and multi-agent review reduce unreviewed output.", "Test cost-saving claims on your own workloads."]
evidence_tier: "T3"
evidence_note: "Named podcast guest, ex-Amazon AI head, speaking first-hand about brownfield engineering."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expect AI coding gains from greenfield demos to transfer to production. In brownfield systems, lost context and revenue risk make unreviewed agent output unsafe."
---

## Context

Guest argues public vibe-coding demos are greenfield experiments. Real enterprises run brownfield code with years of undocumented decisions. He proposes a structured Discover-Define-Deliver framework with review at each phase instead of direct production coding.

## What went wrong

- **Brownfield codebases lack context because many original developers left.** — *Root cause:* Hundreds of contributors made different decisions over years; about 90% of context does not exist.
- **Vibe coding directly in production risks revenue loss from one small mistake.** — *Root cause:* Greenfield demos have no paying customers; brownfield systems do.
- **Context-saving plugins did not deliver claimed token reductions.** — *Root cause:* Guest tested plugins claiming 70-80% reduction and saw only 10-15%.
- **Frontier labs limit agent security testing.** — *Root cause:* Agents refuse pen tests to prevent misuse at scale, blocking legitimate testing.

## How to respond

- **Use Discover, Define, and Deliver phases. Create a plan file, break work into tasks, then assign tasks to AI.** — Guest states the framework does not differ from how a real software engineering team operates. Trade-off: Slower than direct vibe coding, but mirrors world-class team process.
- **Require review of each artifact by one or two other AIs and human verification.** — Agents point out each other's mistakes and iterate; human checks output because garbage in produces garbage out. Trade-off: Adds review overhead.

## Measured outcomes and stack

- **Token reduction from context-saving plugins**: 70-80% claimed → 10-15% observed *(first-hand)*

## Playbook steps

- Define greenfield vs brownfield scope before using AI coding agents.
- Create a plan file in the Define phase.
- Break the plan into multiple tasks like a product manager or scrum master.
- Assign one task at a time to the AI in the Deliver phase.
- Review each artifact with other AIs and a human.
- Do not vibe code directly in production for revenue systems.
- **Trap / anti-pattern:** Treating greenfield demos as proof for brownfield production.
- **Trap / anti-pattern:** Vibe coding directly in production.
- **Trap / anti-pattern:** Trusting context-saving plugin claims without testing.
- **Trap / anti-pattern:** Assuming agents can pen test without lab restrictions.
- **Ask on scoping call:** How many contributors touched this codebase, and how much context is documented?
- **Ask on scoping call:** What revenue or customer impact follows one small production mistake?
- **Ask on scoping call:** Who reviews each AI-generated artifact?
- **Ask on scoping call:** What token budget applies, and what reduction has been measured locally?

## Key takeaways

- Most enterprises operate in brownfield environments.

- Greenfield speed does not prove production safety.

- Structured phases and multi-agent review reduce unreviewed output.

- Test cost-saving claims on your own workloads.

## Evidence

**T3** — Named podcast guest, ex-Amazon AI head, speaking first-hand about brownfield engineering.

## Source

[Krishna Kumar Sharma](https://exa.ai/library/podcast/7wt061hyb67/episode/rxtp7gg6mgc) · Industry Podcast · 2026-08-25 · Transcript via Exa Podcast Library
