---
id: "catch-llm-drift-by-comparing-production-sessions-before"
title: "Catch LLM drift by comparing production sessions before and after a model change"
author: "Oodle Engineering"
organization: "oodle.ai"
date: "2026-11-11"
url: "https://www.oodle.ai/articles/llm-drift-after-model-change"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "production-monitoring-drift", "llm-as-judge-bias"]
software_types: ["agentic-workflow", "llm-evaluation-harness", "prompt-regression-testing"]
platforms_used: ["openai", "openai-gpt-4", "anthropic-claude"]
engagement_phases: ["evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "Static evals test only cases written before a model or prompt change. They can pass while production behavior worsens. Record the model, prompt, and context for every session. Then compare before-and-after production sessions by task type."
key_takeaways: ["Evals cover only pre-change cases. Production sessions cover real traffic.", "Log the answering model, not only the requested model.", "Compare rates by task type and rule out traffic-mix shifts first.", "Replay real sessions before shipping and keep failures as golden cases."]
evidence_tier: "T4"
evidence_note: "Vendor engineering blog with named organization but no independent validation."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected passing evals to prove a model or prompt change was safe. Production sessions showed new failures outside the fixed eval set."
---

## Context

Static evals test only cases written before a model or prompt change. They can pass while production behavior worsens. Record the model, prompt, and context for every session. Then compare before-and-after production sessions by task type.


- **Other tools mentioned:** Oodle

## What went wrong

- **Evals passed after the agent got worse.** — *Root cause:* Eval cases were written before the change and did not cover the broken behavior.
- **Average pass rates hid new failures.** — *Root cause:* Cases that flipped to fail were offset by cases that flipped to pass.
- **The answering model could change without a code change.** — *Root cause:* An alias or fallback could serve a different model behind the requested name.
- **Traffic mix shifts could look like drift.** — *Root cause:* Task type proportions changed between comparison windows.

## How to respond

- **Record the requested model and answering model on every call, plus prompt version, context settings, backend fingerprint, and tool versions.** — Each session gains a change timestamp and a before or after label. Trade-off: Requires instrumentation on every session and call.
- **Pin dated model snapshots where the provider offers them and alert when the answering model changes.** — The model served stays stable unless the team changes it. Trade-off: Snapshots may limit access to the newest model.
- **Compare before-and-after session rates by task type for tools called, steps taken, and checks failed.** — A moved rate shows a drop that no eval case covers. Trade-off: Needs enough sessions on each side to separate signal from noise.
- **Replay real production sessions on the old and new version before shipping and count pass-to-fail flips.** — Paired comparison isolates the change from case difficulty. Trade-off: Replay uses real inputs and needs a saved dataset of failures and successes.
- **Keep failed sessions as golden dataset cases for later changes.** — Later model, prompt, or context changes must pass the known failures. Trade-off: The dataset needs review and maintenance.

## Measured outcomes and stack

- **Sessions per side to detect failure rise from 4% to 6%**: 4% → 6% *(vendor-claimed)*

## Playbook steps

- Record requested model, answering model, prompt version, context settings, and tool versions per session.
- Pin dated model snapshots and alert on answering-model changes.
- Check task mix before comparing before-and-after windows.
- Compare tool calls, steps, and check failure rates by task type.
- Judge worse by outcome checks, policy checks, and user signals before using a judge.
- Replay real sessions on old and new versions and count pass-to-fail flips.
- **Trap / anti-pattern:** Trust a fixed eval set after a model or prompt change.
- **Trap / anti-pattern:** Use only an average pass rate and miss offsetting flips.
- **Trap / anti-pattern:** Assume the requested model name guarantees the answering model.
- **Trap / anti-pattern:** Compare windows without checking traffic mix first.
- **Trap / anti-pattern:** Call a new agent path worse without outcome, policy, or user-signal evidence.
- **Ask on scoping call:** Which model, prompt, context, and tool versions served each production session?
- **Ask on scoping call:** How many sessions per side are available for the failure-rate drop you must detect?
- **Ask on scoping call:** Which outcome, policy, and user-signal checks define worse without a judge?
- **Ask on scoping call:** Can the provider pin dated model snapshots?

## Key takeaways

- Evals cover only pre-change cases. Production sessions cover real traffic.

- Log the answering model, not only the requested model.

- Compare rates by task type and rule out traffic-mix shifts first.

- Replay real sessions before shipping and keep failures as golden cases.

## Evidence

**T4** — Vendor engineering blog with named organization but no independent validation.

## Source

[Oodle Engineering](https://www.oodle.ai/articles/llm-drift-after-model-change) · oodle.ai · 2026-11-11
