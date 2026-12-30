---
id: "fine-tuning-a-4b-llm-for-stripe-risk-assessment"
title: "Fine-tuning a 4B LLM for Stripe risk assessment"
author: "Luvsandondov Lkhamsuren, Adrian Lam"
organization: "Stripe"
date: "2026-10-09"
url: "https://stripe.dev/blog/training-llms-for-risk-assessment"
source_type: "engineering-blog"
industries: ["financial-services"]
problem_types: ["evaluation-measurement", "model-capability-gaps", "hallucination-reliability"]
software_types: ["fine-tuning-mlops"]
platforms_used: ["stripe"]
engagement_phases: ["prototype-poc", "evaluation-hardening"]
summary: "Stripe tested prompted LLMs for fraud risk assessment. Prompted models trailed human reviewers on precision at the same recall. Supervised fine-tuning on serialized account records improved average precision over prompting."
key_takeaways: ["Domain-guided prompting improved over zero-shot but trailed humans.", "Labels-only fine-tuning beat prompting on average precision.", "Fine-tuning improved benign-signal representation more than risk-signal representation."]
evidence_tier: "T2"
evidence_note: "Named Stripe engineers report first-hand internal risk-model fine-tuning experiments."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Stripe expected prompting with domain guidance to approach human review. Prompting reached 0.706 precision versus 0.790 for human review at the same recall."
---

## Context

Stripe tested prompted LLMs for fraud risk assessment. Prompted models trailed human reviewers on precision at the same recall. Supervised fine-tuning on serialized account records improved average precision over prompting.

## What went wrong

- **Zero-shot and domain-guided prompting underperformed human review.** — *Root cause:* Pretraining distribution differed from Stripe risk distribution.
- **Base model representations carried little information about legitimate businesses.** — *Root cause:* Benign signals were close to chance before fine-tuning.

## How they fixed it

- **Serialized card payments, money movement, and account activity into a text account record.** — One model could reason jointly over numerical, categorical, text, and time-series features. Trade-off: Results apply to accounts selected for review, not all businesses.
- **Fine-tuned the 4B model with labels-only supervised fine-tuning.** — Weight updates captured domain nuances not conveyed in written guidelines. Trade-off: Required internal labeled review data.
- **Derived a continuous fraud score by normalizing fraud and non-fraud token probabilities.** — The score allowed ranking and threshold selection for human review routing. Trade-off: Score depends on single-token class labels.

## Measured outcomes and stack

- **Precision at human-review recall, zero-shot**: 0.487 *(first-hand)*
- **Precision at human-review recall, domain-guided prompting**: 0.706 *(first-hand)*
- **Precision at human-review recall, human review**: 0.790 *(first-hand)*
- **Average precision gain of fine-tuned model over domain-guided prompting**: approximately 24% higher *(first-hand)*
- **Linear-probe ROC-AUC for benign signals**: 0.583 → 0.642 *(first-hand)*
- **Stack:** models=Open-weight 4B-parameter LLM | orchestration/RAG=Feature serializer converting heterogeneous features to text | enterprise=n/a

## Playbook steps

- Serialize heterogeneous account features into one text record.
- Compare zero-shot and domain-guided prompting against human review.
- Fine-tune on internal review labels only.
- Compute risk scores from normalized label-token probabilities.
- Probe hidden representations to check benign and risk signal access.
- **Trap / anti-pattern:** Do not read review-cohort precision as performance across all businesses.
- **Trap / anti-pattern:** Do not rely on verbalized probabilities from prompted models for high-stakes ranking.
- **Ask on scoping call:** What labeled review data exists for fine-tuning?
- **Ask on scoping call:** Which features are used in human review?
- **Ask on scoping call:** What precision and recall tradeoff routes cases to reviewers?

## Key takeaways

- Domain-guided prompting improved over zero-shot but trailed humans.

- Labels-only fine-tuning beat prompting on average precision.

- Fine-tuning improved benign-signal representation more than risk-signal representation.

## Evidence

**T2** — Named Stripe engineers report first-hand internal risk-model fine-tuning experiments.

## Source

[Luvsandondov Lkhamsuren, Adrian Lam](https://stripe.dev/blog/training-llms-for-risk-assessment) · Stripe · 2026-10-09
