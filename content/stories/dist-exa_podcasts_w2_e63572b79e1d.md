---
id: "dist-exa_podcasts_w2_e63572b79e1d"
title: "GPT-5 Codex performance regressions: hardware, patching, and timeouts"
author: "Theo"
organization: "t3.gg"
date: "2026-07-21"
url: "https://exa.ai/library/podcast/3z74bspwqmw/episode/xhg8vc417gx"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["model-capability-gaps", "production-monitoring-drift", "latency-cost", "evaluation-measurement", "agent-excessive-agency"]
software_types: ["code-engineering-ai", "llm-evaluation-harness"]
platforms_used: ["openai", "openai-codex", "anthropic-claude", "cursor", "docker", "github", "mcp", "google-gemini"]
engagement_phases: ["evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "Users reported that GPT-5 felt dumber over time. OpenAI investigated Codex regressions and shared findings in a document titled Ghosts in the Codex Machine. The host described hardware differences, failed file edits, and escalating timeouts as causes."
key_takeaways: ["Hardware differences can change model behavior, not only speed.", "Harness retry logic can turn a bad patch into destructive file operations.", "Persistence without timeout controls can create large latency costs.", "A feedback channel that triggers investigation helps catch regressions early."]
evidence_tier: "T3"
evidence_note: "Named podcast host reports first-hand use and summarizes an OpenAI internal document."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected model behavior to stay stable after release. In reality, performance varied by hardware and harness behavior, and latency monitoring did not show clear regressions despite user reports."
---

## Context

Users reported that GPT-5 felt dumber over time. OpenAI investigated Codex regressions and shared findings in a document titled Ghosts in the Codex Machine. The host described hardware differences, failed file edits, and escalating timeouts as causes.

## What went wrong

- **Model output varied by inference hardware.** — *Root cause:* Small processor differences affected token resolution in low-level inference systems.
- **GPT-5 failed to apply edits and sometimes deleted and recreated files.** — *Root cause:* Incorrect patches from the model triggered retry behavior in the harness.
- **Users reported much longer task completion times.** — *Root cause:* The persistent model retried tasks with longer timeouts, which increased inefficiency.

## How to respond

- **Removed affected hardware from the fleet.** — The host stated the solution was to remove that hardware from the fleet. Trade-off: Reduced available inference capacity on that hardware type.
- **Planned mitigations to limit high-risk edit sequences and improved future models.** — The approach targeted both current patch failures and model behavior. Trade-off: Immediate fix depended on future model releases.
- **Invested in better handling of long-running and interactive processes.** — The team identified escalating timeouts as inefficient despite persistence goals. Trade-off: Timeout behavior required model and harness changes.
- **Provisioned an old model version for testing during debugging.** — It allowed comparison against unexpected quirks or changes. Trade-off: Maintaining older versions adds operational cost.

## Measured outcomes and stack

- No quantified before/after metrics stated in the source excerpt.
- **Stack:** models=GPT-5, GPT-5 Codex, Claude Opus, Claude Sonnet | orchestration/RAG=Codex harness | enterprise=n/a

## Playbook steps

- Collect user feedback on perceived model degradation.
- Compare current behavior against a pinned older model version.
- Check whether inference hardware changes affect output.
- Log patch failures and file deletion or recreation events.
- Track retry counts and timeout escalation, not only average latency.
- Remove or isolate hardware that produces inconsistent results.
- **Trap / anti-pattern:** Assume average latency metrics prove no regression exists.
- **Trap / anti-pattern:** Let an agent delete and recreate files after a failed patch without safeguards.
- **Trap / anti-pattern:** Treat non-deterministic model behavior as fully reproducible in tests.
- **Trap / anti-pattern:** Ignore user reports when internal dashboards look stable.
- **Ask on scoping call:** Which model version and hardware fleet will production use?
- **Ask on scoping call:** How will patch failures be detected and rolled back?
- **Ask on scoping call:** What retry and timeout limits apply to long-running tasks?
- **Ask on scoping call:** How will teams compare behavior against a previous model version?

## Key takeaways

- Hardware differences can change model behavior, not only speed.

- Harness retry logic can turn a bad patch into destructive file operations.

- Persistence without timeout controls can create large latency costs.

- A feedback channel that triggers investigation helps catch regressions early.

## Evidence

**T3** — Named podcast host reports first-hand use and summarizes an OpenAI internal document.

## Source

[Theo](https://exa.ai/library/podcast/3z74bspwqmw/episode/xhg8vc417gx) · t3.gg · 2026-07-21
