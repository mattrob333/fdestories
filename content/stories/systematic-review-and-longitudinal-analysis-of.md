---
id: "systematic-review-and-longitudinal-analysis-of"
title: "Clinical deterioration models lost performance in live trials"
author: "Anton H van der Vegt"
organization: "Journal of the American Medical Informatics Association"
date: "2023-11-14"
url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10797271/"
source_type: "research-paper"
industries: ["healthcare"]
problem_types: ["evaluation-measurement", "workflow-orchestration"]
software_types: ["clinical-workflow-automation"]
platforms_used: []
engagement_phases: ["evaluation-hardening"]
summary: "A review of real-time hospital deterioration models found weaker performance in trials than in retrospective evaluation and documented how teams managed alert fatigue."
key_takeaways: ["Track performance across retrospective and live phases.", "Measure alert burden alongside model and patient outcomes."]
evidence_tier: "T1"
evidence_note: "The systematic review covers 37 articles across 14 groups and maps results to the SALIENT implementation framework. Associations across groups do not establish causality."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

The review examined machine learning algorithms for predicting deterioration among adult hospital patients. To qualify, studies had to use live or near-live data and report a performance metric. The authors grouped linked publications about the same system so that different stages could be assessed together, and mapped barriers and enablers to the SALIENT implementation framework.

## What went wrong

Model performance fell between in silico evaluation and clinical trials. The papers used 107 distinct metrics for implementation evaluation, complicating comparison. Four groups reported decreased hospital mortality, with a significant decrease reported by one. Real workflows also bring repeated alerts to clinicians, making alert fatigue a separate implementation concern alongside whether the model discriminates well.

## How they fixed it

Implementation groups commonly used alert suppression and threshold configuration to address fatigue. Some used prospective silent studies and pilot trials before wider use. Silent and pilot stages were associated with lower mortality among the systems reviewed, though the studies varied and the association alone cannot establish the effect of the rollout design. The review describes multiple bespoke systems, each with its own implementation conditions and measures. The reviewers also catalogued which barriers and enablers were relevant at each implementation stage, so the findings could inform planning as well as evaluation.

## Key takeaways

- Track performance across retrospective and live phases.
- Measure alert burden alongside model and patient outcomes.

## Evidence

**T1**

The systematic review covers 37 articles across 14 groups and maps results to the SALIENT implementation framework. Associations across groups do not establish causality.

## Source

[Anton H van der Vegt](https://pmc.ncbi.nlm.nih.gov/articles/PMC10797271/) · Journal of the American Medical Informatics Association · 2023-11-14
