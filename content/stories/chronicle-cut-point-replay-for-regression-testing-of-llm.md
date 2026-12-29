---
id: "chronicle-cut-point-replay-for-regression-testing-of-llm"
title: "Chronicle: Cut-Point Replay for Regression Testing of LLM Agents"
author: "Tisha Chawla, Susheem Koul"
organization: "Microsoft / arxiv.org"
date: "2026-01-01"
url: "https://arxiv.org/abs/2609.20625"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "production-monitoring-drift", "hallucination-reliability"]
software_types: ["agentic-workflow", "llm-evaluation-harness", "prompt-regression-testing"]
platforms_used: ["langgraph", "langchain", "github"]
engagement_phases: ["evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "Chronicle records LLM agent runs at non-deterministic boundaries as immutable envelopes. Cut-point replay serves some boundaries from the record and runs others live with new code. The team turned recorded incidents into regression tests for continuous integration."
key_takeaways: ["Record at semantic boundaries, not only for tracing.", "Run new code live at selected cut points to test fixes against past incidents.", "Full replay can be deterministic even when live inference is not."]
evidence_tier: "T2"
evidence_note: "Named Microsoft authors present first-hand research results on arXiv."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected re-running an agent to reproduce a failure. Re-runs rarely repeated the trajectory because inference, tool state, and routing changed."
---

## Context

Chronicle records LLM agent runs at non-deterministic boundaries as immutable envelopes. Cut-point replay serves some boundaries from the record and runs others live with new code. The team turned recorded incidents into regression tests for continuous integration.



- **Other tools mentioned:** Chronicle, OpenTelemetry

## What went wrong

- **Agent failures were hard to reproduce.** — *Root cause:* Inference was not bitwise reproducible, tools read changing state, and multi-step trajectories rarely repeated.
- **Existing record-and-replay tooling only traced or scored runs.** — *Root cause:* It did not test a code change against a recorded run.
- **Stubbing every boundary missed unsafe actions.** — *Root cause:* The baseline did not execute the guarded tool code live.

## How to respond

- **Record each boundary crossing as an immutable envelope with input, output, and drift metadata.** — Full replay issued zero model calls and stayed bit-stable across repetitions. Trade-off: Replay is faithful only when output depends only on recorded input.
- **Use cut-point replay to serve a chosen subset from the record and execute the rest live.** — Tests failed on faulty code and passed on guarded and benign changes for all 6 incidents. Trade-off: Developers must choose which boundaries run live.

## Measured outcomes and stack

- **Recording overhead per crossing**: 23 μs per crossing *(first-hand)*
- **Recording overhead vs assumed model call**: 0.008% of an assumed 300 ms model call *(first-hand)*
- **Model calls in full replay**: zero *(first-hand)*
- **Full replay stability**: bit-stable across 20 repetitions *(first-hand)*
- **Cut-point test results on benchmark**: fail on faulty code and pass on guarded and benign changes for all 6 incidents *(first-hand)*
- **Mutant detection vs stub-every-boundary baseline**: baseline catches none → cut-point tests catch every mutant *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=Chronicle cut-point replay, LangGraph nodes | enterprise=n/a

## Playbook steps

- Mark non-deterministic boundaries with a one-line annotation.
- Record each crossing as an immutable envelope with input, output, and model metadata.
- Redact secrets and volatile fields before storage.
- Replay chosen boundaries from the record and run the complementary subset live.
- Assert on the outcome and add the test to continuous integration.
- **Trap / anti-pattern:** Do not rely on re-running the agent to reproduce a trajectory failure.
- **Trap / anti-pattern:** Do not stub every boundary when testing a guard or router change.
- **Trap / anti-pattern:** Do not treat replay as faithful for boundaries that read hidden state such as a clock or database.
- **Ask on scoping call:** Which boundaries are non-deterministic in the agent run?
- **Ask on scoping call:** Which subset should run live when testing a fix?
- **Ask on scoping call:** Does each boundary output depend only on its recorded input?
- **Ask on scoping call:** What assertion proves the unsafe action is blocked?

## Key takeaways

- Record at semantic boundaries, not only for tracing.

- Run new code live at selected cut points to test fixes against past incidents.

- Full replay can be deterministic even when live inference is not.

## Evidence

**T2** — Named Microsoft authors present first-hand research results on arXiv.

## Source

[Tisha Chawla, Susheem Koul](https://arxiv.org/abs/2609.20625) · Microsoft / arxiv.org · 2026-01-01
