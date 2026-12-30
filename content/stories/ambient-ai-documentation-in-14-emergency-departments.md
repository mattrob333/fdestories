---
id: "ambient-ai-documentation-in-14-emergency-departments"
title: "Ambient AI Documentation in 14 Emergency Departments: Workload and Note Completion"
author: "Markos G. Kashiouris"
organization: "Inova Health System"
date: "2026-09-14"
url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13574497/"
source_type: "research-paper"
industries: ["healthcare"]
problem_types: ["latency-cost", "production-monitoring-drift", "user-adoption-change-mgmt"]
software_types: ["ambient-clinical-documentation"]
platforms_used: []
engagement_phases: ["discovery-scoping", "prototype-poc", "production-rollout", "evaluation-hardening"]
summary: "The study tracked ambient AI documentation across 14 emergency departments from May 2024 to June 2025. Clinicians used the tool voluntarily on 8.6% of 315,242 notes. AI-assisted notes showed earlier finalization, less copied content, and lower reported workload. Active editing time per note did not change."
key_takeaways: ["Ambient AI reduced perceived workload and copied content without reducing active editing time.", "Notes finalized hours earlier, especially for discharged patients.", "Patient-reported listening improved; likelihood to recommend did not change significantly."]
evidence_tier: "T1"
evidence_note: "Peer-reviewed research article in Applied Clinical Informatics with DOI and PMID."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected ambient AI to reduce active editing time. Reality showed no difference in active editing time, but notes finalized earlier and NASA-TLX workload fell."
---

## Context

The study tracked ambient AI documentation across 14 emergency departments from May 2024 to June 2025. Clinicians used the tool voluntarily on 8.6% of 315,242 notes. AI-assisted notes showed earlier finalization, less copied content, and lower reported workload. Active editing time per note did not change.

## What went wrong

- **Selective note-by-note AI use created confounding between AI and conventional notes.** — *Root cause:* Clinicians chose when to apply the tool, so exposed and unexposed notes differed by clinician and time.
- **Early-adopter advantage attenuated the disposition-to-completion effect.** — *Root cause:* Early adopters finalized notes faster before broader rollout.
- **Active editing time did not fall despite less typing.** — *Root cause:* Clinicians still had to review, edit, and sign machine-generated notes.

## How they fixed it

- **Used within-clinician paired comparisons and clinician-clustered models.** — Each clinician served as their own control under similar conditions. Trade-off: Required clinicians who contributed both AI and conventional notes.
- **Ran sensitivity analyses with difference-in-differences and inverse probability of treatment weighting.** — Tested robustness to early-adopter bias and secular trends. Trade-off: Added analytic complexity for staggered adoption.
- **Used a stepped-wedge rollout from pilot to enterprise deployment.** — Created contemporaneous controls among later adopters. Trade-off: Adoption grew slowly before March 2025 enterprise rollout.

## Measured outcomes and stack

- **Ambient AI share of ED notes**: 8.6% of 315,242 ED clinical notes *(first-hand)*
- **Top-box clinician listening rating**: 76.6% → 82.0% *(first-hand)*
- **Active editing time difference**: +0.17 min median difference *(first-hand)*
- **Characters typed per AI-assisted note**: 722 fewer characters *(first-hand)*
- **Note finalization for admitted patients**: 3.4 h earlier *(first-hand)*
- **Note finalization for discharged patients**: 6.0 h earlier *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=n/a | enterprise=Enterprise EHR (blinded for review)

## Playbook steps

- Run a stepped-wedge rollout across sites with pilot, early expansion, and enterprise phases.
- Allow voluntary note-by-note use so clinicians contribute both AI and conventional notes.
- Compare each clinician's AI notes with their own conventional notes.
- Measure editing time, finalization time, copied content, patient experience, and NASA-TLX workload.
- Test results with difference-in-differences and inverse probability weighting.
- **Trap / anti-pattern:** Do not assume less typing means less editing time; review and sign-off still take time.
- **Trap / anti-pattern:** Do not compare early adopters only with non-adopters; early-adopter bias can inflate gains.
- **Trap / anti-pattern:** Do not expect a likelihood-to-recommend gain; the study found no significant difference.
- **Ask on scoping call:** Which note types will clinicians apply ambient AI to first?
- **Ask on scoping call:** How will the team measure editing time versus finalization time?
- **Ask on scoping call:** What review and sign-off steps remain mandatory for machine-generated notes?

## Key takeaways

- Ambient AI reduced perceived workload and copied content without reducing active editing time.

- Notes finalized hours earlier, especially for discharged patients.

- Patient-reported listening improved; likelihood to recommend did not change significantly.

## Evidence

**T1** — Peer-reviewed research article in Applied Clinical Informatics with DOI and PMID.

## Source

[Markos G. Kashiouris](https://pmc.ncbi.nlm.nih.gov/articles/PMC13574497/) · Inova Health System · 2026-09-14
