---
id: "ambient-ai-documentation-improved-clinician-workflow"
title: "Ambient AI documentation improved clinician workflow perceptions at University of Kansas Health System"
author: "Michael Albrecht"
organization: "University of Kansas Health System"
date: "2024-12-26"
url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11843214/"
source_type: "research-paper"
industries: ["healthcare"]
problem_types: ["evaluation-measurement", "user-adoption-change-mgmt", "workflow-orchestration"]
software_types: ["ambient-clinical-documentation"]
platforms_used: ["abridge", "workday"]
engagement_phases: ["discovery-scoping", "prototype-poc", "production-rollout", "evaluation-hardening"]
summary: "The team surveyed ambulatory clinicians before and after Abridge ambient AI documentation rollout. Clinicians reported easier documentation workflow and faster note completion. Most respondents reported lower documentation burden, less after-hours work, lower burnout risk, and higher job satisfaction."
key_takeaways: ["Clinicians reported significantly easier documentation workflow after Abridge use.", "Clinicians reported significantly easier note completion after Abridge use.", "Specialty type and days of use did not significantly affect survey responses."]
evidence_tier: "T1"
evidence_note: "Peer-reviewed study published in JAMIA Open with pre- and post-implementation survey data."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected specialty type and duration of use to affect responses. Neither factor significantly affected survey responses."
---

## Context

The team surveyed ambulatory clinicians before and after Abridge ambient AI documentation rollout. Clinicians reported easier documentation workflow and faster note completion. Most respondents reported lower documentation burden, less after-hours work, lower burnout risk, and higher job satisfaction.

## What went wrong

- **Clinicians spent time documenting outside clinical hours.** — *Root cause:* Traditional documentation methods included manual typing, templated text, copy/paste, speech recognition, and human scribes.
- **Documentation burden increased burnout risk and reduced work-life balance.** — *Root cause:* Documentation work occurred outside the workday.

## How they fixed it

- **Clinicians started recording encounters and could pause or toggle between patient encounters.** — Recording captured the encounter for AI-drafted note creation.
- **Clinicians reviewed and edited AI-drafted notes in a web editor and could view supporting transcript and audio sections in one click.** — Evidence display allowed real-time verification and trust in the summary.
- **Dot phrases pulled the draft note directly into the clinician note template in the EHR.** — The draft moved directly into the existing EHR workflow.

## Measured outcomes and stack

- **Pre-implementation survey response rate**: 51.9% (93/181) *(first-hand)*
- **Post-implementation survey response rate**: 74.4% (99/133) *(first-hand)*
- **Perceived ease of documentation workflow**: OR = 6.91 *(first-hand)*
- **Perceived ease in completing notes**: OR = 4.95 *(first-hand)*
- **Agreed an additional patient could be seen if needed**: 48% *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=Abridge ambient AI documentation workflow | enterprise=EHR

## Playbook steps

- Enroll ambulatory clinicians and prioritize physician leadership, informatics, and ambulatory practice committees for initial access.
- Allow voluntary use and retain other documentation tools such as speech-to-text or manual typing.
- Record encounters, review AI-drafted notes in a web editor, and verify evidence in transcript and audio.
- Insert the edited draft into the EHR note template with dot phrases.
- Run pre- and post-implementation surveys on documentation burden, after-hours work, burnout, and satisfaction.
- **Trap / anti-pattern:** Do not mandate use; the study encouraged but did not mandate the AI platform.
- **Trap / anti-pattern:** Do not rely only on unvalidated survey instruments; future studies should use validated instruments for efficiency and burnout.
- **Ask on scoping call:** Which specialties and encounter types will use ambient recording first?
- **Ask on scoping call:** How will clinicians verify AI-drafted notes against transcript and audio evidence?
- **Ask on scoping call:** How will the draft note enter the existing EHR template?
- **Ask on scoping call:** What validated measures will track documentation time, after-hours work, and burnout?

## Key takeaways

- Clinicians reported significantly easier documentation workflow after Abridge use.

- Clinicians reported significantly easier note completion after Abridge use.

- Specialty type and days of use did not significantly affect survey responses.

## Evidence

**T1** — Peer-reviewed study published in JAMIA Open with pre- and post-implementation survey data.

## Source

[Michael Albrecht](https://pmc.ncbi.nlm.nih.gov/articles/PMC11843214/) · University of Kansas Health System · 2024-12-26
