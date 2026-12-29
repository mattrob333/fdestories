---
id: "deploying-chartwatch-early-warning-system-into-clinical"
title: "Deploying CHARTwatch early warning system into clinical practice"
author: "Chloé Pou-Prom"
organization: "St. Michael's Hospital, Unity Health Toronto"
date: "2022-09-05"
url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9483018/"
source_type: "research-paper"
industries: ["healthcare"]
problem_types: ["production-monitoring-drift", "data-quality-silos", "user-adoption-change-mgmt", "evaluation-measurement"]
software_types: ["clinical-workflow-automation", "decision-intelligence-platform"]
platforms_used: []
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "The team deployed CHARTwatch to predict patient deterioration risk in real time. The system sent risk scores to physicians and nurses. The model kept strong performance for 19 months and infrastructure stayed online over 99% of the first year."
key_takeaways: ["Silent testing, monitoring, and end-user engagement were critical for deployment success.", "The deployment adhered to all 10 GMLP guiding principles but found gaps in that guidance.", "Evaluation of clinical outcomes and protocol adherence was still underway at publication."]
evidence_tier: "T1"
evidence_note: "Peer-reviewed original research in Frontiers in Digital Health."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected high test performance to transfer to production. Production data, lab measurement changes, and unstable database connections created deployment risks that required silent testing and monitoring."
---

## Context

The team deployed CHARTwatch to predict patient deterioration risk in real time. The system sent risk scores to physicians and nurses. The model kept strong performance for 19 months and infrastructure stayed online over 99% of the first year.



- **Other tools mentioned:** CHARTwatch, MARS

## What went wrong

- **Unstable database connections during deployment**
- **Changes in how a critical lab is measured**
- **Deployment of a clinical system during a pandemic**
- **Risk of performance drop from test data to production data** — *Root cause:* Changes in data formats, timing, and context

## How they fixed it

- **Ran a silent testing period before live use** — Silent deployment heldout test data showed AUC 0.79 before production exposure
- **Created robust downtime protocols** — Deployment identified downtime handling as a gap in GMLP guidance
- **Engaged end-users closely during deployment** — End-user adoption drives success of clinical deployments
- **Imputed missing data with last observation carried forward, then mean imputation** — Addressed missingness in input data processing
- **Used MARS scores for each 6-hour window, then logistic regression on score features** — Achieved similar performance to more complex models Trade-off: Simpler than more complex ML models tested

## Measured outcomes and stack

- **Real-time AUC in first 19 months**: 0.76 *(first-hand)*
- **Silent deployment heldout AUC**: 0.79 *(first-hand)*
- **Infrastructure uptime in first year**: >99% *(first-hand)*
- **Stack:** models=Time-aware MARS model, Logistic regression | orchestration/RAG=Real-time data extraction and risk score delivery | enterprise=n/a

## Playbook steps

- Build end-to-end infrastructure from data extraction to real-time risk score delivery.
- Run a silent testing period and compare heldout performance to live performance.
- Monitor model performance, workflow adherence, and uptime after rollout.
- Create downtime protocols before production use.
- Engage physicians and nurses early and maintain engagement during deployment.
- **Trap / anti-pattern:** Assume test performance transfers unchanged to production data.
- **Trap / anti-pattern:** Skip silent testing before exposing scores to clinicians.
- **Trap / anti-pattern:** Deploy without downtime protocols.
- **Trap / anti-pattern:** Treat GMLP guidance as complete; it lacked detail on silent testing, downtime, and engagement.
- **Ask on scoping call:** What data formats, timing, and lab measurement changes can occur in production?
- **Ask on scoping call:** How will scores reach physicians and nurses without disrupting workflow?
- **Ask on scoping call:** What downtime protocol applies if database connections fail?
- **Ask on scoping call:** How will the team measure workflow adherence and clinical outcomes?

## Key takeaways

- Silent testing, monitoring, and end-user engagement were critical for deployment success.

- The deployment adhered to all 10 GMLP guiding principles but found gaps in that guidance.

- Evaluation of clinical outcomes and protocol adherence was still underway at publication.

## Evidence

**T1** — Peer-reviewed original research in Frontiers in Digital Health.

## Source

[Chloé Pou-Prom](https://pmc.ncbi.nlm.nih.gov/articles/PMC9483018/) · St. Michael's Hospital, Unity Health Toronto · 2022-09-05
