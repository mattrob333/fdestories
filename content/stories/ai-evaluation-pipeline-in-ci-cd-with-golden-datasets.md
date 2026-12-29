---
id: "ai-evaluation-pipeline-in-ci-cd-with-golden-datasets"
title: "AI Evaluation Pipeline in CI/CD with Golden Datasets and LLM Judges"
author: "Siddharth Kharche"
organization: "Siddharth Kharche"
date: "unknown"
url: "https://www.youtube.com/watch?v=S6eUN53aSPs"
source_type: "playbook"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "hallucination-reliability", "latency-cost", "production-monitoring-drift"]
software_types: ["llm-evaluation-harness", "prompt-regression-testing"]
platforms_used: ["github", "git"]
engagement_phases: ["evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "The video adds an AI quality layer to CI/CD before merge. Each pull request runs golden dataset cases through deterministic checks and calibrated LLM judges. Corrected scores compare against the main branch baseline and gate merge by quality axis."
key_takeaways: ["Treat evaluation as production infrastructure, not a one-time test.", "Pair deterministic checks with human-calibrated judges.", "Gate merges per quality axis with corrected scores and uncertainty.", "Control cost with tiered sampling and deterministic eval caching."]
evidence_tier: "T5"
evidence_note: "Named creator tutorial with illustrative scenario, not independent deployment evidence."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected passing lint, unit, and integration tests to prove safety. A small prompt change could still break answers, retrieval, or tool use in production."
---

## Context

The video adds an AI quality layer to CI/CD before merge. Each pull request runs golden dataset cases through deterministic checks and calibrated LLM judges. Corrected scores compare against the main branch baseline and gate merge by quality axis.



- **Other tools mentioned:** GitHub Actions, Pytest, Judgey, Judge E, Langfuse, Argilla

## What went wrong

- **Prompt tweaks can silently degrade production quality.** — *Root cause:* Traditional CI/CD checks code only, not factuality, retrieval, or tool selection.
- **LLM judges are biased, noisy, or overly lenient.** — *Root cause:* Judges are fallible models and raw pass rates overstate accuracy.
- **Full evaluation on every pull request exceeds time and budget limits.** — *Root cause:* Running 3,000 golden cases per pull request is too slow and costly.

## How to respond

- **Run deterministic code evaluators first for schemas, fields, citations, regex, and tool status.** — They run fast, cheap, and reproducibly before any LLM spend. Trade-off: Code checks cannot score semantic quality.
- **Calibrate LLM judges on human-labeled examples split 60/20/20 and measure TPR, TNR, and Cohen's kappa.** — Calibration exposes judge error before scores gate merges. Trade-off: Requires human labeling and periodic recalibration.
- **Use tiered sampling: fast checks every PR, 10 to 25% stratified sample, full runs for major changes and nightly on main.** — Stratification preserves safety, citation, and retrieval coverage within SLA and budget. Trade-off: Sampled PR runs may miss rare failures.
- **Set independent thresholds for nine failure modes and fail closed if judge API is down.** — A formatting gain cannot hide a factuality or safety drop. Trade-off: More gates can block otherwise useful changes.

## Measured outcomes and stack

- **Corrected accuracy from lenient judge**: 89% raw pass rate → 86.5% corrected accuracy *(unverified)*
- **Monthly evaluation spend at 50 PRs a week**: near $14,950 a month *(unverified)*
- **Stack:** models=n/a | orchestration/RAG=Golden datasets in Git, Deterministic code evaluators, Human-calibrated LLM judges, Statistical correction with confidence intervals | enterprise=GitHub Actions

## Playbook steps

- Build golden cases from production traces, support tickets, adversarial cases, and historical bugs.
- Specify required facts, forbidden answers, and citation rules instead of exact string matches.
- Run lint, types, and unit tests before spending on LLM evaluation.
- Select change-aware stratified cases and capture retrieved docs and tool traces.
- Run code checks first, then calibrated LLM judges.
- Apply statistical correction, add 95% confidence intervals, and diff against green main.
- **Trap / anti-pattern:** Do not collapse quality into one composite score.
- **Trap / anti-pattern:** Do not trust raw LLM judge pass rates without correction.
- **Trap / anti-pattern:** Do not use LLM calls for checks deterministic code can verify.
- **Trap / anti-pattern:** Do not mark a pull request passed when the judge API is down.
- **Trap / anti-pattern:** Do not let developers or sandboxed agents access the hidden holdout.
- **Ask on scoping call:** Which failure modes need independent merge thresholds?
- **Ask on scoping call:** What human-labeled calibration set exists for each judge?
- **Ask on scoping call:** What stratified sample size fits the merge SLA and budget?
- **Ask on scoping call:** Which production failures must become permanent regression tests?

## Key takeaways

- Treat evaluation as production infrastructure, not a one-time test.

- Pair deterministic checks with human-calibrated judges.

- Gate merges per quality axis with corrected scores and uncertainty.

- Control cost with tiered sampling and deterministic eval caching.

## Evidence

**T5** — Named creator tutorial with illustrative scenario, not independent deployment evidence.

## Source

[Siddharth Kharche](https://www.youtube.com/watch?v=S6eUN53aSPs) · Siddharth Kharche · unknown
