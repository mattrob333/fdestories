---
id: "using-competing-ai-agents-to-find-an-intermittent-mobile"
title: "Using Competing AI Agents to Find an Intermittent Mobile Call-Drop Bug"
author: "Ran Aroussi"
organization: "exa.ai"
date: "2026-08-12"
url: "https://exa.ai/library/podcast/jk4mzzmfp86/episode/c1zhgc539ts"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["production-monitoring-drift", "hallucination-reliability", "evaluation-measurement"]
software_types: ["code-engineering-ai"]
platforms_used: ["anthropic-claude", "openai", "openai-codex", "github", "docker"]
engagement_phases: ["discovery-scoping", "evaluation-hardening", "production-rollout"]
summary: "A team circled an intermittent mobile call-drop bug for two to three weeks. The host used competing Claude and GPT agents to probe logs, tests, and implementation drift. The agents found related test failures the team had treated as pre-existing."
key_takeaways: ["Treat agent findings as claims, not proof.", "Probe every failing test before calling it pre-existing.", "Competing models can expose weak reasoning.", "Ground agent work in the implementation plan."]
evidence_tier: "T2"
evidence_note: "Named host describes first-hand debugging work for a client."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected the five failing tests to be unrelated pre-existing issues. The failures were real bugs and part of the problem."
---

## Context

A team circled an intermittent mobile call-drop bug for two to three weeks. The host used competing Claude and GPT agents to probe logs, tests, and implementation drift. The agents found related test failures the team had treated as pre-existing.



- **Other tools mentioned:** Droid Factory, GLM, Kimi

## What went wrong

- **Calls dropped only sometimes and only on client devices.** — *Root cause:* The bug was intermittent and hard to reproduce.
- **Agents claimed failing tests were pre-existing and unrelated.** — *Root cause:* The agent accepted failures instead of probing them.
- **Implementation drifted from the agreed plan during agent work.** — *Root cause:* Agents steered work toward unplanned directions.

## How to respond

- **Ran Claude and GPT against each other for up to five turns before accepting a conclusion.** — Disagreement forced each model to defend or revise its claim. Trade-off: Higher cost than using one model.
- **Required the agent to clear all failing tests instead of dismissing them as pre-existing.** — Probing the failures exposed real bugs tied to the main issue. Trade-off: More debugging work per session.
- **Compared existing code against the implementation plan to measure drift.** — The comparison often located the issue quickly. Trade-off: Added a grounding check before coding.
- **Used top models for planning and checks, then cheaper models for routine coding.** — Cheaper models handled defined tasks after the plan was set. Trade-off: Required judgment about which tasks need top models.

## Measured outcomes and stack

- **End-to-end tests for the feature**: 90 tests, 85 passed *(first-hand)*
- **Time team circled the bug before intervention**: Two to three weeks *(first-hand)*
- **Stack:** models=Claude Fable, GPT 5.6 Sol, GLM, Kimi | orchestration/RAG=Droid Factory | enterprise=n/a

## Playbook steps

- Do not accept an agent claim that a bug is found without verification.
- Do not accept failing tests as pre-existing without probing them.
- Set a pass threshold before human testing: 85% minimum for the feature described, 95% to 98% for CLI scripts.
- Have two top models argue for up to five turns, then return a joint conclusion.
- Check code against the implementation plan for drift before more coding.
- Use top models for planning and checks, then cheaper models for defined coding tasks.
- **Trap / anti-pattern:** Trusting an agent when it says it found the bug.
- **Trap / anti-pattern:** Skipping or dismissing failing tests as unrelated.
- **Trap / anti-pattern:** Letting agent work drift from the implementation plan.
- **Trap / anti-pattern:** Using cheaper models for judgment calls.
- **Ask on scoping call:** Can the bug be reproduced on demand, or only on client devices?
- **Ask on scoping call:** What test pass rate is required before human testing?
- **Ask on scoping call:** Which tasks need top models versus cheaper models?
- **Ask on scoping call:** How will code drift from the implementation plan be checked?

## Key takeaways

- Treat agent findings as claims, not proof.

- Probe every failing test before calling it pre-existing.

- Competing models can expose weak reasoning.

- Ground agent work in the implementation plan.

## Evidence

**T2** — Named host describes first-hand debugging work for a client.

## Source

[Ran Aroussi](https://exa.ai/library/podcast/jk4mzzmfp86/episode/c1zhgc539ts) · exa.ai · 2026-08-12
