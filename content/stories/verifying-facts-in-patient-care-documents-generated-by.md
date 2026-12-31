---
id: "verifying-facts-in-patient-care-documents-generated-by"
title: "VeriFact checks discharge summaries one statement at a time"
author: "Philip Chung"
organization: "Stanford University School of Medicine"
date: "2025-12-24"
url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13851067/"
source_type: "research-paper"
industries: ["healthcare"]
problem_types: ["hallucination-reliability", "evaluation-measurement"]
software_types: ["llm-evaluation-harness", "rag-enterprise-search"]
platforms_used: []
engagement_phases: ["evaluation-hardening"]
summary: "Stanford researchers compared an automated chart checker with clinician judgments on 13,070 statements from discharge summaries."
key_takeaways: ["Use the patient record as the reference for each factual claim.", "Keep agreement with reviewers separate from the accuracy of the original draft."]
evidence_tier: "T1"
evidence_note: "The study reports 93.2% agreement with clinicians and a highest clinician interrater agreement of 88.5%. It does not measure patient outcomes after deployment."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

A clinician reviewing a draft hospital course needs to establish whether the chart supports each claim about the stay. The authors studied this task using the brief hospital course section of discharge summaries for 100 patients. Each statement received annotations from at least three clinicians.

## What went wrong

A generated paragraph can mix subtle factual errors with accurate information. Finding the errors by reading the prose alone is difficult because the reviewer has to compare individual assertions with evidence elsewhere in the patient record.

A model can compose plausible clinical text even when a particular assertion lacks supporting evidence in the chart.

## How they fixed it

The researchers built VeriFact-BHC from individual statements and used clinician chart review to establish reference judgments. VeriFact retrieves relevant facts from the same patient's electronic record and supplies them to a language model that evaluates each statement.

The team compared the automated judgments against the clinician labels and examined how judge size and reasoning capability affected performance.

## Key takeaways

- Use the patient record as the reference for each factual claim.
- Keep agreement with reviewers separate from the accuracy of the original draft.

## Evidence

**T1** The study reports 93.2% agreement with clinicians and a highest clinician interrater agreement of 88.5%. It does not measure patient outcomes after deployment.

## Source

[Philip Chung](https://pmc.ncbi.nlm.nih.gov/articles/PMC13851067/) · Stanford University School of Medicine · 2025-12-24
