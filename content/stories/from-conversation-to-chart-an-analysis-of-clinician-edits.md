---
id: "from-conversation-to-chart-an-analysis-of-clinician-edits"
title: "How often clinicians edit ambient AI draft notes before signing"
author: "Yawen Guo, Di Hu, Yiliang Zhou, Tianchu Lyu, Sairam Sutari, Steven Tam, Emilie Chow, Danielle Perret, Deepti Pandita, Kai Zheng"
organization: "University of California, Irvine"
date: "2026-01-06"
url: "https://www.medrxiv.org/content/10.64898/2026.01.05.26343471v2"
source_type: "research-paper"
industries: ["healthcare"]
problem_types: ["user-adoption-change-mgmt", "evaluation-measurement"]
software_types: ["ambient-clinical-documentation"]
platforms_used: ["epic"]
engagement_phases: ["production-rollout", "adoption-training"]
summary: "A retrospective study of 23,760 ambulatory notes from two ambient AI vendors found that clinicians edited 84.4% before signing. Editing was heaviest in the assessment and plan section and varied mostly by individual clinician."
key_takeaways: ["Measure edits between AI drafts and signed notes, since time savings alone hide review work.", "Look at variation between individual clinicians before setting specialty-wide expectations.", "Focus draft quality work on the assessment and plan section."]
evidence_tier: "T2"
evidence_note: "A medRxiv preprint using routine data from one academic health system. It measures edit behavior and does not judge whether each edit fixed an error."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

UCI Health began a pilot of ambient AI documentation in 2023. Participating physicians in selected primary care and specialty clinics used two commercial tools integrated with the Epic record, through the Haiku mobile app or a browser. Drafts were reviewed, edited as needed and signed in the record. The authors compared drafts with final notes using the Myers diff algorithm.

## What went wrong

Across 23,760 notes with at least one ambient AI section, 84.4% were edited before sign-off, so the drafts were rarely final as generated. Editing was most intensive in the assessment and plan section and varied across specialties. The dominant source of variation was individual clinician practice style. Notes signed after 24 hours had lower edit intensity. Final versions showed small but statistically significant linguistic changes, slightly higher lexical diversity and modest readability changes. The authors note that earlier work raised concerns that longer AI notes can add review burden.

## Response and open gaps

The study does not report a change made to either tool or to clinic workflow. The authors call for further analysis of editing behavior to improve documentation quality, efficiency and clinician satisfaction. Open questions include which edits correct errors and which reflect personal style, and whether lower edit intensity on late-signed notes reflects weaker review. A team deploying ambient documentation could log draft and signed text per section and have clinicians grade a sample of changes.

## Key takeaways

- Measure edits between AI drafts and signed notes, since time savings alone hide review work.
- Look at variation between individual clinicians before setting specialty-wide expectations.
- Focus draft quality work on the assessment and plan section.

## Evidence

**T2** — A medRxiv preprint using routine data from one academic health system. It measures edit behavior and does not judge whether each edit fixed an error.

## Source

[Yawen Guo, Di Hu, Yiliang Zhou, Tianchu Lyu, Sairam Sutari, Steven Tam, Emilie Chow, Danielle Perret, Deepti Pandita, Kai Zheng](https://www.medrxiv.org/content/10.64898/2026.01.05.26343471v2) · University of California, Irvine · 2026-01-06
