---
id: "case-study-validating-a-deployed-sepsis-alert-systems-and"
title: "Michigan’s sepsis alert missed two thirds of cases at the local threshold"
author: "Wong et al."
organization: "Michigan Medicine"
date: "unknown"
url: "https://kitchingroup.cheme.cmu.edu/f26-06763/case-studies/sepsis-alert-validation.html"
source_type: "case-study"
industries: ["healthcare"]
problem_types: ["evaluation-measurement"]
software_types: ["clinical-workflow-automation"]
platforms_used: ["epic"]
engagement_phases: ["evaluation-hardening", "production-rollout"]
summary: "Michigan Medicine researchers found that the Epic Sepsis Model missed 1,709 of 2,552 sepsis cases at the hospital’s chosen threshold. They assessed alerts across entire hospital stays."
key_takeaways: ["Count hospitalizations that trigger review alongside individual predictions.", "Distinguish warnings available before onset from recognition after symptoms appear."]
evidence_tier: "T3"
evidence_note: "The linked teaching case summarizes the retrospective validation by Wong and colleagues at Michigan Medicine. It reports local performance and does not demonstrate that changing the alert improved patient outcomes."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

The Epic Sepsis Model calculated a score every 15 minutes. A hospital operations committee chose a score of six or higher to page clinicians. Michigan Medicine researchers examined scores recorded during 38,455 adult hospitalizations and defined sepsis independently so they could compare the alert with what happened during each stay.

## What went wrong

The threshold flagged 6,971 hospitalizations, yet only 12% of flagged stays met the sepsis definition. Repeated low scores from a patient without sepsis could make performance look stronger when researchers counted each prediction separately. A single high score during that same stay could still create work for a clinician.

## Response and open gaps

The researchers measured discrimination across hospitalizations and examined when scores became available relative to onset. Including scores up to three hours after onset raised the area under the curve from 0.63 to 0.80. They also checked antibiotic timing. Only 183 sepsis hospitalizations triggered a flag without timely antibiotics. The study leaves the effect of any revised alert policy unresolved.

## Key takeaways

- Count hospitalizations that trigger review alongside individual predictions.
- Distinguish warnings available before onset from recognition after symptoms appear.

## Evidence

**T3** The linked teaching case summarizes the retrospective validation by Wong and colleagues at Michigan Medicine. It reports local performance and does not demonstrate that changing the alert improved patient outcomes.

## Source

[Wong et al.](https://kitchingroup.cheme.cmu.edu/f26-06763/case-studies/sepsis-alert-validation.html) · Michigan Medicine · unknown
