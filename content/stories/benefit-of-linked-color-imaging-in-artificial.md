---
id: "benefit-of-linked-color-imaging-in-artificial"
title: "Linked-color imaging reduced false alerts in AI-assisted endoscopy"
author: "DEN Open"
organization: "DEN Open"
date: "unknown"
url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13408707/"
source_type: "research-paper"
industries: ["healthcare"]
problem_types: ["hallucination-reliability", "evaluation-measurement"]
software_types: ["computer-vision-inspection"]
platforms_used: []
engagement_phases: ["evaluation-hardening"]
summary: "A retrospective upper endoscopy study found fewer false-positive CAD-EYE detections during linked-color imaging than during white-light imaging."
key_takeaways: ["Measure false-positive detections separately from lesion sensitivity.", "Account for the order in which each imaging modality is used."]
evidence_tier: "T1"
evidence_note: "The journal abstract reports a retrospective within-session comparison. The fixed observation sequence limits interpretation."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

The study examined AI-assisted upper endoscopies performed from March 2024 through June 2025. Each session used white-light imaging followed by linked-color imaging. Linked-color imaging increases the visual contrast of mucosal and vascular features. The investigators compared false-positive detections under two versions of the computer-aided detection system. They analyzed 63 of 66 screened cases after excluding patients with prior gastric surgery.

## What went wrong

Frequent false detections can interrupt examinations and reduce clinicians' confidence in detection alerts. An alert count alone gives an incomplete view of performance because a system could emit fewer alerts and miss actual lesions. The study therefore considered lesion detection alongside the false-positive counts.

## How they fixed it

In the observed examinations the linked-color imaging pass produced fewer false-positive detections. The reported median was two compared with five under white light, and both modalities identified all gastric lesions in the analyzed sample. The authors also used propensity score adjustment as a sensitivity analysis for baseline differences between CAD versions. Prospective or counterbalanced work would help separate the modality effect from the order of observation.

## Key takeaways

- Measure false-positive detections separately from lesion sensitivity.
- Account for the order in which each imaging modality is used.

## Evidence

**T1**. The journal abstract reports a retrospective within-session comparison. The fixed observation sequence limits interpretation.

## Source

[DEN Open](https://pmc.ncbi.nlm.nih.gov/articles/PMC13408707/) · DEN Open · unknown
