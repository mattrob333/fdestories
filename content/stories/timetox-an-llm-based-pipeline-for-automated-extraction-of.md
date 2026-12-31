---
id: "timetox-an-llm-based-pipeline-for-automated-extraction-of"
title: "Synthetic benchmark accuracy misled a clinical protocol extraction pipeline choice"
author: "Saketh Vinjamuri et al."
organization: "Fairview Hospital, Cleveland Clinic Foundation"
date: "2026-03-22"
url: "https://arxiv.org/html/2603.21335"
source_type: "research-paper"
industries: ["life-sciences", "healthcare"]
problem_types: ["unstructured-documents", "evaluation-measurement", "hallucination-reliability"]
software_types: ["document-extraction-idp", "clinical-trial-automation"]
platforms_used: ["google-gemini"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "TimeTox extracts healthcare contact days from clinical trial schedule tables with Gemini. A two-stage design won on 20 synthetic schedules, but the single-pass design was more reproducible on 644 real oncology protocols and was used in production."
key_takeaways: ["Test extraction designs on real documents as well as synthetic ones.", "Measure run-to-run stability when ground truth is scarce.", "Match unstable model-generated labels by position before combining runs."]
evidence_tier: "T2"
evidence_note: "arXiv preprint with released code. Real protocol results measure agreement across three runs and do not verify values against ground truth."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Time toxicity is the cumulative number of healthcare contact days a patient spends because of trial participation. It sits mainly in the Schedule of Assessments table, a dense multi-page grid with no unified format inside protocols that run 100 to 400 pages. Manual extraction means expanding grouped cycle columns and avoiding double counting. TimeTox first extracts a summary of the relevant pages with Gemini 2.5 Flash, then quantifies contact days per treatment arm at six timepoints.

## What went wrong

On 20 programmatically generated schedules with 240 comparisons, the two-stage structure-then-count design reached 100% clinically acceptable accuracy within 3 days, with a mean absolute error of 0.81 days. The single-pass design reached 41.5%, with an error of 9.0 days. On 644 real protocols the ranking reversed on reproducibility: the single-pass design had 95.3% of values within an interquartile range of 3 days across three runs, and 82.0% perfectly stable. The model also named treatment arms inconsistently between runs.

## How they fixed it

The authors used real-world extraction stability as the deciding factor and ran the single-pass design as the production pipeline, which extracted time toxicity for 1,288 treatment arms. They handled inconsistent arm names with a consensus step that matches arms by position across runs before aggregating. They also reduced input size by extracting only the pages relevant to the schedule. Stability is a weaker measure than accuracy, since a repeated error still looks consistent, and clinician checking was reported for the synthetic set.

## Key takeaways

- Test extraction designs on real documents as well as synthetic ones.
- Measure run-to-run stability when ground truth is scarce.
- Match unstable model-generated labels by position before combining runs.

## Evidence

**T2** — arXiv preprint with released code. Real protocol results measure agreement across three runs and do not verify values against ground truth.

## Source

[Saketh Vinjamuri et al.](https://arxiv.org/html/2603.21335) · Fairview Hospital, Cleveland Clinic Foundation · 2026-03-22
