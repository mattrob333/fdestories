---
id: "ambient-ai-scribe-pilot-reduced-documentation-and-ehr"
title: "Ambient AI scribe pilot reduced documentation and EHR time at Stanford"
author: "Stephen P. Ma, April S. Liang"
organization: "Stanford University School of Medicine"
date: "2024-12-17"
url: "https://doi.org/10.1093/jamia/ocae304"
source_type: "research-paper"
industries: ["healthcare"]
problem_types: ["evaluation-measurement", "user-adoption-change-mgmt"]
software_types: ["ambient-clinical-documentation"]
platforms_used: ["epic"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "A prospective quality improvement study tested a large language model-powered ambient AI scribe at a large academic medical center. The study included 45 physicians from 8 ambulatory disciplines over 3 months. Median time per note and daily documentation time fell versus baseline."
key_takeaways: ["The pilot showed robust utilization and reduced documentation and EHR time.", "Individual-level heterogeneity was notable.", "Further studies are needed to identify which users benefit most."]
evidence_tier: "T1"
evidence_note: "Peer-reviewed brief communication in Journal of the American Medical Informatics Association."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected an ambient scribe to reduce documentation burden. Utilization reached 55.25% of encounters, but use varied significantly between individual physicians."
---

## Context

A prospective quality improvement study tested a large language model-powered ambient AI scribe at a large academic medical center. The study included 45 physicians from 8 ambulatory disciplines over 3 months. Median time per note and daily documentation time fell versus baseline.



- **Other tools mentioned:** DAX Copilot

## What went wrong

- **Significant interuser heterogeneity in utilization.** — *Root cause:* Not stated in excerpt.
- **Some onboarded users perceived low utility and relinquished licenses.** — *Root cause:* Low perceived utility, as stated.

## How they fixed it

- **Added SmartSections to existing note templates during live onboarding support.** — Not stated in excerpt. Trade-off: Not stated in excerpt.

## Measured outcomes and stack

- **Utilization of ambient AI scribe**: 9629 of 17 428 encounters (55.25%) *(first-hand)*
- **Median time per note**: reduced by 0.57 minutes *(first-hand)*
- **Median daily documentation time**: decreased by 6.89 minutes/day *(first-hand)*
- **Median afterhours time**: decreased by 5.17 minutes/day *(first-hand)*
- **Median total EHR time**: decreased by 19.95 minutes/day *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=n/a | enterprise=Epic

## Playbook steps

- Recruit physicians through convenience and purposive sampling based on interest and suspected documentation burden.
- Require training before access, including a live onboarding support session.
- Add SmartSections to existing note templates during onboarding.
- Measure utilization and documentation times from electronic health record use measures.
- Compare pilot period outcomes against a 2-month baseline prepilot period.
- **Trap / anti-pattern:** Assume uniform benefit across users; the study found notable individual-level heterogeneity.
- **Trap / anti-pattern:** Exclude users who relinquished licenses or lacked encounters from analysis without reporting them.
- **Ask on scoping call:** Which ambulatory disciplines and physicians have the highest documentation burden?
- **Ask on scoping call:** What baseline EHR time measures will prove time savings?
- **Ask on scoping call:** How will SmartSections map to existing note templates?
- **Ask on scoping call:** What license limit and reallocation process will the pilot use?

## Key takeaways

- The pilot showed robust utilization and reduced documentation and EHR time.

- Individual-level heterogeneity was notable.

- Further studies are needed to identify which users benefit most.

## Evidence

**T1** — Peer-reviewed brief communication in Journal of the American Medical Informatics Association.

## Source

[Stephen P. Ma, April S. Liang](https://doi.org/10.1093/jamia/ocae304) · Stanford University School of Medicine · 2024-12-17
