---
id: "commercial-insurance-fraud-model-testing-cut-false-flags"
title: "Commercial Insurance Fraud Model Testing Cut False Flags 54%"
author: "TechnicalQA Editorial"
organization: "TechnicalQA"
date: "unknown"
url: "https://technicalqa.com/case-studies/commercial-insurance-ai-ml-testing-cut-fraud-flags-54"
source_type: "case-study"
industries: ["insurance"]
problem_types: ["data-quality-silos", "evaluation-measurement", "production-monitoring-drift", "latency-cost", "stakeholder-alignment"]
software_types: ["fine-tuning-mlops"]
platforms_used: ["snowflake", "airflow", "kubernetes", "aws-eks", "github", "docker", "slack"]
engagement_phases: ["discovery-scoping", "data-integration", "evaluation-hardening", "production-rollout"]
summary: "StoneGate Specialty Insurance routed too many clean claims to SIU review. Technical QA rebuilt model evaluation around operating thresholds and business queue impact. The team containerized preprocessing and added shadow and canary rollouts. False fraud flags fell 54% in 14 weeks."
key_takeaways: ["Threshold-level metrics predicted business impact better than AUC.", "Feature drift, not test flakiness, blocked the first automation attempt.", "Shadow and canary rollout made model changes safer for live claims."]
evidence_tier: "T3"
evidence_note: "Vendor case study with named customer StoneGate and named contact Dana Mercer."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected a healthy 0.87 AUC to mean the model worked. In reality, 37% of routed claims were cleared with no action and adjusters distrusted the score."
---

## Context

StoneGate Specialty Insurance routed too many clean claims to SIU review. Technical QA rebuilt model evaluation around operating thresholds and business queue impact. The team containerized preprocessing and added shadow and canary rollouts. False fraud flags fell 54% in 14 weeks.

- **Other tools mentioned:** FastAPI, Pytest, Great Expectations, k6, Jenkins

## What went wrong

- **37% of claims routed to SIU were later cleared with no action.** — *Root cause:* Evaluation used AUC only. No one measured precision at the operating threshold or false positives by state.
- **Same claim could receive two different scores before and after deployment.** — *Root cause:* Four versions of feature logic existed in Snowflake SQL, notebooks, Airflow, and FastAPI preprocessing.
- **Releases had no shadow traffic, canary, or business-outcome gate.** — *Root cause:* Model changes moved from notebook signoff to EKS with a Jenkins job and Slack approval.

## How they fixed it

- **Built a Python and Pytest harness that tested precision, recall, false-positive rate, and queue impact at the operating threshold.** — Tests became versioned, diffable, and runnable in GitHub Actions. Trade-off: Required masked production claims and synthetic edge cases instead of notebook-only checks.
- **Packaged preprocessing in Docker and moved shared transforms into a single Python library.** — Feature logic in CI matched production scoring. Trade-off: Rebuilding the shared preprocessing layer extended the engagement to 14 weeks.
- **Ran new models in shadow mode for 7 days, then a 10% canary on Kubernetes with automatic rollback guardrails.** — Live claim routing stayed protected while challenger models were tested. Trade-off: Added rollout controls for false positives, override rate, and p95 latency.

## Measured outcomes and stack

- **False fraud flags**: 37% → 17% *(vendor-claimed)*
- **SIU manual review backlog**: 4,800 → 2,832 *(vendor-claimed)*
- **Adjuster override rate**: 29% → 11% *(vendor-claimed)*
- **Model release validation time**: 9 days → 6 hours *(vendor-claimed)*
- **p95 scoring latency at 3x peak volume**: 640 ms → 180 ms *(vendor-claimed)*
- **Stack:** models=n/a | orchestration/RAG=Airflow, GitHub Actions, Pytest evaluation harness | enterprise=Snowflake, FastAPI scoring service, Kubernetes / EKS

## Playbook steps

- Test thresholds against queue capacity and operating threshold, not offline accuracy alone.
- Containerize preprocessing so CI feature logic matches production scoring.
- Add slice tests by state, product, and claim size before every release.
- Use shadow mode and canary rollout for models that can delay legitimate claims.
- Mask production claims and add synthetic edge cases instead of stale fixtures.
- **Trap / anti-pattern:** Using AUC as the only release gate.
- **Trap / anti-pattern:** Keeping separate feature logic in notebooks, Airflow, and the scoring service.
- **Trap / anti-pattern:** Approving releases with a Slack thumbs-up and no rollback guardrails.
- **Trap / anti-pattern:** Relying on record-and-playback fixtures for fast-changing claim data.
- **Ask on scoping call:** What precision and false-positive rate matter at the actual operating threshold?
- **Ask on scoping call:** How many flagged claims are cleared with no action today?
- **Ask on scoping call:** Where does feature logic live, and does CI use the same code as production?
- **Ask on scoping call:** What queue capacity and latency guardrails should trigger rollback?

## Key takeaways

- Threshold-level metrics predicted business impact better than AUC.

- Feature drift, not test flakiness, blocked the first automation attempt.

- Shadow and canary rollout made model changes safer for live claims.

## Evidence

**T3** — Vendor case study with named customer StoneGate and named contact Dana Mercer.

## Source

[TechnicalQA Editorial](https://technicalqa.com/case-studies/commercial-insurance-ai-ml-testing-cut-fraud-flags-54) · TechnicalQA · unknown
