---
id: "llm-upgrade-regression-testing-detecting-task-level"
title: "LLM Upgrade Regression Testing: Detecting Task-Level Failures Behind Average Scores"
author: "Masato Okuwaki"
organization: "Independent Engineering"
date: "unknown"
url: "https://co-r-e.com/method/llm-migration-item-regressions"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "dependency-lock-in", "model-capability-gaps"]
software_types: ["llm-evaluation-harness", "prompt-regression-testing"]
platforms_used: ["openai", "github"]
engagement_phases: ["evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "The study tested three consecutive GPT versions on the same 900 benchmark items, 50 times each. All nine migration and benchmark cells showed some items reliably improving and others reliably regressing. Aggregate scores hid this split. Item-level testing with significance and effect-size thresholds separated real changes from sampling noise."
key_takeaways: ["A higher aggregate score does not prove item-level backward compatibility.", "Repeated runs plus significance and effect-size thresholds separate regressions from noise.", "A permutation null verifies that the gate does not manufacture findings.", "Format tolerance can move instruction-following scores without a capability change."]
evidence_tier: "T5"
evidence_note: "Blog summary of a named arXiv paper by Xiaonan Xu and Wenjing Wu."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected a higher vendor benchmark score to mean a safe upgrade. The study found simultaneous item-level gains and regressions in every cell, so the net score hid task-level failures."
---

## Context

The study tested three consecutive GPT versions on the same 900 benchmark items, 50 times each. All nine migration and benchmark cells showed some items reliably improving and others reliably regressing. Aggregate scores hid this split. Item-level testing with significance and effect-size thresholds separated real changes from sampling noise.



- **Other tools mentioned:** GPT-5.4, GPT-5.5, GPT-5.6 Sol, SuperGPQA, Omni-MATH, IFBench

## What went wrong

- **Aggregate scores compressed opposite item-level movements into one net number.** — *Root cause:* A benchmark score is a mean over items, so gains and regressions can cancel.
- **Non-deterministic outputs made a single failed run indistinguishable from a real regression.** — *Root cause:* Each run is a draw from a distribution, not a deterministic pass or fail.
- **Instruction-following score changes partly reflected output formatting tolerance.** — *Root cause:* Strict and loose IFBench verifiers differ only in surface-format normalization.

## How to respond

- **Query each item 50 times per model and use observed pass rates instead of single draws.** — Repeated draws allowed statistical separation of real shifts from bad rolls. Trade-off: Higher compute cost per item.
- **Require both statistical significance and at least a 20 percentage point pass-probability move.** — The effect-size bar filtered statistically significant but operationally irrelevant shifts. Trade-off: Smaller shifts are classified as inconclusive or practically equivalent.
- **Calibrate with a permutation null that shuffles version labels 1,000 times.** — The null distribution showed the procedure did not manufacture reliable changes from noise. Trade-off: Extra compute beyond the main runs.
- **Score with the same parser and format tolerance used in production.** — The loose-strict gap isolated formatting-driven score movement from capability change. Trade-off: Requires matching production scoring exactly.

## Measured outcomes and stack

- **Migration and benchmark cells with both reliable improvements and reliable regressions**: All nine *(unverified)*
- **Permutation null 95th percentile for reliable-change share**: 0.0 percent in every one of the nine cells *(unverified)*
- **Single-draw evaluation missed reliably changed items**: 42 percent *(unverified)*
- **Single-draw evaluation falsely flagged unchanged items**: 25 percent *(unverified)*
- **IFBench loose-strict gap, GPT-5.5 to GPT-5.6 Sol**: 5.1 points → 9.0 points *(unverified)*
- **Stack:** models=GPT-5.4, GPT-5.5, GPT-5.6 Sol | orchestration/RAG=Fisher exact test, Benjamini-Hochberg false discovery rate control, permutation null calibration | enterprise=n/a

## Playbook steps

- Freeze a workload set before the deprecation notice.
- Spend the budget on repeats, not on breadth.
- Score the way your parser scores.
- Gate on the regression list, not on the delta.
- Record tokens and latency in the same run.
- Apply significance testing with false discovery rate control within each cell.
- **Trap / anti-pattern:** Ship a model bump based only on the vendor benchmark table.
- **Trap / anti-pattern:** Use one run per test case to judge a migration.
- **Trap / anti-pattern:** Gate on the aggregate delta instead of the regression list.
- **Trap / anti-pattern:** Treat a single red test as evidence of a regression.
- **Ask on scoping call:** Which production workload items must preserve behavior across the version change?
- **Ask on scoping call:** What pass-rate shift counts as operationally relevant for this task?
- **Ask on scoping call:** Does the evaluation parser match the production parser and format tolerance?
- **Ask on scoping call:** How many repeats per item can the evaluation budget support?

## Key takeaways

- A higher aggregate score does not prove item-level backward compatibility.

- Repeated runs plus significance and effect-size thresholds separate regressions from noise.

- A permutation null verifies that the gate does not manufacture findings.

- Format tolerance can move instruction-following scores without a capability change.

## Evidence

**T5** — Blog summary of a named arXiv paper by Xiaonan Xu and Wenjing Wu.

## Source

[Masato Okuwaki](https://co-r-e.com/method/llm-migration-item-regressions) · Independent Engineering · unknown
