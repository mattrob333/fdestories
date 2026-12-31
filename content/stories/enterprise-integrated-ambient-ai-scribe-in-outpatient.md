---
id: "enterprise-integrated-ambient-ai-scribe-in-outpatient"
title: "A psychiatry scribe left structured assessments blank"
author: "Tajirian T"
organization: "JMIR Medical Informatics"
date: "2026-12-10"
url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13855012/"
source_type: "research-paper"
industries: ["healthcare"]
problem_types: ["model-capability-gaps", "hallucination-reliability"]
software_types: ["ambient-clinical-documentation"]
platforms_used: []
engagement_phases: ["evaluation-hardening", "production-rollout"]
summary: "A Toronto hospital found missing assessments, incomplete medication details and premature diagnostic language while testing an ambient scribe."
key_takeaways: ["Check structured assessment fields separately from the narrative draft.", "Distinguish occasional use from routine use when evaluating adoption."]
evidence_tier: "T1"
evidence_note: "The single-site report counts 45 of 69 physicians using the scribe at least once and 36 using it for at least 10% of notes. Patient outcomes were pending."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

A psychiatric note records how a patient speaks and appears alongside the content of the conversation. Those observations can inform involuntary care. At launch, the integrated product in Canada offered the hospital only a primary care model.

## What went wrong

In simulated encounters the scribe left structured psychiatric assessments empty. Drafts sometimes used the wrong pronouns and dropped or misspelled uncommon names. Some drafts framed a diagnosis early enough to raise concern that the wording could influence the clinician reviewing it.

The mismatch between a general primary care model and specialty documentation may explain some gaps, although the study did not isolate its effect.

## Response and open gaps

Patient and family advisors reviewed standardized consent during preparations. The hospital enrolled 70 physicians across seven subspecialties beginning January 27, 2026. A behavioral health model became available in May, with no comparative result reported.

The hospital ran at least 57 component and script tests, including eight simulated psychiatric scripts, before live encounters.

## Key takeaways

- Check structured assessment fields separately from the narrative draft.
- Distinguish occasional use from routine use when evaluating adoption.

## Evidence

**T1** The single-site report counts 45 of 69 physicians using the scribe at least once and 36 using it for at least 10% of notes. Patient outcomes were pending.

## Source

[Tajirian T](https://pmc.ncbi.nlm.nih.gov/articles/PMC13855012/) · JMIR Medical Informatics · 2026-12-10
