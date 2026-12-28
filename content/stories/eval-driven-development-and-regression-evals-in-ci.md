---
id: "eval-driven-development-and-regression-evals-in-ci"
title: "Eval-Driven Development and Regression Evals in CI"
author: "MenuAgentic Editorial"
organization: "MenuAgentic"
date: "unknown"
url: "https://menuagentic.com/deep-dives/evaluating-agents/eval-driven-development-and-ci/"
source_type: "playbook"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "latency-cost", "production-monitoring-drift", "hallucination-reliability", "llm-as-judge-bias"]
software_types: ["llm-evaluation-harness", "prompt-regression-testing", "agentic-workflow"]
platforms_used: ["braintrust", "openai", "anthropic-claude", "github", "langsmith"]
engagement_phases: ["evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "Treat evals as tests that gate deploys in CI. Version the golden set and compare candidates against a pinned baseline. Use paired significance tests over multiple samples, not one noisy run. Add cost and latency budgets to the gate. Run online evals after deploy to catch silent model drift."
key_takeaways: ["Evals only earn their cost when they gate deploys.", "A regression should be a red build, not a dashboard warning.", "Paired tests separate real change from sampling noise.", "Online eval is required because models drift after launch."]
evidence_tier: "T5"
evidence_note: "Secondary practitioner essay citing other sources and example gate output."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected a single eval run or pinned model name to prove stability. In reality, non-determinism made single runs noisy and hosted models drifted silently after launch."
---

## Context

Treat evals as tests that gate deploys in CI. Version the golden set and compare candidates against a pinned baseline. Use paired significance tests over multiple samples, not one noisy run. Add cost and latency budgets to the gate. Run online evals after deploy to catch silent model drift.

- **Other tools mentioned:** promptfoo, DeepEval, HAL

## What went wrong

- **Single-run eval pass/fail is noise for non-deterministic agents.** — *Root cause:* Sampling variation can flake for reasons unrelated to the change.
- **Silent provider model updates regress quality while infra metrics stay flat.** — *Root cause:* Weights behind a model name can move without notice.
- **A growing golden set cannot also serve as a stable baseline.** — *Root cause:* Scores against a moving target are not comparable across time.
- **Pairwise LLM judging has position bias.** — *Root cause:* Judge verdicts can depend on output order.

## How to respond

- **Gate CI with a paired significance test over multiple samples per case against a pinned baseline.** — The example gate flagged a significant pass^5 regression despite a small task_completion gain. Trade-off: Requires repeated runs, so cost and time rise.
- **Version the golden set, e.g. golden-v14, and pin the version for each comparison.** — Comparisons stay reproducible and scores remain comparable. Trade-off: Requires disciplined versioning as cases are added.
- **Add a case for every production bug after human review of failing traces.** — The eval records the failure so it cannot silently return. Trade-off: Requires ongoing review of production signals.
- **Wire cost and latency thresholds into the same gate as correctness.** — Performance regressions become build failures, not afterthoughts. Trade-off: Slower or pricier changes may fail even with equal quality.
- **Use canary rollout with online eval and auto-rollback, plus position-swap checks for pairwise judging.** — Catches regressions that appear only on real inputs and guards judge bias. Trade-off: Requires live-traffic monitoring and control cohorts.

## Measured outcomes and stack

- **pass^5 in example gate**: 0.612 → 0.549 *(unverified)*
- **task_completion in example gate**: 0.842 → 0.851 *(unverified)*
- **p95_latency_ms in example gate**: 4120 → 4890 *(unverified)*
- **cost_per_task_usd in example gate**: 0.031 → 0.034 *(unverified)*
- **Stack:** models=openai:gpt-5.1, anthropic:claude-opus-4-8 | orchestration/RAG=promptfoo, DeepEval, Braintrust | enterprise=n/a

## Playbook steps

- Build a curated, human-labeled golden set and store it in source control.
- Mine production failures from thumbs-down, corrections, abandoned sessions, escalations, and low-confidence outputs.
- Version the golden set and pin the baseline for each comparison.
- Run multiple samples per case and gate on a paired significance test.
- Add cost and latency budgets to the gate.
- Run online evals after deploy and re-run the golden set on a schedule.
- **Trap / anti-pattern:** Running evals by hand before launch only.
- **Trap / anti-pattern:** Gating on a threshold from one noisy run.
- **Trap / anti-pattern:** Treating a dashboard nobody blocks on as a control.
- **Trap / anti-pattern:** Assuming a pinned model version guarantees stability.
- **Trap / anti-pattern:** Using synthetic padding instead of real production failures.
- **Ask on scoping call:** Which production signals will feed new golden-set cases?
- **Ask on scoping call:** What sample count per case gives a stable paired test?
- **Ask on scoping call:** What cost and latency budgets should fail the build?
- **Ask on scoping call:** How often will the golden set be re-baselined?
- **Ask on scoping call:** What canary percentage and rollback threshold will apply?

## Key takeaways

- Evals only earn their cost when they gate deploys.

- A regression should be a red build, not a dashboard warning.

- Paired tests separate real change from sampling noise.

- Online eval is required because models drift after launch.

## Evidence

**T5** — Secondary practitioner essay citing other sources and example gate output.

## Source

[MenuAgentic Editorial](https://menuagentic.com/deep-dives/evaluating-agents/eval-driven-development-and-ci/) · MenuAgentic · unknown
