---
id: "agenteval-dag-structured-step-level-evaluation"
title: "AgentEval: DAG-Structured Step-Level Evaluation for Agentic Workflows"
author: "Dongxin Guo, Jikun Wu, Siu-Ming Yiu"
organization: "The University of Hong Kong / Stellaris AI Limited"
date: "2026-04-26"
url: "https://arxiv.org/abs/2604.23581"
source_type: "research-paper"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "production-monitoring-drift", "llm-as-judge-bias"]
software_types: ["agentic-workflow", "llm-evaluation-harness", "prompt-regression-testing"]
platforms_used: ["openai-gpt-4", "langsmith", "braintrust", "anthropic-claude", "langchain", "github"]
engagement_phases: ["evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "AgentEval models agent executions as evaluation DAGs. Each node gets typed quality metrics from a calibrated GPT-4o judge. The framework links upstream dependencies to attribute root causes. Tests used three production workflows and 450 test cases."
key_takeaways: ["DAG dependency modeling drove the ablation gains, not judge changes.", "Step-level evaluation exposed failures hidden by outcome checks.", "CI/CD integration turned evaluation into pre-release regression detection."]
evidence_tier: "T1"
evidence_note: "Peer-style arXiv preprint from named university authors with reported experiments."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected end-to-end outcome checks to catch failures. Those checks masked intermediate failures that dominated the error budget."
---

## Context

AgentEval models agent executions as evaluation DAGs. Each node gets typed quality metrics from a calibrated GPT-4o judge. The framework links upstream dependencies to attribute root causes. Tests used three production workflows and 450 test cases.



- **Other tools mentioned:** AgentEval, MLflow, Weights & Biases Weave, Arize Phoenix, Inspect, AgentOps, tau-bench, SWE-bench

## What went wrong

- **End-to-end evaluation masked intermediate failures.** — *Root cause:* Outcome checks do not inspect step-level dependencies or error propagation.
- **Flat step-level evaluation missed dependency effects.** — *Root cause:* No upstream dependency modeling for root cause attribution.
- **About 12% of traces were non-DAG.** — *Root cause:* Loops and branches did not fit a simple DAG trace.

## How to respond

- **Represent each workflow as an evaluation DAG with typed nodes and dependency edges.** — Dependency modeling improved failure detection and root cause accuracy in ablation. Trade-off: Requires schema-defined or trace-inferred DAG construction.
- **Use a calibrated LLM judge with typed metrics and a 3-level, 21-subcategory failure taxonomy.** — Agreement with human experts reached Cohen's kappa = 0.84. Trade-off: Judge calibration and rubric maintenance are required.
- **Handle non-DAG traces with loop unrolling and timestamp-based branch resolution.** — Preserved DAG evaluation for most traces. Trade-off: 0.8% fell back to flat evaluation.
- **Integrate regression testing into CI/CD.** — Pilot detected 23 pre-release regressions.

## Measured outcomes and stack

- **Failure detection recall vs end-to-end evaluation**: 0.41 → 0.89 *(first-hand)*
- **DAG ablation: failure detection recall gain**: +22 percentage points *(first-hand)*
- **DAG ablation: root cause accuracy gain**: +34 pp *(first-hand)*
- **Root cause accuracy**: 72% *(first-hand)*
- **Median root-cause identification time**: 4.2 hours → 22 minutes *(first-hand)*
- **Pre-release regressions detected in pilot**: 23 *(first-hand)*
- **Stack:** models=GPT-4o, two agent model families | orchestration/RAG=Evaluation DAG, DAG Parser, Step Evaluators, Metric Aggregator | enterprise=CI/CD

## Playbook steps

- Define evaluation DAG nodes for PLAN, TOOLSEL, PARAMGEN, EXEC, and SYNTH steps.
- Assign typed quality metrics and rubrics to each node type.
- Run a calibrated LLM judge on each node with parent context.
- Classify failures with the hierarchical taxonomy.
- Trace upstream dependencies to attribute root cause.
- Add the regression suite to CI/CD before release.
- **Trap / anti-pattern:** Rely on end-to-end outcome checks alone.
- **Trap / anti-pattern:** Inspect traces ad hoc without dependency modeling.
- **Trap / anti-pattern:** Use flat step evaluation when errors propagate downstream.
- **Trap / anti-pattern:** Assume static benchmarks transfer to deployment constraints.
- **Ask on scoping call:** What share of traces follow a DAG structure?
- **Ask on scoping call:** Which step types need typed metrics and rubrics?
- **Ask on scoping call:** Can the judge be calibrated against human experts?
- **Ask on scoping call:** Where will regression tests run in CI/CD?

## Key takeaways

- DAG dependency modeling drove the ablation gains, not judge changes.

- Step-level evaluation exposed failures hidden by outcome checks.

- CI/CD integration turned evaluation into pre-release regression detection.

## Evidence

**T1** — Peer-style arXiv preprint from named university authors with reported experiments.

## Source

[Dongxin Guo, Jikun Wu, Siu-Ming Yiu](https://arxiv.org/abs/2604.23581) · The University of Hong Kong / Stellaris AI Limited · 2026-04-26
