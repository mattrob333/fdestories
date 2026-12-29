---
id: "production-agentic-evaluation-framework-seven-failure"
title: "Production Agentic Evaluation Framework: Seven Failure Modes Standard Metrics Miss"
author: "Mukund Pandey"
organization: "arxiv.org"
date: "2026-05-02"
url: "https://arxiv.org/abs/2605.01604"
source_type: "research-paper"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "production-monitoring-drift", "hallucination-reliability"]
software_types: ["llm-evaluation-harness", "agentic-workflow"]
platforms_used: ["github", "openai-gpt-4"]
engagement_phases: ["evaluation-hardening", "production-rollout"]
summary: "Existing LLM benchmarks test single sessions in lab settings. They do not test continuous production operation. The paper proposes PAEF, a five-dimension framework for continuous evaluation on production traffic."
key_takeaways: ["Production agentic evaluation must run continuously on live traffic.", "Standard metrics missed four of seven failure modes entirely.", "Tool health and decision quality must be evaluated together."]
evidence_tier: "T5"
evidence_note: "Single-author independent preprint on arXiv, not peer-reviewed in the excerpt."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected standard metrics and agentic benchmarks to detect production failures. In reality, standard metrics missed four of seven failure modes entirely and detected three others only after a lag."
---

## Context

Existing LLM benchmarks test single sessions in lab settings. They do not test continuous production operation. The paper proposes PAEF, a five-dimension framework for continuous evaluation on production traffic.



- **Other tools mentioned:** HELM, MT-Bench, AgentBench, BIG-bench, ROUGE, BERTScore, WebArena, SWE-bench, PAEF, Evidently AI

## What went wrong

- **Standard metrics fail to detect production agentic failure modes.** — *Root cause:* Benchmarks are episodic and single-session. They do not model sequential decisions, tool dependencies, or temporal drift.
- **Silent fallback produced structurally valid but incomplete responses.** — *Root cause:* An upstream profile service timed out intermittently. The system used cached or defaulted values without surfacing explicit failures.
- **Downstream eligibility logic applied full confidence to incomplete inputs.** — *Root cause:* Downstream logic assumed inputs were complete. System logs showed no failures.

## How to respond

- **Propose PAEF as a five-dimension framework for continuous evaluation on production traffic.** — The paper states PAEF is designed for continuous evaluation rather than episodic benchmark runs.
- **Correlate tool latency spikes with downstream decision drift.** — The paper states only this intersection reveals degradation when output-level metrics remain stable.

## Measured outcomes and stack

- **Failure modes missed entirely by standard metrics**: 4 of 7 *(unverified)*
- **Failure modes detected only after lag**: 3 of 7 *(unverified)*
- **Failure modes in production taxonomy**: 7 *(unverified)*
- **Stack:** models=n/a | orchestration/RAG=PAEF | enterprise=n/a

## Playbook steps

- List production failure modes that episodic benchmarks do not cover.
- Test whether ROUGE, BERTScore, accuracy, and AUC detect each mode.
- Evaluate on production traffic continuously, not only in benchmark runs.
- Correlate tool health metrics with decision quality metrics.
- Check for silent fallback to cached or defaulted values.
- **Trap / anti-pattern:** Treat a passing episodic benchmark as proof of production reliability.
- **Trap / anti-pattern:** Rely on output-level metrics when tool failures produce no error signal.
- **Trap / anti-pattern:** Assume downstream logic receives complete inputs after an upstream timeout.
- **Ask on scoping call:** Which failure modes occur over long horizons, not single sessions?
- **Ask on scoping call:** What tool failures trigger silent fallback?
- **Ask on scoping call:** How do you detect drift without ground truth for long-horizon tasks?

## Key takeaways

- Production agentic evaluation must run continuously on live traffic.

- Standard metrics missed four of seven failure modes entirely.

- Tool health and decision quality must be evaluated together.

## Evidence

**T5** — Single-author independent preprint on arXiv, not peer-reviewed in the excerpt.

## Source

[Mukund Pandey](https://arxiv.org/abs/2605.01604) · arxiv.org · 2026-05-02
