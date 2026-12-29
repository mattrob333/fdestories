---
id: "intraoperative-ml-model-for-colorectal-anastomotic"
title: "Intraoperative ML model for colorectal anastomotic leakage integrated into Epic in shadow mode"
author: "Sara Ben Hmido"
organization: "BMJ Health & Care Informatics"
date: "2026-02-24"
url: "https://informatics.bmj.com/content/33/1/e101831"
source_type: "research-paper"
industries: ["healthcare"]
problem_types: ["evaluation-measurement", "user-adoption-change-mgmt", "production-monitoring-drift"]
software_types: ["clinical-workflow-automation"]
platforms_used: ["epic", "azure"]
engagement_phases: ["prototype-poc", "data-integration", "evaluation-hardening", "production-rollout"]
summary: "The team integrated an intraoperative machine learning model into Epic at one academic centre. The model used 28 data elements from patient records, monitoring equipment, and structured OR observations. Data refreshed every 15 minutes and predictions ran in shadow mode. Staff rated usability at a mean SUS score of 79.2."
key_takeaways: ["Real-time Epic integration generated predictions in every pilot procedure.", "Staff rated the interface as easy to use despite the small sample.", "Responsiveness needs improvement before visible clinical use.", "Regulatory planning and performance monitoring are required for deployment."]
evidence_tier: "T1"
evidence_note: "Peer-reviewed BMJ journal article reporting a single-centre pilot."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected real-time intraoperative prediction inside the EHR to be feasible and usable. The pilot showed reliable access and prediction generation in all cases, but prediction responsiveness scored lower than access speed and clarity."
---

## Context

The team integrated an intraoperative machine learning model into Epic at one academic centre. The model used 28 data elements from patient records, monitoring equipment, and structured OR observations. Data refreshed every 15 minutes and predictions ran in shadow mode. Staff rated usability at a mean SUS score of 79.2.



- **Other tools mentioned:** Nebula cloud platform, Epic Chronicles, Epic Reporting Workbench, Epic OpTime

## What went wrong

- **Prediction responsiveness scored lower than access speed and clarity.** — *Root cause:* Not stated in excerpt.
- **Findings may not generalise to other hospitals or EHRs.** — *Root cause:* Single-centre pilot with small sample size.

## How they fixed it

- **Embedded the interface in Epic Chronicles to extract real-time data directly from the patient record.** — Avoided periodic database loads that are often not real time. Trade-off: Requires adaptation for other EHR environments.
- **Ran the model in shadow mode with outputs blinded.** — Allowed technical and usability testing without affecting clinical decision-making. Trade-off: Predictions did not influence intraoperative decisions during the pilot.
- **Transferred encrypted, pseudonymised data to the cloud for processing.** — Enabled cloud model processing while protecting patient data. Trade-off: Not stated in excerpt.

## Measured outcomes and stack

- **Mean System Usability Scale score**: 79.2 *(first-hand)*
- **Procedures with interface access**: 15 of 15 (100%) *(first-hand)*
- **Survey response rate**: approximately 75% (9 of 12) *(first-hand)*
- **Stack:** models=machine learning predictive model for colorectal anastomotic leakage | orchestration/RAG=Epic Reporting Workbench, Nebula cloud platform | enterprise=Epic EHR, Epic Chronicles, Epic OpTime

## Playbook steps

- Collect 28 required variables from patient records, monitoring equipment, and structured OR observations.
- Refresh data every 15 minutes and transfer encrypted, pseudonymised data to the cloud model.
- Return predictions to the Epic OpTime monitor interface.
- Run initially in shadow mode with outputs blinded.
- Measure usability with SUS and diagnostic items for access, clarity, responsiveness, workflow impact, safety, and training.
- Plan regulatory and quality-management monitoring before real-time clinical activation.
- **Trap / anti-pattern:** Do not assume single-centre usability results generalise to other hospitals or EHRs.
- **Trap / anti-pattern:** Do not activate visible predictions without prospective evaluation and quality-management monitoring.
- **Ask on scoping call:** Which EHR and OR systems must supply real-time data?
- **Ask on scoping call:** How many data elements are required before a prediction can run?
- **Ask on scoping call:** Should the first deployment run in shadow mode with blinded outputs?
- **Ask on scoping call:** What latency is acceptable from data refresh to output?

## Key takeaways

- Real-time Epic integration generated predictions in every pilot procedure.

- Staff rated the interface as easy to use despite the small sample.

- Responsiveness needs improvement before visible clinical use.

- Regulatory planning and performance monitoring are required for deployment.

## Evidence

**T1** — Peer-reviewed BMJ journal article reporting a single-centre pilot.

## Source

[Sara Ben Hmido](https://informatics.bmj.com/content/33/1/e101831) · BMJ Health & Care Informatics · 2026-02-24
