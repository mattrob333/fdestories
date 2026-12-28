---
id: "dist-exa_podcasts_w2_2299a74f69de"
title: "Personal AI agent fleet with human approval stops"
author: "Ahad Amdani"
organization: "G8N•AI Podcast / exa.ai"
date: "2026-10-08"
url: "https://exa.ai/library/podcast/ry61klptdfh/episode/gfkgwfqqrhs"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["agent-excessive-agency", "model-routing-cost", "handoff-maintainability", "production-monitoring-drift"]
software_types: ["agentic-workflow", "code-engineering-ai", "model-routing"]
platforms_used: ["claude-code", "openai-codex", "ollama", "git", "openai", "anthropic-claude", "langchain", "slack", "github", "playwright"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "security-governance"]
summary: "The speaker built a personal fleet of AI coding agents that work overnight. A human approves every external action before it runs. One shared rulebook, explicit model routing, and deny rules control the fleet."
key_takeaways: ["Redesign the workflow first. Then add agents.", "Keep one rulebook and render it per harness.", "Route cheap models to search and reserve frontier models for named tasks.", "Isolate helpers with separate clones.", "Measure delivery and progress as separate events."]
evidence_tier: "T3"
evidence_note: "Named podcast guest describes his own fleet first-hand."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The speaker expected AI to save a few hours each week. Instead, nine months of workflow redesign produced an overnight agent fleet with human stops."
---

## Context

The speaker built a personal fleet of AI coding agents that work overnight. A human approves every external action before it runs. One shared rulebook, explicit model routing, and deny rules control the fleet.



- **Other tools mentioned:** Hermes

## What went wrong

- **Permission prompts stalled agents overnight until the operator woke.** — *Root cause:* Claude Code asks before running commands or editing files.
- **Three harnesses drifted when instructions were maintained by hand.** — *Root cause:* Separate instruction sets per harness.
- **Agents sharing one work tree reached into each other's work.** — *Root cause:* Shared repository history across helpers.
- **A delivered poke did not guarantee progress.** — *Root cause:* Delivery and claim are different events.

## How to respond

- **Launch fleet windows in don't-ask mode with a fleet-only permission file.** — Nothing waits for an Enter press at 3 a.m. Trade-off: Pre-approved allow rules run without prompts; deny rules always win.
- **Use one kernel source rendered per harness, checked by a doctor script.** — Rules stay identical if a harness disappears. Trade-off: Requires a render and validation step for each harness.
- **Give every helper its own full repository copy with git clone --local.** — Helpers no longer share one history. Trade-off: More disk copies per helper.
- **Route models by job type and require an explicit model per job.** — Cheap search work does not burn frontier-model allowance. Trade-off: Most capable model is reserved for named tasks only.

## Measured outcomes and stack

- **Permission allow rules**: 73 *(first-hand)*
- **Permission deny rules**: 9 *(first-hand)*
- **Shared kernel size**: 157 lines *(first-hand)*
- **On-demand modules**: 12 *(first-hand)*
- **Doctor read-only checks**: 18 *(first-hand)*
- **Local clone time**: 0.43 seconds *(first-hand)*
- **Stack:** models=Haiku, Sonnet, Opus, Fable, local model via Ollama | orchestration/RAG=message-based dispatch between agents, card queue with waiting-on-human state, sweeper job every two minutes, single 157-line kernel plus 12 on-demand modules | enterprise=git repositories

## Playbook steps

- Define human stops for spending, external contact, and publishing.
- Create a fleet-only permission file with allow rules and deny rules.
- Write one kernel and render it for each harness.
- Run read-only checks on rendered output before use.
- Park cards as waiting on the human when a decision is needed.
- Sweep pending work and confirm delivery turned into a claim.
- **Trap / anti-pattern:** Letting a frontier model do file search and single-source summaries.
- **Trap / anti-pattern:** Maintaining separate instruction sets by hand for each harness.
- **Trap / anti-pattern:** Sharing one work tree across parallel agents.
- **Trap / anti-pattern:** Treating message delivery as proof of progress.
- **Trap / anti-pattern:** Allowing force pushes, hard resets, recursive deletes, or environment-file edits.
- **Ask on scoping call:** Which actions must never finish without human approval?
- **Ask on scoping call:** Which secrets and files must agents never touch?
- **Ask on scoping call:** Which jobs need search, building, judging, or frontier capability?
- **Ask on scoping call:** How will you detect delivered work that never became progress?
- **Ask on scoping call:** What single source will hold rules for all harnesses?

## Key takeaways

- Redesign the workflow first. Then add agents.

- Keep one rulebook and render it per harness.

- Route cheap models to search and reserve frontier models for named tasks.

- Isolate helpers with separate clones.

- Measure delivery and progress as separate events.

## Evidence

**T3** — Named podcast guest describes his own fleet first-hand.

## Source

[Ahad Amdani](https://exa.ai/library/podcast/ry61klptdfh/episode/gfkgwfqqrhs) · G8N•AI Podcast / exa.ai · 2026-10-08
