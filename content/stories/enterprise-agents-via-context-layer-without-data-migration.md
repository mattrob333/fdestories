---
id: "enterprise-agents-via-context-layer-without-data-migration"
title: "Enterprise Agents via Context Layer Without Data Migration"
author: "Emanuele Melis"
organization: "ex a.ai / Built This Week"
date: "2026-06-15"
url: "https://exa.ai/library/podcast/r2vtrq198qh/episode/g0mbhzbb97v"
source_type: "interview-podcast"
industries: ["financial-services", "horizontal-enterprise"]
problem_types: ["data-quality-silos", "legacy-integration", "latency-cost", "runaway-cost-loops", "workflow-orchestration"]
software_types: ["agentic-workflow", "rag-enterprise-search"]
platforms_used: ["anthropic-claude", "claude-code", "openai", "openai-codex", "github"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "AI1 built Context One as a context control layer between enterprise systems and LLMs. The layer aims to give agents governed context without large data transformation programs. The guest targets high-complexity, low-judgment work and keeps humans at the last mile."
key_takeaways: ["A context layer can reduce the need for upfront data migration.", "Agents fit best where rules become brittle.", "Human review at the last mile limits risk.", "Token cost needs explicit tracking."]
evidence_tier: "T3"
evidence_note: "Named podcast guest describes his firm's approach first-hand."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected enterprises needed large data transformation before AI use. In practice, a context layer over existing systems could support governed agent workflows."
---

## Context

AI1 built Context One as a context control layer between enterprise systems and LLMs. The layer aims to give agents governed context without large data transformation programs. The guest targets high-complexity, low-judgment work and keeps humans at the last mile.



- **Other tools mentioned:** Context One, AI1

## What went wrong

- **Rule-based processes accumulated brittle fallback rules.** — *Root cause:* Each rule failure required another rule.
- **Token spend was hard to see and control.** — *Root cause:* Users did not track token use across agent runs.
- **Claude 4 Fable runs were slow and expensive.** — *Root cause:* High reasoning effort used many tokens.

## How to respond

- **Place a context control layer between enterprise systems and agents.** — Agents received governed context without migrating data first. Trade-off: Adds a new layer to govern and maintain.
- **Use an autonomous ladder and keep humans at the last mile.** — Agents handled most steps while humans kept final control. Trade-off: Limits full autonomy in early stages.
- **Target high-complexity, low-judgment use cases first.** — Agents handled nuance and edge cases better than brittle rules. Trade-off: Excludes work that needs human judgment.

## Measured outcomes and stack

- **Financial firm investigation duration**: week-long → hours *(vendor-claimed)*
- **Stack:** models=Claude 4 Fable | orchestration/RAG=Context One context control layer | enterprise=existing enterprise systems

## Playbook steps

- Map existing enterprise systems before planning migration.
- Build a governed context layer for agent access.
- Select high-complexity, low-judgment workflows.
- Deploy agents with an autonomous ladder.
- Keep humans at the last mile.
- Track token spend per run.
- **Trap / anti-pattern:** Starting with large data transformation programs.
- **Trap / anti-pattern:** Replacing agent nuance with cascades of brittle rules.
- **Trap / anti-pattern:** Giving agents full control without a ladder.
- **Trap / anti-pattern:** Running high-effort models without token tracking.
- **Ask on scoping call:** Which workflows are high complexity but low judgment?
- **Ask on scoping call:** Which enterprise systems must agents read from?
- **Ask on scoping call:** What governance rules apply to agent context?
- **Ask on scoping call:** Where must a human approve the final step?
- **Ask on scoping call:** What token budget applies per workflow?

## Key takeaways

- A context layer can reduce the need for upfront data migration.

- Agents fit best where rules become brittle.

- Human review at the last mile limits risk.

- Token cost needs explicit tracking.

## Evidence

**T3** — Named podcast guest describes his firm's approach first-hand.

## Source

[Emanuele Melis](https://exa.ai/library/podcast/r2vtrq198qh/episode/g0mbhzbb97v) · ex a.ai / Built This Week · 2026-06-15
