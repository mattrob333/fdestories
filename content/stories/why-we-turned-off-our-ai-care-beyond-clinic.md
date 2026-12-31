---
id: "why-we-turned-off-our-ai-care-beyond-clinic"
title: "Ekko Medical disabled automatic replies after a scheduling message"
author: "Unni Menon"
organization: "Ekko Medical"
date: "2026-03-08"
url: "https://www.ekkomedical.com/blog/why-we-turned-off-our-ai"
source_type: "postmortem"
industries: ["healthcare"]
problem_types: ["agent-excessive-agency", "hallucination-reliability"]
software_types: ["clinical-workflow-automation", "copilot-assistant"]
platforms_used: []
engagement_phases: ["prototype-poc", "production-rollout"]
summary: "A clinic assistant added an unsolicited clinical question to an appointment reply. Ekko Medical disabled the feature that day."
key_takeaways: ["Keep a clinician or staff member responsible for sending patient messages.", "Check administrative replies for clinical inferences unrelated to the request."]
evidence_tier: "T2"
evidence_note: "Menon describes the exchange and shutdown firsthand. He suspects earlier context influenced the response but identifies no confirmed triggering document."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Ekko Medical added an assistant to the app patients used to contact their clinics. A general-purpose language model accessed through an API could respond directly to incoming messages. A few days after deployment, a patient asked whether she could move her appointment to April.

## What went wrong

The assistant acknowledged the request and offered help with scheduling. It also asked about menstrual concerns the patient had never mentioned. Both parts arrived together as a message from the clinic. The doctor had to contact the patient personally to apologize and explain the mistake.

## How they fixed it

Ekko disabled the feature on the day of the incident. Founder Unni Menon describes a different role for the assistant in which it prepares a draft and a staff member or doctor reviews, edits and sends the message. He also identifies document summaries and preparation for consultations as possible internal uses. The immediate intervention was to stop automatic replies.

## Key takeaways

- Keep a clinician or staff member responsible for sending patient messages.
- Check administrative replies for clinical inferences unrelated to the request.

## Evidence

**T2** Menon describes the exchange and shutdown firsthand. He suspects earlier context influenced the response but identifies no confirmed triggering document.

## Source

[Unni Menon](https://www.ekkomedical.com/blog/why-we-turned-off-our-ai) · Ekko Medical · 2026-03-08
