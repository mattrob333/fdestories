---
id: "epic-sepsis-model-cribbing-clinicians"
title: "When did the sepsis alert arrive?"
author: "Shania Kennedy (reporting University of Michigan NEJM AI study)"
organization: "Healthcare Dive"
date: "2024-02-26"
url: "https://www.healthcaredive.com/news/Epic-Sepsis-Model-Predictions-May-Have-Limited-Clinical-Utility/881667/"
source_type: "postmortem"
industries: ["healthcare"]
problem_types: ["evaluation-measurement", "hallucination-reliability", "data-quality-silos", "production-monitoring-drift"]
software_types: ["clinical-workflow-automation", "decision-intelligence-platform"]
platforms_used: ["epic"]
engagement_phases: ["evaluation-hardening", "production-rollout"]
summary: "Healthcare Dive reports on research into the timing of Epic’s sepsis predictions. Including alerts after clinical recognition made the model look more useful for early detection."
key_takeaways: ["Evaluate only predictions available before clinicians recognized the condition.", "Report the lead time alongside the detection rate."]
evidence_tier: "T5"
evidence_note: "Healthcare Dive reports on 77,000 inpatients. The researchers changed the time cutoff to test what the model knew before recognition."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Healthcare Dive (2024-02-26) reports a University of Michigan study in NEJM AI assessing the Epic Sepsis Model's predictions across stages of hospitalization and treatment in 77,000 adult inpatients (2018–2020), ~5% with sepsis. The question was not whether the model discriminates, but when: predictions made before sepsis criteria, before clinical recognition, and before a blood culture were scored separately.

## What went wrong

- **Post-hoc leakage in evaluation.** Inputs collected after clinicians already suspected sepsis (orders, cultures, treatments) encode the clinician's judgment, inflating apparent predictive power.
- **Wrong evaluation moment.** A model evaluated at all stages of hospitalization looks useful (87% flagging) while being weak at the only moment that matters — before criteria are met (62%) and before blood culture (53%).
- **Timeliness gap.** Even where discrimination beat qSOFA/SOFA/SIRS, the model lacked timeliness for effective clinical decision support (JAMA Network Open, per Healthcare Dive).

## How to respond

- **Evaluate at the decision moment, with only the data available then.** Restrict features and predictions to the pre-recognition window and report performance in that window as the headline.
- **Test for suspicion encoding.** Audit whether features (orders, cultures, documentation) leak clinician suspicion; if the model needs the clinician to have already acted, it adds little.
- **Judge by workflow outcome, not AUC alone.** Compare against clinician recognition and measure whether flagging changes time-to-treatment, not just risk scores.

## Playbook steps

1. For any early-warning model, pre-specify the prediction time relative to clinical recognition and freeze features to that time.
2. Report a leakage ablation: performance including vs excluding post-recognition data. A large drop is a disqualifier until explained.
3. Require an incremental-value analysis over the current clinical process (the 7% figure in the 2021 study is the template).

## Key takeaways

- Restricting predictions to before sepsis criteria were met dropped correct high-risk flagging from 87% to 62%; before a blood culture was ordered, accuracy hovered around 53%.
- AUROC was 0.62 including predictions after clinical recognition, but 0.47 excluding them — 'evaluating the model with data collected after the clinician has already suspected sepsis onset can make the model's performance appear strong, but this does not align with what would aid clinicians in practice.' — Donna Tjandra (via Healthcare Dive).
- Jenna Wiens: 'We suspect that some of the health data that the Epic Sepsis Model relies on encodes, perhaps unintentionally, clinician suspicion that the patient has sepsis.'
- The 2021 JAMA Internal Medicine study had already found only 63% correct identification vs vendor information-sheet claims; a JAMA Network Open study found the model outperformed qSOFA/SOFA/SIRS but lacked timeliness for decision support.
- Contrast case in the same article: UC San Diego's COMPOSER (150 real-time variables, EHR alerts) reported a 17% sepsis-mortality reduction — timing and workflow integration, not discrimination alone, separate the cases.

## Evidence

**T5** — Healthcare Dive reports on 77,000 inpatients. The researchers changed the time cutoff to test what the model knew before recognition.

## Source

[Shania Kennedy (reporting University of Michigan NEJM AI study)](https://www.healthcaredive.com/news/Epic-Sepsis-Model-Predictions-May-Have-Limited-Clinical-Utility/881667/) · Healthcare Dive · 2024-02-26
