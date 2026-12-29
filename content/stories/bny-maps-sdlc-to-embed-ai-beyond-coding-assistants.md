---
id: "bny-maps-sdlc-to-embed-ai-beyond-coding-assistants"
title: "BNY maps SDLC to embed AI beyond coding assistants"
author: "Jason Valentino"
organization: "exA.ai"
date: "2026-06-08"
url: "https://exa.ai/library/podcast/nkpk6pnzcb8/episode/hjhs165xc9r"
source_type: "interview-podcast"
industries: ["financial-services"]
problem_types: ["workflow-orchestration", "security-compliance-rbac", "evaluation-measurement", "latency-cost", "user-adoption-change-mgmt"]
software_types: ["code-engineering-ai", "agentic-workflow"]
platforms_used: ["jira", "git", "openai-codex", "anthropic-claude", "claude-code", "mcp", "slack", "playwright"]
engagement_phases: ["discovery-scoping", "prototype-poc", "production-rollout", "security-governance"]
summary: "BNY oversees more than 8,000 engineers. Coding assistants spread widely, but revenue and productivity did not rise clearly. The team mapped every SDLC task, checked automation status and developer sentiment, then embedded AI into planning, review, testing, and compliance workflows."
key_takeaways: ["Code generation alone did not prove productivity gains.", "Peer review became the constraint after AI increased code volume.", "Embedding AI into SDLC events worked better than standalone tools.", "Compliance policies must be rewritten as AI enters review."]
evidence_tier: "T3"
evidence_note: "Named BNY engineering leader speaking as podcast guest at DX Annual."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected coding assistants alone to improve delivery. In reality, assistants increased code volume and peer-review load without clear productivity gains."
---

## Context

BNY oversees more than 8,000 engineers. Coding assistants spread widely, but revenue and productivity did not rise clearly. The team mapped every SDLC task, checked automation status and developer sentiment, then embedded AI into planning, review, testing, and compliance workflows.



- **Other tools mentioned:** GitLab, DX

## What went wrong

- **AI-authored code rose without clear productivity or revenue gain.** — *Root cause:* AI was used mainly as a standalone coding assistant, not embedded across the SDLC.
- **Peer review became a bottleneck as code volume increased.** — *Root cause:* More AI-generated code entered review, including very large pull requests.
- **Existing SDLC policies and handwritten controls no longer fit AI-assisted review.** — *Root cause:* Policies assumed human review steps that AI now performs or supports.

## How to respond

- **Listed every SDLC task in a spreadsheet and marked it manual, automated, or partially automated.** — The map showed where automation and AI could apply and where sentiment was poor. Trade-off: Required detailed observation of human work at each step.
- **Used deterministic criteria on merge requests to route healthy incremental changes to AI-assisted review and escalate large changes to humans.** — AI handled routine cases and humans handled cases AI should not solve. Trade-off: Large changes still need human handling.
- **Built AI into Jira story creation, linting, and confidence scoring, then cascaded to test-case generation.** — A validated story became input for later SDLC steps. Trade-off: Quality depends on the initial story and scoring.
- **Rewrote SDLC policies and controls as AI entered review and delivery steps.** — Controls mapped written policy to technical actions again. Trade-off: Policy work must run alongside delivery changes.

## Measured outcomes and stack

- **Stack:** models=n/a | orchestration/RAG=GitLab event triggers with AI actions | enterprise=Jira, GitLab

## Playbook steps

- Map every SDLC task at human-action level.
- Mark each task manual, automated, or partially automated.
- Collect developer sentiment and pain points per task.
- Prioritize manual, high-friction tasks for AI or automation.
- Route routine merge requests by deterministic criteria.
- Escalate oversized changes to human review.
- **Trap / anti-pattern:** Treating AI as a standalone coding tool only.
- **Trap / anti-pattern:** Letting AI handle very large pull requests.
- **Trap / anti-pattern:** Keeping policies that require human review wording unchanged.
- **Trap / anti-pattern:** Listing SDLC phases only without human actions inside each phase.
- **Ask on scoping call:** Which SDLC tasks are manual today?
- **Ask on scoping call:** Where do developers report pain or delay?
- **Ask on scoping call:** What deterministic criteria define a safe incremental change?
- **Ask on scoping call:** Which changes must escalate to humans?
- **Ask on scoping call:** Which policies assume human-only review?

## Key takeaways

- Code generation alone did not prove productivity gains.

- Peer review became the constraint after AI increased code volume.

- Embedding AI into SDLC events worked better than standalone tools.

- Compliance policies must be rewritten as AI enters review.

## Evidence

**T3** — Named BNY engineering leader speaking as podcast guest at DX Annual.

## Source

[Jason Valentino](https://exa.ai/library/podcast/nkpk6pnzcb8/episode/hjhs165xc9r) · exA.ai · 2026-06-08
