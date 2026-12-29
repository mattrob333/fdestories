---
id: "case-aware-llm-as-a-judge-evaluation-for-enterprise-multi"
title: "Case-Aware LLM-as-a-Judge Evaluation for Enterprise Multi-Turn RAG"
author: "Mukul Chhabra, Luigi Medrano, Arush Verma"
organization: "Dell Technologies"
date: "2026-02-23"
url: "https://arxiv.org/abs/2602.20379"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "llm-as-judge-bias", "hallucination-reliability"]
software_types: ["rag-enterprise-search", "llm-evaluation-harness"]
platforms_used: ["openai", "openai-gpt-4", "azure", "azure-openai"]
engagement_phases: ["evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "The paper targets multi-turn, case-based enterprise RAG in technical support and IT operations. It proposes a case-aware LLM-as-a-Judge framework with eight metrics and severity-aware scoring. The judge uses deterministic prompting and strict JSON output for batch evaluation, regression testing, and production monitoring."
key_takeaways: ["Enterprise RAG evaluation must be case-aware and multi-turn, not benchmark-style single-turn.", "Separate retrieval, grounding, utility, precision, and workflow alignment to get actionable diagnostics.", "Deterministic JSON judge output supports regression testing and production monitoring."]
evidence_tier: "T2"
evidence_note: "Named Dell Technologies authors present a preprint with a described framework and comparative study."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected generic proxy metrics such as faithfulness and relevance to guide enterprise RAG improvement. Those metrics gave ambiguous signals and missed case misidentification, workflow misalignment, and partial resolution."
---

## Context

The paper targets multi-turn, case-based enterprise RAG in technical support and IT operations. It proposes a case-aware LLM-as-a-Judge framework with eight metrics and severity-aware scoring. The judge uses deterministic prompting and strict JSON output for batch evaluation, regression testing, and production monitoring.



- **Other tools mentioned:** RAGAS, RAGChecker

## What went wrong

- **Generic RAG metrics conflated retrieval accuracy, grounding, and resolution quality.** — *Root cause:* Benchmark-style and single-turn frameworks did not model multi-turn case history, structured identifiers, or workflow order.
- **Relevant or grounded responses could still fail case resolution or violate troubleshooting order.** — *Root cause:* Metrics did not explicitly capture case/workflow alignment and precision integrity for identifiers such as error codes and versions.
- **Score inflation reduced diagnostic clarity across heterogeneous enterprise cases.** — *Root cause:* Generic scoring did not weight severity of operational failures.

## How to respond

- **Condition the judge on multi-turn history, case metadata, and retrieved evidence.** — The framework exposed retrieval mismatch, hallucination, case misidentification, and workflow misalignment.
- **Use eight metrics separating retrieval quality, grounding fidelity, answer utility, precision integrity, and case/workflow alignment.** — Separated signals gave more actionable diagnostics than generic proxy metrics in the comparative study.
- **Apply severity-aware scoring and deterministic prompting with strict JSON outputs.** — The design reduced score inflation and enabled scalable batch evaluation, regression testing, and production monitoring.

## Measured outcomes and stack

- **Stack:** models=Two instruction-tuned models (unnamed in excerpt) | orchestration/RAG=Case-aware LLM-as-a-Judge, Deterministic prompting with strict JSON outputs | enterprise=n/a

## Playbook steps

- Define enterprise failure modes before choosing metrics: case misidentification, workflow misalignment, partial resolution, identifier errors.
- Condition the judge on multi-turn history, case metadata, and retrieved evidence only.
- Score each turn with separate retrieval, grounding, utility, precision, and case/workflow metrics.
- Apply severity-aware scoring to reduce inflation on operationally critical failures.
- Enforce deterministic prompting and strict JSON output for auditability and batch runs.
- Use the framework for regression testing and production monitoring, not only offline benchmarks.
- **Trap / anti-pattern:** Rely on faithfulness and relevance alone for multi-turn support RAG.
- **Trap / anti-pattern:** Treat a relevant or grounded answer as resolved without checking workflow alignment.
- **Trap / anti-pattern:** Use free-form judge output that blocks batch evaluation and audit review.
- **Ask on scoping call:** Which structured identifiers must the system preserve exactly, such as error codes and versions?
- **Ask on scoping call:** What workflow order or resolution steps must each turn follow?
- **Ask on scoping call:** How do you define partial resolution across turns?
- **Ask on scoping call:** Which failures need higher severity weight in scoring?

## Key takeaways

- Enterprise RAG evaluation must be case-aware and multi-turn, not benchmark-style single-turn.

- Separate retrieval, grounding, utility, precision, and workflow alignment to get actionable diagnostics.

- Deterministic JSON judge output supports regression testing and production monitoring.

## Evidence

**T2** — Named Dell Technologies authors present a preprint with a described framework and comparative study.

## Source

[Mukul Chhabra, Luigi Medrano, Arush Verma](https://arxiv.org/abs/2602.20379) · Dell Technologies · 2026-02-23
