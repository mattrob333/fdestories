---
id: "deeptriage-automated-incident-transfer-for-azure-cloud"
title: "DeepTriage: Automated Incident Transfer for Azure Cloud Services"
author: "Phuong Thao Pham, Vivek Jain, Lukas Dauterman, Justin Ormont, Navendu Jain"
organization: "Microsoft"
date: "2020-08-20"
url: "https://arxiv.org/abs/2012.03665"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["data-quality-silos", "production-monitoring-drift", "evaluation-measurement"]
software_types: ["sre-incident-investigation"]
platforms_used: ["azure"]
engagement_phases: ["prototype-poc", "data-integration", "evaluation-hardening", "production-rollout"]
summary: "Microsoft built DeepTriage to recommend the responsible team for Azure incidents. The system uses an ensemble of gradient boosted classifiers, clustering methods, and deep neural networks. It has run in Azure since October 2017 and serves thousands of teams daily."
key_takeaways: ["Incorrect triage can increase mitigation time by 10x.", "An ensemble handled diverse incident data better than a single approach.", "Production deployment required trust and scale work, not only model accuracy."]
evidence_tier: "T2"
evidence_note: "Named Microsoft authors report first-hand deployment in Azure."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected automated triage to scale across many teams and data types. In practice, imbalance, diverse inputs, production scale, and engineer trust blocked simple models."
---

## Context

Microsoft built DeepTriage to recommend the responsible team for Azure incidents. The system uses an ensemble of gradient boosted classifiers, clustering methods, and deep neural networks. It has run in Azure since October 2017 and serves thousands of teams daily.

## What went wrong

- **Highly imbalanced incident distribution across a large number of teams** — *Root cause:* New teams generate fewer incidents than older services
- **Wide variety in formats of input data or data sources** — *Root cause:* Logs, stacktraces, performance counters, service-level indicators, diagnostics, queries, and discussions
- **Incorrect assignment increases time to mitigate** — *Root cause:* Incident rerouting between teams while customers are impacted
- **Engineers distrust machine learning recommendations** — *Root cause:* Gap between model output and engineer decision-making

## How to respond

- **Combine gradient boosted classifiers, clustering methods, and deep neural networks in an ensemble** — Ensemble handles different types of incident data
- **Scale service to handle incident routing for all cloud services** — Applied best practices and state-of-the-art frameworks

## Measured outcomes and stack

- **F1 score on real Azure incidents**: 82.9% *(first-hand)*
- **F1 score for highly impacted incidents**: 76.3% -- 91.3% *(first-hand)*
- **Time to mitigate increase from incorrect assignment**: 10x *(first-hand)*
- **Stack:** models=gradient boosted classifiers, clustering methods, deep neural networks | orchestration/RAG=ensemble model | enterprise=Azure incident management system

## Playbook steps

- Collect incident data from monitors and customer reports.
- Normalize diverse inputs including logs, stacktraces, and diagnostics.
- Train an ensemble for team recommendation.
- Evaluate on real incidents, including highly impacted cases.
- Deploy to production and monitor engineer trust and rerouting.
- **Trap / anti-pattern:** Use rule-based triage that does not evolve with services.
- **Trap / anti-pattern:** Assume a single model handles all incident data types.
- **Trap / anti-pattern:** Ignore class imbalance from new teams.
- **Ask on scoping call:** How many teams receive incidents and how imbalanced is the data?
- **Ask on scoping call:** What input types must the triage system process?
- **Ask on scoping call:** What F1 threshold is required for highly impacted incidents?
- **Ask on scoping call:** How will engineers review and trust recommendations?

## Key takeaways

- Incorrect triage can increase mitigation time by 10x.

- An ensemble handled diverse incident data better than a single approach.

- Production deployment required trust and scale work, not only model accuracy.

## Evidence

**T2** — Named Microsoft authors report first-hand deployment in Azure.

## Source

[Phuong Thao Pham, Vivek Jain, Lukas Dauterman, Justin Ormont, Navendu Jain](https://arxiv.org/abs/2012.03665) · Microsoft · 2020-08-20
