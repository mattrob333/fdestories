---
id: "epic-sepsis-model-falls-validation"
title: "Michigan Medicine found gaps in Epic’s sepsis predictions"
author: "Dave Muoio (reporting University of Michigan / JAMA Internal Medicine validation study)"
organization: "Fierce Healthcare"
date: "2021-06-22"
url: "https://www.fiercehealthcare.com/tech/epic-s-widely-used-sepsis-prediction-model-falls-short-among-michigan-medicine-patients"
source_type: "postmortem"
industries: ["healthcare"]
problem_types: ["evaluation-measurement", "hallucination-reliability", "security-compliance-rbac", "data-quality-silos", "production-monitoring-drift"]
software_types: ["clinical-workflow-automation", "decision-intelligence-platform"]
platforms_used: ["epic"]
engagement_phases: ["evaluation-hardening", "production-rollout", "adoption-training"]
summary: "A validation study at Michigan Medicine compared Epic’s predictions with local outcomes. Researchers reported that the model missed 67% of sepsis cases at the studied threshold."
key_takeaways: ["Check performance on the local patient population and measure the alert burden at each threshold.", "Report the study period and the threshold with any result."]
evidence_tier: "T5"
evidence_note: "Fierce Healthcare reports a Michigan Medicine validation study. The result depends on the local population and threshold."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Fierce Healthcare (2021-06-22) reports the first independent validation of the proprietary Epic Sepsis Model, embedded in Epic's EHR and used by 170 customers representing hundreds of hospitals. The University of Michigan Medical School study (JAMA Internal Medicine) reviewed roughly 38,500 hospitalizations (Dec 6, 2018–Oct 20, 2019); sepsis occurred in 2,552 (7%) of patients. Epic responded by email that required tuning was not taken into account and that a higher threshold would be more appropriate for attending physicians/nurses.

## What went wrong

- **Vendor-documentation performance did not transfer.** AUC 0.63 in local validation vs 0.76–0.83 claimed.
- **Alert fatigue at scale.** Alerts on 18% of all hospitalized patients while missing two-thirds of sepsis.
- **Low incremental value.** Only 7% of clinician-missed sepsis cases were identified — the model largely duplicated, rather than preceded, clinical recognition.
- **Opaque model governance.** Performance documents were confidential and non-peer-reviewed; external validation had not been required before widespread clinical use.

## How to respond

- **Demand local external validation before go-live.** Replicate the vendor's claims on local data, at the local threshold, with local case mix — before alerts reach clinicians.
- **Tune threshold to the decision, not the vendor default.** Epic's defence — a low threshold suits a rapid-response wide net, a higher one suits attendings — is itself the lesson: the operating point is a clinical decision, not a product default.
- **Publish or provide for verification.** The accompanying editorial: vendors should publish performance characteristics, variables and settings, or provide code/data on request so transferability can be verified.
- **Staff local evaluation capacity.** Health systems need data scientists who can evaluate models locally, analogous to tailoring national clinical guidelines.

## Playbook steps

1. Never deploy a proprietary clinical predictor on vendor AUC alone; require a local, pre-registered validation at the intended threshold and workflow moment.
2. Measure incremental value over clinician recognition (the 7% figure), not just discrimination vs never-sepsis controls.
3. Budget alert-fatigue cost: alert rate on the full hospitalized population, not only sensitivity/specificity.
4. Contract for transparency: performance data, inputs, training settings, and a re-validation cadence when the vendor updates the model.

## Key takeaways

- Independent validation (JAMA Internal Medicine, ~38,500 Michigan Medicine hospitalizations, Dec 2018–Oct 2019): AUC 0.63, well below the 0.76–0.83 range in Epic's internal documentation.
- At the adopted threshold: sensitivity 33%, specificity 83%, positive predictive value 12% — the model 'did not identify 67% of patients with sepsis despite generating alerts on 18% of all hospitalized patients, thus creating a large burden of alert fatigue.'
- It 'identifies only 7% of patients with sepsis who were missed by a clinician' — the incremental value over clinical practice was small.
- Epic attributed weak performance to poor calibration and the low threshold chosen (wide-net rapid-response use), and said the formula/inputs were available on UserWeb — but the researchers' core point stands: confidential, non-peer-reviewed performance documents may not reflect real-world performance.
- Editorial (UCSF/Kaiser Permanente): health systems need local data scientists to evaluate models the way they tailor national guidelines to local populations, and vendors should publish performance, variables and settings or provide code/data to verify transferability.

## Evidence

**T5** — Fierce Healthcare reports a Michigan Medicine validation study. The result depends on the local population and threshold.

## Source

[Dave Muoio (reporting University of Michigan / JAMA Internal Medicine validation study)](https://www.fiercehealthcare.com/tech/epic-s-widely-used-sepsis-prediction-model-falls-short-among-michigan-medicine-patients) · Fierce Healthcare · 2021-06-22
