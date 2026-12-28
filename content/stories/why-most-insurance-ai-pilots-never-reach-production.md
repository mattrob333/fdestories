---
id: "why-most-insurance-ai-pilots-never-reach-production"
title: "Why Most Insurance AI Pilots Never Reach Production"
author: "Josh Hollander, David Hyman, Josh Diamant"
organization: "Insurtech Leadership Podcast"
date: "2026-11-13"
url: "https://exa.ai/library/podcast/dcmh95c9qqv/episode/bknynh0r0pr"
source_type: "interview-podcast"
industries: ["insurance"]
problem_types: ["stakeholder-alignment", "handoff-maintainability", "evaluation-measurement", "data-quality-silos", "security-compliance-rbac"]
software_types: ["agentic-workflow", "copilot-assistant"]
platforms_used: ["openai", "openai-codex", "anthropic-claude", "claude-code", "snowflake"]
engagement_phases: ["discovery-scoping", "prototype-poc", "production-rollout", "handoff-maintenance"]
summary: "Mono AI guests argue most insurance AI pilots stall before daily production use. They start with one process that has a clear owner and a baseline. They embed senior operators and forward-deployed engineers and build in production over six weeks."
key_takeaways: ["Production requires a redesigned workflow, not a pilot demo.", "AI works best as human-in-the-loop at handoff points, not as full replacement.", "Embedding operators and engineers in production shortens the path to daily use."]
evidence_tier: "T3"
evidence_note: "Named podcast guests from Mono AI discuss their deployment approach first-hand."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected an LLM prompt or agent could replace a whole workflow. In regulated insurance work, deterministic steps and human decisions still apply, so AI fits best at human handoff points."
---

## Context

Mono AI guests argue most insurance AI pilots stall before daily production use. They start with one process that has a clear owner and a baseline. They embed senior operators and forward-deployed engineers and build in production over six weeks.

- **Other tools mentioned:** Mono AI platform, Lighthouse

## What went wrong

- **Pilots do not reach production use in claims or underwriting teams.** — *Root cause:* Pilots are built as software demos, not redesigned workflows with an owner and baseline.
- **No owner maintains the solution after day two.** — *Root cause:* Insurers are not technology shops and core work is insurance, not platform maintenance.
- **AI accuracy is too low for regulated use.** — *Root cause:* Data is in the wrong format and lacks the right meaning for the task.

## How to respond

- **Run a fixed-fee Lighthouse engagement over six weeks in production with an embedded team.** — The team aims to exit with a workflow already in production, not a pilot demo. Trade-off: Requires embedding staff inside the client business for the full period.
- **Keep deterministic steps deterministic and apply AI reasoning only at human handoff points.** — Humans stay in the loop where decisions and regulation require them. Trade-off: Less full automation than an end-to-end agent pitch.
- **Start with one process that has a clear owner and a baseline.** — A single owned process gives a measurable target state and value hypothesis. Trade-off: Slower initial scope than a broad rollout.

## Measured outcomes and stack

- **Example AI accuracy in a failed cross-sell project**: 70% *(vendor-claimed)*
- **Stack:** models=frontier models, verticalized models | orchestration/RAG=n/a | enterprise=n/a

## Playbook steps

- Pick one process with a clear owner and a baseline.
- Define the target state and value hypothesis before building.
- Embed senior operators and forward-deployed engineers with client operators.
- Build the workflow in production over six weeks.
- Keep deterministic steps deterministic and place AI at human handoff points.
- Keep people making final decisions in regulated processes.
- **Trap / anti-pattern:** Using an LLM for everything because a model vendor pitches tokens and prompts.
- **Trap / anti-pattern:** Throwing an agent at a whole underwriting process that still has deterministic steps.
- **Trap / anti-pattern:** Building a pilot demo and assuming the client will maintain it after day two.
- **Trap / anti-pattern:** Making the same step process more efficient instead of redesigning it around AI.
- **Ask on scoping call:** Which single process has a clear owner and a baseline?
- **Ask on scoping call:** What is the target state and value hypothesis for that process?
- **Ask on scoping call:** Which steps are deterministic and which steps need human judgment?
- **Ask on scoping call:** What accuracy level does the regulated business require?
- **Ask on scoping call:** Who maintains the workflow after go-live?

## Key takeaways

- Production requires a redesigned workflow, not a pilot demo.

- AI works best as human-in-the-loop at handoff points, not as full replacement.

- Embedding operators and engineers in production shortens the path to daily use.

## Evidence

**T3** — Named podcast guests from Mono AI discuss their deployment approach first-hand.

## Source

[Josh Hollander, David Hyman, Josh Diamant](https://exa.ai/library/podcast/dcmh95c9qqv/episode/bknynh0r0pr) · Insurtech Leadership Podcast · 2026-11-13 · Transcript via Exa Podcast Library
