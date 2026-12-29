---
id: "redouble-ai-cto-on-deterministic-boundaries"
title: "Redouble AI CTO on deterministic boundaries for enterprise agents"
author: "Andrey Santrosyan"
organization: "exa.ai"
date: "2026-08-13"
url: "https://exa.ai/library/podcast/j7xkq9d4x24/episode/dmjr90x8236"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["agent-excessive-agency", "hallucination-reliability", "security-compliance-rbac", "latency-cost", "workflow-orchestration"]
software_types: ["agentic-workflow"]
platforms_used: ["postgres", "mcp", "slack", "google-gemini", "notion-ai"]
engagement_phases: ["discovery-scoping", "evaluation-hardening", "security-governance", "production-rollout"]
summary: "Santrosyan argues enterprise processes should keep deterministic steps deterministic. He places non-determinism only where humans currently make judgment calls. He warns that agents add randomness and token cost to regulated, repeatable work."
key_takeaways: ["Non-determinism belongs at human judgment points, not in decided process steps.", "Deterministic controls reduce risk in regulated industries.", "Narrow, low-tool tasks can succeed where broad process automation fails."]
evidence_tier: "T3"
evidence_note: "Named CTO guest on a podcast discussing enterprise agentic pitfalls."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expect capable models to automate whole business processes. In regulated enterprise work, repeatable steps need deterministic control and human security boundaries."
---

## Context

Santrosyan argues enterprise processes should keep deterministic steps deterministic. He places non-determinism only where humans currently make judgment calls. He warns that agents add randomness and token cost to regulated, repeatable work.



- **Other tools mentioned:** Spring AI, Java

## What went wrong

- **Agents introduce randomness into business processes that must stay stable.** — *Root cause:* Models produce non-deterministic outputs for steps that are already decided.
- **Teams pay token costs to repeat work that a deterministic process already handles.** — *Root cause:* AI is applied to deterministic steps instead of human judgment steps.
- **Human steps act as both intelligence and security boundaries.** — *Root cause:* Employees log in, receive training, and have inputs validated before action.

## How to respond

- **Keep deterministic parts deterministic and limit AI to non-deterministic human tasks.** — It preserves stable process shape in regulated compliance work. Trade-off: Less automation of end-to-end processes.
- **Use deterministic business processes to mitigate risk around AI use.** — It reduces randomness where compliance requires control. Trade-off: Requires process redesign before agent deployment.
- **Apply AI where the task needs few tools and little intelligence, such as a pizza order phone system.** — The guest reported immediate pickup and accurate order capture through the POS system. Trade-off: Scope stays narrow.

## Measured outcomes and stack

- **Stack:** models=n/a | orchestration/RAG=n/a | enterprise=Postgres

## Playbook steps

- Map each process step as deterministic or human judgment.
- Keep deterministic steps in code and controls.
- Place AI only at human judgment boundaries.
- Preserve login, input validation, and training checks at those boundaries.
- Avoid token spend on already-decided repeat work.
- **Trap / anti-pattern:** Automating whole business processes with agents by default.
- **Trap / anti-pattern:** Letting model changes alter business process behavior.
- **Trap / anti-pattern:** Using AI for steps that do not need intelligence or tools.
- **Ask on scoping call:** Which steps are deterministic today and must stay deterministic?
- **Ask on scoping call:** Which steps currently require human judgment?
- **Ask on scoping call:** What security checks apply at the human boundary?
- **Ask on scoping call:** What is the regulation or compliance risk if output varies?

## Key takeaways

- Non-determinism belongs at human judgment points, not in decided process steps.

- Deterministic controls reduce risk in regulated industries.

- Narrow, low-tool tasks can succeed where broad process automation fails.

## Evidence

**T3** — Named CTO guest on a podcast discussing enterprise agentic pitfalls.

## Source

[Andrey Santrosyan](https://exa.ai/library/podcast/j7xkq9d4x24/episode/dmjr90x8236) · exa.ai · 2026-08-13
