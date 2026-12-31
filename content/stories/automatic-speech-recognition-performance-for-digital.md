---
id: "automatic-speech-recognition-performance-for-digital"
title: "Where clinical speech recognition still makes mistakes"
author: "Brian D Tran"
organization: "University of California, Irvine"
date: "2023-04-29"
url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10148344/"
source_type: "research-paper"
industries: ["healthcare"]
problem_types: ["evaluation-measurement", "hallucination-reliability"]
software_types: ["ambient-clinical-documentation"]
platforms_used: []
engagement_phases: ["evaluation-hardening"]
summary: "An independent evaluation measured transcription and speaker attribution errors across four commercial speech recognition systems on 36 primary care conversations."
key_takeaways: ["Score the transcript and its speaker labels separately.", "Use recording conditions representative of the clinical workflow."]
evidence_tier: "T1"
evidence_note: "The AMIA proceedings paper reports a controlled comparative evaluation. Its results reflect ideal recording conditions."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Digital scribes use patient and clinician speech as input to clinical documentation. Brian D Tran and colleagues compared four commercially available speech recognition systems, including two marketed for medical conversations and two for general multi-speaker audio. The evaluation used a corpus of 36 conversations with professional reference transcripts. The authors separated recognition of words from speaker diarization, the assignment of words to speakers.

## What went wrong

Earlier studies and limited access to specialized models left developers with an incomplete picture of clinical conversation recognition. In this study, word error rates ranged from 8.8% to 10.5%, while word-level diarization error ranged from 1.8% to 13.9%. Speaker assignment matters because a downstream system needs to distinguish statements from patients and clinicians. An otherwise accurate phrase may carry a different meaning when attributed to the wrong person.

## Response and open gaps

The study provides measured error rates for candidate components under ideal recording conditions. It leaves open how systems transfer to different recording environments and how transcription and attribution errors affect the accuracy of downstream notes. The reported tests evaluated recognition performance and provide a starting point for component selection.

## Key takeaways

- Score the transcript and its speaker labels separately.
- Use recording conditions representative of the clinical workflow.

## Evidence

**T1**. The AMIA proceedings paper reports a controlled comparative evaluation. Its results reflect ideal recording conditions.

## Source

[Brian D Tran](https://pmc.ncbi.nlm.nih.gov/articles/PMC10148344/) · University of California, Irvine · 2023-04-29
