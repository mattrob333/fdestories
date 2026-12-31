---
id: "assessing-the-quality-of-ai-generated-clinical-notes"
title: "Blinded review found more hallucinations in ambient notes than in physician drafts"
author: "Erin Palm et al."
organization: "Frontiers in Artificial Intelligence"
date: "2025-10-22"
url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12586549/"
source_type: "research-paper"
industries: ["healthcare"]
problem_types: ["hallucination-reliability", "evaluation-measurement"]
software_types: ["ambient-clinical-documentation", "llm-evaluation-harness"]
platforms_used: []
engagement_phases: ["evaluation-hardening"]
summary: "Specialist reviewers scored ambient AI notes and physician-drafted notes for 97 outpatient encounters. Hallucinations were detected in 31% of ambient notes and 20% of physician notes, although reviewers more often preferred the ambient version."
key_takeaways: ["Score hallucination as its own binary check, since overall preference can favor the draft with more of them.", "Give the reference author and the model identical inputs when comparing notes.", "Expect thoroughness and organization to trade against succinctness and accuracy."]
evidence_tier: "T1"
evidence_note: "Peer-reviewed Frontiers article using blinded paired review with a validated instrument. Encounters were retrospective recordings from one vendor's production database."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Erin Palm and colleagues compared LLM-generated ambient notes with physician-authored reference notes across general medicine, pediatrics, obstetrics and gynecology, orthopedics and adult cardiology. The encounters came from the production database of Suki, an ambient documentation system. Both note types were produced from the same audio and transcripts, and two blinded specialty reviewers rated each note on a modified PDQI-9 with 11 criteria plus binary hallucination detection.

## What went wrong

Across 194 notes and 388 paired reviews, hallucinations were detected in 31% of ambient notes against 20% of physician notes (p = 0.01). Physician notes scored higher overall (4.25 against 4.20 out of 5) and were stronger on accuracy, succinctness and internal consistency. Ambient notes were more thorough and better organized. Interrater agreement was high overall and moderate in pediatrics and cardiology. Reviewers still preferred ambient notes, 47% to 39%, which shows that a preference score alone would have hidden the accuracy gap.

## Response and open gaps

The study offers a measurement method rather than a repair. The authors present PDQI-9 with hallucination detection as a practical framework that can inform quality optimization and support standardization of ambient scribes. The article also notes that physicians must still review and edit a draft before finalizing it in the record.

The available text describes no change to the model, prompts or product that lowered the hallucination rate. Teams using this approach should decide which hallucination types block release, how draft review is enforced in the EHR, and how often the blinded comparison is repeated after model updates.

## Key takeaways

- Score hallucination as its own binary check, since overall preference can favor the draft with more of them.
- Give the reference author and the model identical inputs when comparing notes.
- Expect thoroughness and organization to trade against succinctness and accuracy.

## Evidence

**T1**: Peer-reviewed Frontiers article using blinded paired review with a validated instrument. Encounters were retrospective recordings from one vendor's production database.

## Source

[Erin Palm et al.](https://pmc.ncbi.nlm.nih.gov/articles/PMC12586549/) · Frontiers in Artificial Intelligence · 2025-10-22
