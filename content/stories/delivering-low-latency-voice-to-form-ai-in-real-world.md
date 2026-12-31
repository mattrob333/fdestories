---
id: "delivering-low-latency-voice-to-form-ai-in-real-world"
title: "Salesforce turns technician speech into editable form fields"
author: "Rajashree Pimpalkhare"
organization: "Salesforce"
date: "2026-03-02"
url: "https://engineering.salesforce.com/delivering-accurate-low-latency-voice-to-form-ai-in-real-world-field-conditions/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["semantic-business-logic", "latency-cost", "hallucination-reliability"]
software_types: ["voice-ai"]
platforms_used: ["salesforce"]
engagement_phases: ["evaluation-hardening"]
summary: "Salesforce built voice-to-form capture into the existing Field Service Mobile editing workflow."
key_takeaways: ["Score assignment and value validity separately from transcription.", "Give technicians a way to correct the transcript before mapping."]
evidence_tier: "T2"
evidence_note: "The Salesforce engineering Q&A describes the team's internal evaluation and beta experience. The accuracy figure is a field-level baseline."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Salesforce built voice-to-form capture into the existing Field Service Mobile editing workflow. Technicians describe their work aloud and the system maps the speech to structured fields. This gives workers an option when gloves, equipment or job conditions make typing difficult.

## What went wrong

Real speech contains abbreviations, trade terminology and relative dates. Forms differ by customer, and fields with similar names can have different constraints. Accents and noise from traffic or machinery can change transcription quality. A field value can therefore be wrong even when the transcript sounds plausible, and repeated network requests can add delay.

## How they fixed it

The team transcribed audio on-device and sent only text and field metadata for cloud-based mapping in one round trip. Technicians could edit the transcript before submitting it and undo field edits afterward. The team collected authentic utterances during ride-alongs and replayed them with different noise profiles, classifying errors by transcription, interpretation or field assignment. It reports 85% field-level accuracy and completion in under 15 seconds.

## Key takeaways

- Score assignment and value validity separately from transcription.
- Give technicians a way to correct the transcript before mapping.

## Evidence

**T2**. The Salesforce engineering Q&A describes the team's internal evaluation and beta experience. The accuracy figure is a field-level baseline.

## Source

[Rajashree Pimpalkhare](https://engineering.salesforce.com/delivering-accurate-low-latency-voice-to-form-ai-in-real-world-field-conditions/) · Salesforce · 2026-03-02
