---
id: "performance-acceptability-and-impact-of-ambient-listening"
title: "Gold Coast outpatient clinics trial an ambient AI scribe"
author: "Salim Memon, Adam Brand, Bianca Taylor, Adelaide Michael, Rachael Smithson"
organization: "Gold Coast Hospital and Health Service"
date: "2026-01-08"
url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12882620/"
source_type: "research-paper"
industries: ["healthcare"]
problem_types: ["hallucination-reliability", "evaluation-measurement", "user-adoption-change-mgmt"]
software_types: ["ambient-clinical-documentation", "voice-ai"]
platforms_used: []
engagement_phases: ["prototype-poc", "evaluation-hardening", "adoption-training"]
summary: "A 16-week outpatient trial of ambient listening scribes reported positive patient and staff experience, with 58% of outputs accepted into notes unchanged and some evidence of hallucinated or incorrect content."
key_takeaways: ["Compare raw scribe output with the saved record to measure how much clinicians actually change.", "Run the scribe silently against clinician notes before clinicians rely on it.", "Keep checking outputs for hallucinated content even when user sentiment is positive."]
evidence_tier: "T1"
evidence_note: "Peer-reviewed mixed-methods pilot evaluation at one health service. It combined surveys, interviews, scribe outputs and medical record comparisons."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

In 2024, the outpatient division of Gold Coast Hospital and Health Service in Australia began a 16-week trial of an ambient listening scribe. The service bought limited-term licenses for 100 clinicians. The tool ran on work laptops and smart devices, and a project team provided group training, on-demand support, speakers and microphones. The study evaluated output quality, utility and reliability, along with the experience of outpatient clinicians and patients.

## What went wrong

The scribe did not always produce a note a clinician could accept as written. On average, 58% of outputs went into the electronic outpatient note without modification, so the rest needed changes. The authors found limited evidence of bias but some evidence of hallucination or incorrect output. That matters because the output is destined for the medical record, where other members of the care team read it to manage diagnosis and treatment.

## Response and open gaps

The team took several precautions and measurements around the trial. Before implementation, the scribe ran silently in five outpatient clinics with consenting medical officers and patients. A senior clinician compared those silent notes with clinician-written records using a modified PDQI-9 instrument, supported by a verbatim transcript. After launch, the team compared raw output with saved records and counted the amendments, then scored similarity with ROUGE-1. Overall the authors reported positive experience and more accurate, higher quality summaries. The study does not report a change that removes the incorrect outputs, so clinician review remains the control.

## Key takeaways

- Compare raw scribe output with the saved record to measure how much clinicians actually change.
- Run the scribe silently against clinician notes before clinicians rely on it.
- Keep checking outputs for hallucinated content even when user sentiment is positive.

## Evidence

**T1**: Peer-reviewed mixed-methods pilot evaluation at one health service. It combined surveys, interviews, scribe outputs and medical record comparisons.

## Source

[Salim Memon, Adam Brand, Bianca Taylor, Adelaide Michael, Rachael Smithson](https://pmc.ncbi.nlm.nih.gov/articles/PMC12882620/) · Gold Coast Hospital and Health Service · 2026-01-08
