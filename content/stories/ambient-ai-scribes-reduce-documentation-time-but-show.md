---
id: "ambient-ai-scribes-reduce-documentation-time-but-show"
title: "Ambient AI scribes reduce documentation time but show omissions and hallucinations"
author: "Mahshad Razaghi et al."
organization: "Cardiovascular Diagnosis and Therapy / PMC"
date: "2026-01-19"
url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12973079/"
source_type: "research-paper"
industries: ["healthcare"]
problem_types: ["hallucination-reliability", "evaluation-measurement", "user-adoption-change-mgmt", "workflow-orchestration", "security-compliance-rbac"]
software_types: ["ambient-clinical-documentation"]
platforms_used: ["abridge", "microsoft-dragon-copilot", "epic", "oracle"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "The review covers 18 studies of ambient AI scribes in clinical care. Scribes reduced documentation time and cognitive load in many studies. Studies also reported frequent omissions and occasional clinically significant hallucinations. Evidence remains limited by small cohorts and variable methods."
key_takeaways: ["Ambient scribes can reduce documentation time and cognitive load.", "Omissions and hallucinations remain frequent enough to require validation.", "Standardized evaluation is needed before routine adoption."]
evidence_tier: "T1"
evidence_note: "Peer-reviewed narrative review in PMC synthesizing 18 studies from January 2019 to June 2025."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected ambient scribes to remove documentation burden safely. Studies found time savings but also high omission rates and intermittent factual inaccuracies."
---

## Context

The review covers 18 studies of ambient AI scribes in clinical care. Scribes reduced documentation time and cognitive load in many studies. Studies also reported frequent omissions and occasional clinically significant hallucinations. Evidence remains limited by small cohorts and variable methods.



- **Other tools mentioned:** Nabla ambient AI, DAX Copilot

## What went wrong

- **Documentation omissions in generated notes** — *Root cause:* Not specified in excerpt
- **Occasional clinically significant hallucinations** — *Root cause:* Not specified in excerpt
- **Implementation as a sociotechnical challenge** — *Root cause:* Workflow redesign, medico-legal considerations, and patient-clinician relationship effects

## How to respond

- **Use specialty-specific validation before routine adoption** — Cardiology documentation requires precise, time-sensitive detail Trade-off: Adds evaluation work before rollout
- **Require rigorous, standardized evaluations** — Current evidence has small cohorts and methodological variability Trade-off: Slows adoption while evidence improves

## Measured outcomes and stack

- **EHR and administrative time per hour of direct patient care**: 1 hour direct care → about two hours on EHR and administrative tasks *(independent)*
- **Notes with errors in simulated experiment**: 70% of notes had errors *(independent)*
- **Time saved per half-day**: median 20 min saved/half-day *(independent)*
- **Documentation time change**: -1.8 min/note *(independent)*
- **Stack:** models=n/a | orchestration/RAG=Automated speech recognition, Natural language processing, Generative AI | enterprise=Electronic health records, Epic, Oracle

## Playbook steps

- Validate the scribe for the target specialty before routine use.
- Measure omissions and hallucinations, not only time saved.
- Redesign workflow and keep clinician review in the loop.
- Address medico-legal and patient-clinician relationship risks early.
- **Trap / anti-pattern:** Adopting on time savings alone without error measurement.
- **Trap / anti-pattern:** Assuming one vendor performs the same across specialties.
- **Trap / anti-pattern:** Treating small-cohort results as proof for routine clinical adoption.
- **Ask on scoping call:** What omission and hallucination rates are acceptable for this specialty?
- **Ask on scoping call:** How will clinicians review and correct generated notes?
- **Ask on scoping call:** How does the scribe integrate with the existing EHR?
- **Ask on scoping call:** What medico-legal review is required before rollout?

## Key takeaways

- Ambient scribes can reduce documentation time and cognitive load.

- Omissions and hallucinations remain frequent enough to require validation.

- Standardized evaluation is needed before routine adoption.

## Evidence

**T1** — Peer-reviewed narrative review in PMC synthesizing 18 studies from January 2019 to June 2025.

## Source

[Mahshad Razaghi et al.](https://pmc.ncbi.nlm.nih.gov/articles/PMC12973079/) · Cardiovascular Diagnosis and Therapy / PMC · 2026-01-19
