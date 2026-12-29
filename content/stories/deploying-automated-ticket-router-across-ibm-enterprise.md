---
id: "deploying-automated-ticket-router-across-ibm-enterprise"
title: "Deploying automated ticket router across IBM enterprise"
author: "Samuel Ackerman, Lincoln Alexander, Margaret Bennett, Donglin Chen, Eitan Farchi, Autumn Houseknecht, Padmanabhan Santhanam"
organization: "IBM"
date: "2023-03-01"
url: "https://doi.org/10.1002/aaai.12079"
source_type: "research-paper"
industries: ["horizontal-enterprise"]
problem_types: ["production-monitoring-drift", "evaluation-measurement", "data-quality-silos", "workflow-orchestration"]
software_types: ["itsm-case-resolution"]
platforms_used: ["databricks-lakehouse"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "IBM used NLP to route live client tickets to support personnel across 67 support missions. A centralized team provided common machine learning infrastructure and practices. The paper reports processes, quality, and drift monitoring, with detail from the z/OS mission."
key_takeaways: ["Central infrastructure can support many missions with different technical content.", "Ticket text favors TF-IDF over semantic embeddings in this case.", "Drift monitoring is required after deployment.", "Local skill-label definitions remain mission-specific."]
evidence_tier: "T1"
evidence_note: "Peer-reviewed AI Magazine journal paper with named IBM authors."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected each mission might need its own machine learning team due to different technical content. A common process and metrics worked across missions without a dedicated team for each mission."
---

## Context

IBM used NLP to route live client tickets to support personnel across 67 support missions. A centralized team provided common machine learning infrastructure and practices. The paper reports processes, quality, and drift monitoring, with detail from the z/OS mission.



- **Other tools mentioned:** TF-IDF, LR, SVM

## What went wrong

- **Support missions used different skill labels and domain terminology.** — *Root cause:* Each mission supports a product family with unique domain knowledge and technical terms.
- **Routing accuracy must reach the right team first time.** — *Root cause:* Missions range from a few to over 800 support professionals and from a few to more than 100 skill labels.
- **Deployed model behavior can drift.** — *Root cause:* Software products change often between versions and need more recent training data.

## How they fixed it

- **Use one centralized team with common machine learning infrastructure and practices.** — Common processes and metrics applied despite vast differences in technical content. Trade-off: Missions still need local skill-label and process decisions.
- **Vectorize ticket text with TF-IDF and train LR and SVM models with stochastic gradient descent.** — Ticket text uses specific technical terms rather than varying synonyms. Trade-off: Semantic embeddings were not selected for ticket text.
- **Pick the predicted skill from the model with the highest confidence level.** — Selection used prediction and model training performance. Trade-off: Confidence selection depends on model calibration.
- **Allow a human in the loop to correct the predicted skill if needed.** — Routing process can correct predictions before final assignment. Trade-off: Human review adds operational effort.
- **Monitor deployed models to detect drifts in routing behavior.** — Drift detection was a stated deployment aspect. Trade-off: Monitoring requires ongoing measurement.

## Measured outcomes and stack

- **Live client tickets routed annually**: more than one million *(first-hand)*
- **Support missions covered**: 67 *(first-hand)*
- **Stack:** models=LR, SVM | orchestration/RAG=TF-IDF vectorization, Stochastic gradient descent learning, Highest-confidence model selection | enterprise=n/a

## Playbook steps

- Define skill labels for each support mission.
- Collect recent training data for software products.
- Vectorize ticket text with TF-IDF.
- Train LR and SVM models with stochastic gradient descent.
- Select the prediction with the highest confidence level.
- Allow human correction of the predicted skill.
- **Trap / anti-pattern:** Assume one skill-label set fits all product families.
- **Trap / anti-pattern:** Use historical data without checking product version changes.
- **Trap / anti-pattern:** Deploy without drift monitoring.
- **Trap / anti-pattern:** Require a dedicated machine learning team for every mission.
- **Ask on scoping call:** How many teams and skill labels does each mission have?
- **Ask on scoping call:** How often does the product change between versions?
- **Ask on scoping call:** Can a human correct a predicted skill?
- **Ask on scoping call:** What common metrics will define routing quality?

## Key takeaways

- Central infrastructure can support many missions with different technical content.

- Ticket text favors TF-IDF over semantic embeddings in this case.

- Drift monitoring is required after deployment.

- Local skill-label definitions remain mission-specific.

## Evidence

**T1** — Peer-reviewed AI Magazine journal paper with named IBM authors.

## Source

[Samuel Ackerman, Lincoln Alexander, Margaret Bennett, Donglin Chen, Eitan Farchi, Autumn Houseknecht, Padmanabhan Santhanam](https://doi.org/10.1002/aaai.12079) · IBM · 2023-03-01
