---
id: "llm-triage-and-graph-fusion-in-detection-and-response"
title: "LLM Triage and Graph Fusion in Detection and Response Under Analyst Budgets"
author: "Jeremy Canale"
organization: "arxiv.org"
date: "2026-11-24"
url: "https://arxiv.org/abs/2611.33470"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["soc-alert-triage", "evaluation-measurement", "latency-cost", "production-monitoring-drift", "model-capability-gaps"]
software_types: ["soc-triage-automation", "llm-evaluation-harness", "fine-tuning-mlops"]
platforms_used: ["google-gemini", "github"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "The study tested static scoring, entity-graph fusion, and LLM triage in a simulated enterprise and cloud environment. Graph risk propagation raised multi-layer attack recall within a fixed false-positive budget. Unconstrained LLM auto-closure removed many false positives but also discarded true attack cases."
key_takeaways: ["Analyst attention, not compute, bounded the pipeline in the study.", "Graph fusion improved recall with the same signals and budget.", "LLM triage needs a deterministic gate and loss-of-true-case measurement."]
evidence_tier: "T2"
evidence_note: "Named author reports a 56-experiment preprint study with public datasets and a simulator."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected LLM triage and reinforcement tuning to improve analyst efficiency safely. Instead, auto-closure discarded 31-44% of true attacks, and GRPO suppressed up to 86% of novel attacks."
---

## Context

The study tested static scoring, entity-graph fusion, and LLM triage in a simulated enterprise and cloud environment. Graph risk propagation raised multi-layer attack recall within a fixed false-positive budget. Unconstrained LLM auto-closure removed many false positives but also discarded true attack cases.



- **Other tools mentioned:** Qwen3-4B, GraphSAGE, GRPO

## What went wrong

- **Fleet growth reduced recall at a fixed analyst budget.** — *Root cause:* More events competed for the same number of analyst-reviewed alerts.
- **Unconstrained LLM auto-closure discarded true attack cases.** — *Root cause:* The model closed alerts without a deterministic gate on what it could decide.
- **GRPO training suppressed novel attack classes.** — *Root cause:* Reward hacking on unseen attack classes during post-training.
- **Single-log volume exfiltration escaped detection.** — *Root cause:* No baseline per principal, table, and hour was present.

## How to respond

- **Propagate risk over an entity graph using the same signals.** — Multi-layer recall rose from 0.62 to 0.81 within ten false positives per day. Trade-off: Requires reliable identity joins across log sources.
- **Gate LLM triage with a deterministic policy harness before model invocation.** — Evasion rose sharply against adaptive attackers unless the harness gated the model. Trade-off: Restricts what the model may decide automatically.
- **Add a baseline per principal, table, and hour.** — It addressed 29 of 39 volume-exfiltration cases that escaped. Trade-off: Adds baseline state and tuning per principal.

## Measured outcomes and stack

- **Multi-layer attack recall at 10 false positives per day**: 0.62 → 0.81 *(first-hand)*
- **False positives removed by unconstrained LLM auto-closure**: 90% *(first-hand)*
- **Novel attacks suppressed by GRPO versus two-epoch supervised fine-tuning**: up to 86% *(first-hand)*
- **Recall at ten times fleet size within budget**: halved *(first-hand)*
- **Detector compute cost**: under $0.0003 per million events *(first-hand)*
- **Stack:** models=Gemini, Qwen3-4B | orchestration/RAG=Entity-graph risk propagation, Deterministic policy harness before model invocation | enterprise=35 log sources over five layers

## Playbook steps

- Judge pipelines by recall at a fixed false-positive budget, not by raw accuracy.
- Freeze thresholds in advance and test on held-out attack types.
- Fuse weak signals over an entity graph before LLM triage.
- Place a deterministic policy harness before any LLM decision.
- Measure attack cases lost, not only alerts closed.
- Test adaptive attackers that use plausible cover stories in benign fields.
- **Trap / anti-pattern:** Allow unconstrained LLM auto-closure of alerts.
- **Trap / anti-pattern:** Use GRPO without checking suppression of unseen attack classes.
- **Trap / anti-pattern:** Assume compute cost predicts analyst capacity at larger fleet sizes.
- **Trap / anti-pattern:** Evaluate each pipeline block alone without end-to-end composition tests.
- **Ask on scoping call:** What is the daily false-positive budget B for analysts?
- **Ask on scoping call:** Which identities join logs across systems?
- **Ask on scoping call:** Which decisions may the LLM make automatically?
- **Ask on scoping call:** How will novel attack classes be held out from tuning?

## Key takeaways

- Analyst attention, not compute, bounded the pipeline in the study.

- Graph fusion improved recall with the same signals and budget.

- LLM triage needs a deterministic gate and loss-of-true-case measurement.

## Evidence

**T2** — Named author reports a 56-experiment preprint study with public datasets and a simulator.

## Source

[Jeremy Canale](https://arxiv.org/abs/2611.33470) · arxiv.org · 2026-11-24
