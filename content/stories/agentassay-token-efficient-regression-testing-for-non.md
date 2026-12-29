---
id: "agentassay-token-efficient-regression-testing-for-non"
title: "AgentAssay: Token-Efficient Regression Testing for Non-Deterministic AI Agents"
author: "Varun Pratap Bhardwaj"
organization: "arxiv.org"
date: "2026-03-03"
url: "https://arxiv.org/abs/2603.02601"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "latency-cost", "production-monitoring-drift"]
software_types: ["llm-evaluation-harness", "prompt-regression-testing", "agentic-workflow"]
platforms_used: ["openai", "anthropic-claude", "autogen", "crewai", "langgraph", "oracle", "notion-ai"]
engagement_phases: ["evaluation-hardening", "production-rollout"]
summary: "AgentAssay tests non-deterministic agents with three-valued PASS, FAIL, and INCONCLUSIVE verdicts. It uses behavioral fingerprinting, sequential testing, and trace-first offline analysis to cut cost. Experiments used 5 models, 3 scenarios, and 7,605 trials."
key_takeaways: ["Non-deterministic agents need statistical verdicts, not binary assertions.", "Behavioral fingerprints detected regressions that binary testing missed.", "Trace-first analysis can remove live execution cost for many checks."]
evidence_tier: "T2"
evidence_note: "Named independent author preprint with first-hand experiments; no independent replication cited."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected deterministic binary pass/fail tests to catch regressions. The same agent configuration produced divergent behavior across runs, so binary tests missed regressions."
---

## Context

AgentAssay tests non-deterministic agents with three-valued PASS, FAIL, and INCONCLUSIVE verdicts. It uses behavioral fingerprinting, sequential testing, and trace-first offline analysis to cut cost. Experiments used 5 models, 3 scenarios, and 7,605 trials.



- **Other tools mentioned:** AgentAssay, AGENTASSERT, GPT-5.2, Claude Sonnet 4.6, Mistral-Large-3, Llama-4-Maverick, Phi-4, OpenAI Agents SDK

## What went wrong

- **Binary pass/fail tests missed behavioral regressions.** — *Root cause:* Agents are non-deterministic due to sampling, model updates, tool latency, and context effects.
- **Stochastic testing required many full agent runs.** — *Root cause:* Statistical detection needed about 100 trials per scenario at the stated error rates.

## How to respond

- **Replace binary verdicts with PASS, FAIL, and INCONCLUSIVE backed by confidence intervals.** — INCONCLUSIVE marks cases where evidence is insufficient to distinguish signal from noise. Trade-off: Requires multiple runs and statistical decision rules.
- **Map execution traces to compact behavioral fingerprint vectors.** — Multivariate detection found regressions that binary testing missed. Trade-off: Requires trace capture and vector comparison.
- **Use trace-first offline analysis on pre-recorded production traces.** — Offline analysis avoided new paid agent executions. Trade-off: Limited to recorded traces for offline checks.

## Measured outcomes and stack

- **Detection power: behavioral fingerprinting vs binary testing**: 0% → 86% *(first-hand)*
- **Trial reduction with SPRT**: 78% reduction *(first-hand)*
- **Cost savings with full pipeline via trace-first analysis**: 100% *(first-hand)*
- **Evaluation scale and cost**: 7,605 trials costing $227 *(first-hand)*
- **Stack:** models=GPT-5.2, Claude Sonnet 4.6, Mistral-Large-3, Llama-4-Maverick, Phi-4 | orchestration/RAG=AutoGen, CrewAI, LangGraph, OpenAI Agents SDK, AgentAssay | enterprise=n/a

## Playbook steps

- Record agent execution traces for production runs.
- Define regression as a statistically significant drop from baseline, not a single output mismatch.
- Use PASS, FAIL, and INCONCLUSIVE verdicts with confidence intervals.
- Apply behavioral fingerprinting to detect multivariate trace changes.
- Use sequential testing to stop early when evidence is sufficient.
- Run coverage, contract, and metamorphic checks offline on recorded traces first.
- **Trap / anti-pattern:** Use equality assertions on non-deterministic agent outputs.
- **Trap / anti-pattern:** Treat one run as proof of pass or fail.
- **Trap / anti-pattern:** Run full live regression suites when recorded traces can answer the check.
- **Ask on scoping call:** What baseline success rate and regression size must the test detect?
- **Ask on scoping call:** How many live trials can the budget support per scenario?
- **Ask on scoping call:** Are production traces available for offline analysis?
- **Ask on scoping call:** Which tools, prompts, models, and orchestration changes trigger a regression check?

## Key takeaways

- Non-deterministic agents need statistical verdicts, not binary assertions.

- Behavioral fingerprints detected regressions that binary testing missed.

- Trace-first analysis can remove live execution cost for many checks.

## Evidence

**T2** — Named independent author preprint with first-hand experiments; no independent replication cited.

## Source

[Varun Pratap Bhardwaj](https://arxiv.org/abs/2603.02601) · arxiv.org · 2026-03-03
