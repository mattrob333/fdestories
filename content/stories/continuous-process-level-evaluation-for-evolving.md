---
id: "continuous-process-level-evaluation-for-evolving"
title: "Continuous Process-Level Evaluation for Evolving Enterprise AI Agent Skills"
author: "Ngoc Phuoc An Vo, Aarya Mayurpalsingh Doshi, Vadim Sheinin"
organization: "IBM / Georgia Institute of Technology"
date: "2026-10-01"
url: "https://arxiv.org/abs/2610.01833"
source_type: "research-paper"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "production-monitoring-drift"]
software_types: ["llm-evaluation-harness", "agentic-workflow"]
platforms_used: ["claude-code", "openai-codex", "anthropic-claude", "oracle"]
engagement_phases: ["evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "The paper tests outcome-only evaluation for evolving enterprise agent skills. It adds process-level checks for tool selection, arguments, execution order, and database integrity. In 240 trials, most runs that passed final numerical checks still showed process deviations."
key_takeaways: ["Outcome-only checks missed most process deviations in passing runs.", "Process checks exposed wrong tool scope, skipped readbacks, and wrong-table writes.", "Template tests can support regression coverage across specifications, models, and harnesses."]
evidence_tier: "T2"
evidence_note: "Named authors report a first-hand automatic evaluation of 240 trials."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected final-output checks to validate skill revisions. Most passing runs still contained evaluator-detected process deviations."
---

## Context

The paper tests outcome-only evaluation for evolving enterprise agent skills. It adds process-level checks for tool selection, arguments, execution order, and database integrity. In 240 trials, most runs that passed final numerical checks still showed process deviations.



- **Other tools mentioned:** GPT-5.6-Sol, Claude Opus 4.8, Claude Sonnet 4.6

## What went wrong

- **Final-output evaluation missed process-level behavioral drift.** — *Root cause:* Outcome checks did not inspect tool selection, arguments, execution order, or database integrity.
- **Failed checks were difficult to attribute to root causes.** — *Root cause:* One run could fail multiple dependent checks.
- **Specification sensitivity varied by model and harness.** — *Root cause:* The same specification variant behaved differently across models and harnesses.

## How they fixed it

- **Combined outcome-level and process-level checks in a continuous evaluation framework.** — It detected deviations in runs that passed final numerical checks. Trade-off: Requires per-run ground truth and trajectory checks beyond final outputs.
- **Materialized reusable template tests with runtime-resolved placeholders.** — Templates provided reusable regression coverage across evaluated configurations. Trade-off: Longitudinal validation under actual API evolution remains future work.
- **Applied dependency attribution to failed checks.** — It compressed failed checks into fewer root causes. Trade-off: Attribution was descriptive in the reported results.

## Measured outcomes and stack

- **Passing final numerical checks with another deviation**: 162 of 175 *(first-hand)*
- **Passing broader seven-check final-state definition with trajectory violation**: 151 of 164 *(first-hand)*
- **Mean failed checks after dependency attribution**: 6.34 per run → 2.65 roots *(first-hand)*
- **Stack:** models=GPT-5.6-Sol, Claude Opus 4.8, Claude Sonnet 4.6 | orchestration/RAG=Claude Code harness, Codex harness, programmatic checks, narrowly scoped LLM judge | enterprise=Business Value Determination skill, Value Aware Resiliency system

## Playbook steps

- Compute ground truth independently for each run.
- Check tool selection, arguments, execution order, and database integrity.
- Use programmatic checks first and a narrowly scoped LLM judge only when exact matching is brittle.
- Materialize template tests as persistent regression tests.
- Apply dependency attribution before assigning root causes.
- Test specification variants across models and harnesses.
- **Trap / anti-pattern:** Approve skill revisions using final-output accuracy alone.
- **Trap / anti-pattern:** Treat a correct final output as proof that the agent used correct steps.
- **Trap / anti-pattern:** Assume one specification variant is robust across all models and harnesses.
- **Ask on scoping call:** Which process checks define acceptable behavior for this skill?
- **Ask on scoping call:** Which models and harnesses must pass before release?
- **Ask on scoping call:** How will ground truth be computed independently for each run?

## Key takeaways

- Outcome-only checks missed most process deviations in passing runs.

- Process checks exposed wrong tool scope, skipped readbacks, and wrong-table writes.

- Template tests can support regression coverage across specifications, models, and harnesses.

## Evidence

**T2** — Named authors report a first-hand automatic evaluation of 240 trials.

## Source

[Ngoc Phuoc An Vo, Aarya Mayurpalsingh Doshi, Vadim Sheinin](https://arxiv.org/abs/2610.01833) · IBM / Georgia Institute of Technology · 2026-10-01
