---
id: "fine-tuning-qwen3-5-9b-for-change-attribution"
title: "Fine-tuning Qwen3.5-9B for change attribution in production alerts"
author: "Scott Kramer, Junaid Ahmed"
organization: "Datadog"
date: "2026-09-23"
url: "https://www.datadoghq.com/blog/ai/investigate-production-alerts/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["latency-cost", "evaluation-measurement", "production-monitoring-drift"]
software_types: ["sre-incident-investigation", "fine-tuning-mlops"]
platforms_used: ["datadog", "datadog-bits-investigation", "mcp"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "Datadog fine-tuned Qwen3.5-9B on teacher traces from GLM-5.3 to attribute production alerts to recent changes. The student reached 87% of the teacher's recall at $0.003 per investigation. One 40 GB A100 GPU can support about 100,000 investigations per week."
key_takeaways: ["A specialized 9B student can retain most teacher recall for a narrow, repeatable task.", "Rejection sampling on proxy labels creates training data without manual annotation.", "Self-hosting the student cut cost from $0.06 to $0.003 per investigation in the evaluated setup.", "A production flywheel can expand the dataset when the teacher succeeds and the student fails."]
evidence_tier: "T2"
evidence_note: "Named Datadog engineers report first-hand internal experiments and costs."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected prompt engineering to make the smaller model reliable. Instead, Qwen3.5-9B searched too broadly, so they taught investigative behavior through fine-tuning on teacher traces."
---

## Context

Datadog fine-tuned Qwen3.5-9B on teacher traces from GLM-5.3 to attribute production alerts to recent changes. The student reached 87% of the teacher's recall at $0.003 per investigation. One 40 GB A100 GPU can support about 100,000 investigations per week.



- **Other tools mentioned:** Qwen3.5-9B, GLM-5.3, NVIDIA data flywheel blueprint

## What went wrong

- **Rules-based Relevant Changes had limited accuracy on complex incidents.** — *Root cause:* Rules-based retrieval could not reason deeply about available evidence.
- **Frontier-model agentic investigations were too expensive for every alert.** — *Root cause:* Multi-turn investigations with frontier models cost too much at scale.
- **Prompt engineering did not make Qwen3.5-9B reliable.** — *Root cause:* The model tended to search too broadly instead of narrowing around promising evidence.

## How they fixed it

- **Generated labeled examples from Bits Investigation conclusions without manual annotation.** — The repeatable workflow produced a growing set of usable training examples. Trade-off: Proxy labels reflect Bits associations, not independently verified causality.
- **Ran GLM-5.3 teacher three times per alert and kept only traces matching proxy labels.** — Rejection sampling selected successful investigation traces for training. Trade-off: Discarded non-matching traces reduced dataset size.
- **Fine-tuned Qwen3.5-9B with 16-bit LoRA, computing loss only on assistant responses.** — The student learned the teacher's investigative behavior at lower serving cost. Trade-off: Only adapter parameters updated, not all model weights.
- **Repeated the cycle when teacher predictions matched proxy labels but student predictions did not.** — Dataset grew from 100 to 186 examples over two rounds. Trade-off: Required retraining on expanded datasets from new production incidents.

## Measured outcomes and stack

- **Recall relative to GLM-5.3**: 87% of GLM-5.3 recall *(first-hand)*
- **Cost per investigation**: $0.06 API charges for GLM-5.3 → $0.003 self-hosted *(first-hand)*
- **Cost reduction**: $0.06 → $0.003 *(first-hand)*
- **Throughput per 40 GB A100 GPU**: Approximately 100,000 investigations per week *(first-hand)*
- **Bits conclusions referencing Change Tracking**: 20% *(first-hand)*
- **Stack:** models=Qwen3.5-9B student, GLM-5.3 teacher | orchestration/RAG=MCP Change Tracking tool, Bits Investigation, Rejection sampling fine-tuning, 16-bit LoRA | enterprise=Datadog monitors, Change Tracking

## Playbook steps

- Extract proxy labels from existing investigation conclusions and map referenced changes to change IDs.
- Constrain the teacher agent to a fixed tool set, turn limit, and context window.
- Run the teacher multiple times per alert and keep only traces matching proxy labels.
- Fine-tune the student with LoRA on assistant responses only.
- Compare teacher and student in production and add teacher traces where the student fails.
- Retrain on the expanded dataset and repeat.
- **Trap / anti-pattern:** Do not treat proxy labels from model conclusions as independently verified causality.
- **Trap / anti-pattern:** Do not rely on prompt engineering alone when a smaller model searches too broadly.
- **Trap / anti-pattern:** Do not run frontier models for every alert when a specialized smaller model can cover volume.
- **Ask on scoping call:** Does the task use a consistent tool set and objective across investigations?
- **Ask on scoping call:** Can production conclusions provide proxy labels without manual annotation?
- **Ask on scoping call:** Can the teacher investigation be constrained enough for a smaller model to learn it?
- **Ask on scoping call:** What recall loss is acceptable in exchange for lower cost per investigation?

## Key takeaways

- A specialized 9B student can retain most teacher recall for a narrow, repeatable task.

- Rejection sampling on proxy labels creates training data without manual annotation.

- Self-hosting the student cut cost from $0.06 to $0.003 per investigation in the evaluated setup.

- A production flywheel can expand the dataset when the teacher succeeds and the student fails.

## Evidence

**T2** — Named Datadog engineers report first-hand internal experiments and costs.

## Source

[Scott Kramer, Junaid Ahmed](https://www.datadoghq.com/blog/ai/investigate-production-alerts/) · Datadog · 2026-09-23
