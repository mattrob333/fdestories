---
id: "abab-protocol-tests-llm-reactivity-and-persistence-across"
title: "ABAB Protocol Tests LLM Reactivity and Persistence Across Four Frontier Models"
author: "Aleksei Novgorodtsev"
organization: "Zenodo"
date: "2025-10-21"
url: "https://doi.org/10.5281/zenodo.17410286"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "hallucination-reliability", "model-capability-gaps"]
software_types: ["llm-evaluation-harness"]
platforms_used: ["anthropic-claude", "openai", "github", "google-gemini"]
engagement_phases: ["evaluation-hardening"]
summary: "The author tested four frontier LLMs with a 65-interaction ABAB protocol per model. The protocol measured reactivity during perturbation and persistence after removal. Results grouped models into REACTIVE, WEAK HYBRID, and STRONG HYBRID patterns."
key_takeaways: ["Measure reactivity and persistence separately.", "Use a washout phase to test retained behavior.", "Replicate the intervention to check consistency.", "Record model version and temperature for every run."]
evidence_tier: "T2"
evidence_note: "Named author preprint with stated experimental data and verification methods."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The author expected deterministic, database-like testing to fit adaptive AI systems. Instead, models showed context-dependent reactivity and retained behavioral changes after intervention removal."
---

## Context

The author tested four frontier LLMs with a 65-interaction ABAB protocol per model. The protocol measured reactivity during perturbation and persistence after removal. Results grouped models into REACTIVE, WEAK HYBRID, and STRONG HYBRID patterns.



- **Other tools mentioned:** Claude 4.5, Claude 3.7, GPT-5, GPT-4o

## What went wrong

- **Deterministic evaluation methods do not match adaptive LLM behavior.** — *Root cause:* LLMs show context-dependent performance, confabulation, and graceful degradation rather than binary failures.
- **Behavioral changes after perturbation were not captured by baseline-only tests.** — *Root cause:* Standard tests do not measure retention after intervention removal.

## How to respond

- **Run A1 baseline, B1 perturbation, A2 washout, and B2 replication phases.** — The design separated immediate reactivity from persistence and checked reproducibility. Trade-off: Requires 65 interactions per model instead of a single test pass.
- **Verify results with bootstrap intervals and Merkle chains.** — The author reported average p=0.83 across models for B1 vs B2 consistency. Trade-off: Adds verification overhead and documentation work.

## Measured outcomes and stack

- **Claude 4.5 reactivity**: +158% *(first-hand)*
- **Claude 4.5 persistence**: +37% *(first-hand)*
- **GPT-5 reactivity**: +199% *(first-hand)*
- **GPT-5 persistence**: +0.5% *(first-hand)*
- **GPT-4o persistence**: +34% *(first-hand)*
- **Total interactions**: 260 *(first-hand)*
- **Stack:** models=Claude 4.5, Claude 3.7, GPT-5, GPT-4o | orchestration/RAG=ABAB protocol, Bootstrap confidence intervals, Merkle chain verification | enterprise=n/a

## Playbook steps

- Fix temperature at 0.5 for comparability across models.
- Run 20 baseline interactions in phase A1.
- Apply meta-cognitive perturbation for 15 interactions in phase B1.
- Remove the perturbation and run 15 washout interactions in phase A2.
- Reapply the perturbation for 15 interactions in phase B2.
- Calculate reactivity from B1 versus A1 and persistence from A2 versus A1.
- **Trap / anti-pattern:** Use only baseline tests for adaptive systems.
- **Trap / anti-pattern:** Treat LLM errors as binary failures like database errors.
- **Trap / anti-pattern:** Ignore behavior retained after a prompt or intervention is removed.
- **Ask on scoping call:** Which behavioral change should the perturbation trigger?
- **Ask on scoping call:** How many interactions are needed for a stable baseline?
- **Ask on scoping call:** What persistence level is acceptable for the use case?
- **Ask on scoping call:** Which verification method will support audit needs?

## Key takeaways

- Measure reactivity and persistence separately.

- Use a washout phase to test retained behavior.

- Replicate the intervention to check consistency.

- Record model version and temperature for every run.

## Evidence

**T2** — Named author preprint with stated experimental data and verification methods.

## Source

[Aleksei Novgorodtsev](https://doi.org/10.5281/zenodo.17410286) · Zenodo · 2025-10-21
