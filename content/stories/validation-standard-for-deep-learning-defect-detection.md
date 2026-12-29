---
id: "validation-standard-for-deep-learning-defect-detection"
title: "Validation standard for deep learning defect detection on high-speed production lines"
author: "Kanan Mikayilov, Latafat Abbas Gardashova"
organization: "Journal of Kryvyi Rih National University"
date: "2025-11-02"
url: "https://doi.org/10.31721/2306-5451-2025-2-23-46-58"
source_type: "research-paper"
industries: ["manufacturing"]
problem_types: ["evaluation-measurement", "latency-cost", "production-monitoring-drift", "visual-inspection-quality"]
software_types: ["computer-vision-inspection", "llm-evaluation-harness"]
platforms_used: []
engagement_phases: ["discovery-scoping", "evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "The study proposes a validation standard for deep learning defect detection tied to production risk. It prioritizes recall at very low false-positive rates and p95/p99 latency limits. Structured validation and online threshold calibration reduced errors under operating shifts."
key_takeaways: ["Recall at very low false-positive rates predicted field outcomes better than accuracy.", "Latency gates determined realised throughput and error counts.", "Threshold-only online calibration capped shift-induced losses.", "Auditable variation, explainability, uptime, and rollback indicators support commissioning."]
evidence_tier: "T1"
evidence_note: "Peer-reviewed journal article with named authors and DOI."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Laboratory metrics such as overall accuracy were expected to predict field outcomes. In practice, accuracy correlated weakly, while recall at very low false-positive rates correlated strongly with field-proximal outcomes."
---

## Context

The study proposes a validation standard for deep learning defect detection tied to production risk. It prioritizes recall at very low false-positive rates and p95/p99 latency limits. Structured validation and online threshold calibration reduced errors under operating shifts.

## What went wrong

- **Laboratory metrics failed to predict field outcomes.** — *Root cause:* Domain shift and tight cycle-time budgets were not reflected in standard reporting.
- **Recall fell under controlled operating shifts without adaptation.** — *Root cause:* Model thresholds did not adapt to operating changes.
- **Slower latency coincided with lower throughput and higher errors.** — *Root cause:* Configuration exceeded p95/p99 latency acceptance limits.

## How to respond

- **Prioritise recall at very low false-positive rates and partial AUC over the 0-5% false-positive band.** — These metrics showed the strongest correlation with field-proximal outcomes. Trade-off: Requires reporting in low-FPR regions that many studies omit.
- **Enforce p95 approximately 75 ms and p99 approximately 100 ms as acceptance gates.** — The faster configuration sustained higher realised throughput. Trade-off: May reject more accurate but slower configurations.
- **Apply lightweight online threshold-only calibration.** — Shift-induced recall loss fell from 12.9-16.2% to 4.1-6%. Trade-off: Calibration is limited to thresholds, not full model adaptation.

## Measured outcomes and stack

- **False positives per ten thousand units**: 84 → 66 *(independent)*
- **False negatives**: 61 → 49 *(independent)*
- **Realised throughput at p95 75 ms / p99 100 ms**: 810 parts per minute *(independent)*
- **Throughput at 141 ms / 171 ms configuration**: 540 parts per minute *(independent)*
- **Correlation of recall at very low FPR with field-proximal outcomes**: 0.85-0.88 *(independent)*
- **Correlation of overall accuracy with field-proximal outcomes**: 0.38-0.42 *(independent)*
- **Stack:** models=Deep learning defect detection models | orchestration/RAG=Digital-twin evaluation of high-speed inspection streams | enterprise=n/a

## Playbook steps

- Report recall at very low false-positive rates and partial AUC over the 0-5% band.
- Set p95 and p99 latency gates before throughput acceptance.
- Test under controlled operating shifts with and without adaptation.
- Apply online threshold-only calibration and measure recall and precision-recall harmonic mean.
- Record variation, inter-operator threshold variance, explainability compliance, uptime, and rollback behaviour.
- **Trap / anti-pattern:** Use overall accuracy as the main acceptance metric.
- **Trap / anti-pattern:** Report mean latency instead of p95/p99 tail latency.
- **Trap / anti-pattern:** Skip low-FPR reporting and cross-study comparability checks.
- **Trap / anti-pattern:** Treat explainability as qualitative saliency only.
- **Ask on scoping call:** What false-positive rate defines acceptable operation on this line?
- **Ask on scoping call:** What p95 and p99 latency limits sustain required throughput?
- **Ask on scoping call:** Which operating shifts must validation cover?
- **Ask on scoping call:** What explainability overlap threshold will commissioning require?

## Key takeaways

- Recall at very low false-positive rates predicted field outcomes better than accuracy.

- Latency gates determined realised throughput and error counts.

- Threshold-only online calibration capped shift-induced losses.

- Auditable variation, explainability, uptime, and rollback indicators support commissioning.

## Evidence

**T1** — Peer-reviewed journal article with named authors and DOI.

## Source

[Kanan Mikayilov, Latafat Abbas Gardashova](https://doi.org/10.31721/2306-5451-2025-2-23-46-58) · Journal of Kryvyi Rih National University · 2025-11-02
