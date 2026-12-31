---
id: "one-note-in-three-a-verified-census-of-three-deployed-ai"
title: "A scribe audit found withdrawn treatments recorded as delivered"
author: "Sebastian Fox, Luke Markham, Ryan Lail, Michael Karotsieris"
organization: "Composo"
date: "2026-08-31"
url: "https://arxiv.org/abs/2608.31017v1"
source_type: "research-paper"
industries: ["healthcare"]
problem_types: ["hallucination-reliability", "evaluation-measurement"]
software_types: ["ambient-clinical-documentation"]
platforms_used: []
engagement_phases: ["evaluation-hardening"]
summary: "An audit of 565 notes found verified errors in 31.3% under its chosen review standard. Changing the review instructions substantially changed the result."
key_takeaways: ["Follow each proposed treatment through any later withdrawal.", "Report the review instructions alongside the measured error rate."]
evidence_tier: "T2"
evidence_note: "The preprint abstract reports clinician checks on samples. Excluding invented identities and dates reduced the affected share of notes to 24.8%."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Researchers gave three commercial scribes the same 142 consultations. The material combined recorded UK primary care and US ambulatory encounters with authored scenarios. None of the products received a patient record. That matters when interpreting invented identities and dates that might otherwise have been filled from a chart.

## What went wrong

The audit found problems with medications and allergies. Some telephone notes presented patient history as findings from an examination. One error escaped the categories the researchers had taken from earlier studies. A clinician could withdraw a treatment during the conversation and the note would still describe it as delivered.

## Response and open gaps

The researchers filtered candidate errors for importance and asked models from different families to challenge the findings. Two clinicians checked separate blinded samples. The authors released 618 findings with transcript evidence and a pipeline others could rerun. Changing only the review instruction moved the share of candidates verified from 9.3% to 79.0%. The audit documents measurement sensitivity without demonstrating a correction to the scribes.

## Key takeaways

- Follow each proposed treatment through any later withdrawal.
- Report the review instructions alongside the measured error rate.

## Evidence

**T2** The preprint abstract reports clinician checks on samples. Excluding invented identities and dates reduced the affected share of notes to 24.8%.

## Source

[Sebastian Fox, Luke Markham, Ryan Lail, Michael Karotsieris](https://arxiv.org/abs/2608.31017v1) · Composo · 2026-08-31
