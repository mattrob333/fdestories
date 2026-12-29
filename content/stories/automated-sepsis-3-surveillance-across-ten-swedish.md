---
id: "automated-sepsis-3-surveillance-across-ten-swedish"
title: "Automated Sepsis-3 surveillance across ten Swedish inpatient facilities"
author: "Andreas Winroth"
organization: "Universityhospital of Northern Sweden"
date: "2026-08-24"
url: "https://www.tandfonline.com/doi/full/10.1080/23744235.2026.2720196"
source_type: "research-paper"
industries: ["healthcare"]
problem_types: ["evaluation-measurement", "data-quality-silos"]
software_types: ["clinical-workflow-automation"]
platforms_used: ["github"]
engagement_phases: ["discovery-scoping", "data-integration", "evaluation-hardening", "production-rollout"]
summary: "The team implemented a Sepsis-3 algorithm developed in one Swedish region across ten inpatient facilities in another region. The algorithm used electronic health record data to identify sepsis events in all adult admissions. Blinded expert chart review validated the algorithm in a random sample of 700 patients."
key_takeaways: ["Automated Sepsis-3 surveillance achieved 90.5% sensitivity and 98.4% specificity in a new region.", "Hospital-onset sepsis had higher 30-day mortality than community-onset sepsis.", "Objective criteria enabled surveillance across three acute hospitals and seven rural facilities."]
evidence_tier: "T1"
evidence_note: "Peer-reviewed prospective cohort study in a journal with DOI and PMID."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected an algorithm built in one region to transfer to another region. Validation showed high sensitivity and specificity in the new region, supporting transferability."
---

## Context

The team implemented a Sepsis-3 algorithm developed in one Swedish region across ten inpatient facilities in another region. The algorithm used electronic health record data to identify sepsis events in all adult admissions. Blinded expert chart review validated the algorithm in a random sample of 700 patients.

## What went wrong

- **Cross-regional portability of a sepsis algorithm was unproven.** — *Root cause:* Algorithm was developed in one region and had not been tested in routine care at scale in another region.
- **Manual sepsis identification does not scale to large populations.** — *Root cause:* Manual review is impractical for large-scale identification of sepsis events.

## How they fixed it

- **Applied objective Sepsis-3 criteria using ICD-10 codes, blood chemistry, medication data, and SOFA score change.** — Validation against blinded expert review showed sensitivity of 90.5% and specificity of 98.4%. Trade-off: Missing values were considered normal, which may affect classification.
- **Validated classifications against blinded expert chart review in a random sample.** — The reference standard provided independent diagnostic accuracy estimates. Trade-off: Manual review covered only 700 patients from 82,112 admissions.

## Measured outcomes and stack

- **Sensitivity in validation sample**: 90.5% *(independent)*
- **Specificity in validation sample**: 98.4% *(independent)*
- **Sepsis incidence**: 850/100,000 population/year *(independent)*
- **Sepsis events identified**: 5,101 *(independent)*
- **Stack:** models=n/a | orchestration/RAG=Automated Sepsis-3 surveillance algorithm | enterprise=Electronic health records, Regional health records

## Playbook steps

- Define suspected infection with blood culture sampling and at least two antimicrobial doses.
- Derive baseline SOFA from prior 12-month admissions.
- Run the algorithm on all adult admissions across facilities.
- Validate a random sample against blinded expert chart review.
- Report sensitivity, specificity, incidence, and 30-day mortality.
- **Trap / anti-pattern:** Do not assume a locally developed clinical algorithm transfers without prospective validation.
- **Trap / anti-pattern:** Do not treat missing values as normal without documenting the assumption.
- **Ask on scoping call:** Which data sources provide diagnoses, labs, medications, and blood cultures?
- **Ask on scoping call:** How will baseline SOFA be derived for patients with no prior admissions?
- **Ask on scoping call:** Who will perform blinded reference-standard review?

## Key takeaways

- Automated Sepsis-3 surveillance achieved 90.5% sensitivity and 98.4% specificity in a new region.

- Hospital-onset sepsis had higher 30-day mortality than community-onset sepsis.

- Objective criteria enabled surveillance across three acute hospitals and seven rural facilities.

## Evidence

**T1** — Peer-reviewed prospective cohort study in a journal with DOI and PMID.

## Source

[Andreas Winroth](https://www.tandfonline.com/doi/full/10.1080/23744235.2026.2720196) · Universityhospital of Northern Sweden · 2026-08-24
