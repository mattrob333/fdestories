---
id: "wiser-ai-rollout-case-study-arclight-action"
title: "Medicare's WISeR model took live requests in Ohio before end-to-end testing finished"
author: "Lance McNeill"
organization: "Arclight Action"
date: "2026-09-29"
url: "https://www.arclightaction.com/insights/wiser-ai-rollout-case-study"
source_type: "case-study"
industries: ["healthcare", "defense-gov"]
problem_types: ["legacy-integration", "workflow-orchestration", "stakeholder-alignment"]
software_types: ["prior-authorization-automation", "clinical-workflow-automation"]
platforms_used: []
engagement_phases: ["data-integration", "evaluation-hardening", "production-rollout"]
summary: "Released records show the Ohio WISeR implementation opened with unfinished testing despite a vendor warning. By April 6, 2026 the Medicare contractor counted 530 requests on hold and 1,874 claims suspended."
key_takeaways: ["Require a request to complete the whole path to claim processing before accepting live cases.", "Treat a written vendor warning about missing functionality as a launch decision for a named owner.", "Measure the age of held work, since counts alone hide how long patients wait."]
evidence_tier: "T3"
evidence_note: "Independent analysis citing CMS records released to the Electronic Frontier Foundation. The counts are contractor snapshots and do not count unique patients."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

WISeR is a six-state Medicare model that uses technology, including AI, with clinician review to screen selected services before payment. CMS named six participating companies on November 6, 2025, and live requests began on January 5, 2026. Lance McNeill follows the Ohio participant, Innovaccer, and its Medicare contractor, CGS.

## What went wrong

On December 12 Innovaccer told CMS it would not have full functionality at go-live, citing changed requirements, late verification integrations, unclear version control and governance, and too little time for end-to-end testing. It proposed automatically affirming requests for an interim 45 to 60 days. On December 22 CGS marked the implementation yellow after one full prior-authorization test loop, with prepayment testing unfinished and an OCR defect sending incorrect beneficiary identifiers. On April 6 CGS marked it red: 530 submissions on hold, 1,874 claims suspended and the oldest waiting 77 days. Providers described delayed procedures and patients in pain. In Arizona, Noridian reported 1,175 requests forwarded to Zyter in February as of the 17th, with no decisions returned through that channel.

## Response and open gaps

CGS had recommended more testing time, and Innovaccer had listed April 20 and 27 as planned dates for functions still missing. The available text does not show that those dates were met or that the backlog was cleared, and the records reviewed do not establish how long the proposed auto-affirming period operated.

The author argues that leaders needed evidence a request could travel from submission through review, decision, tracking number transmission and claim processing, including bad identifiers and out-of-scope cases, before launch. That argument is a recommendation and no implemented repair is described.

## Key takeaways

- Require a request to complete the whole path to claim processing before accepting live cases.
- Treat a written vendor warning about missing functionality as a launch decision for a named owner.
- Measure the age of held work, since counts alone hide how long patients wait.

## Evidence

**T3**: Independent analysis citing CMS records released to the Electronic Frontier Foundation. The counts are contractor snapshots and do not count unique patients.

## Source

[Lance McNeill](https://www.arclightaction.com/insights/wiser-ai-rollout-case-study) · Arclight Action · 2026-09-29
