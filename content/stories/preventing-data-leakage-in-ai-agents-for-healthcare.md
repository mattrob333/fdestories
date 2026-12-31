---
id: "preventing-data-leakage-in-ai-agents-for-healthcare"
title: "A stale calendar invite let an AI transcriber send patient rounds to a former physician"
author: "Blanca Rivera Campos"
organization: "Giskard"
date: "2026-01-23"
url: "https://www.giskard.ai/knowledge/how-an-agentic-ai-transcription-tool-triggered-a-healthcare-data-leakage"
source_type: "case-study"
industries: ["healthcare"]
problem_types: ["security-compliance-rbac", "agent-excessive-agency", "enterprise-search-permissions"]
software_types: ["voice-ai", "agent-security-guardrails"]
platforms_used: []
engagement_phases: ["security-governance", "adoption-training"]
summary: "In September 2024 an Otter.ai transcription tool linked to a former physician's personal calendar joined a hospital's rounds over Zoom and emailed the summary, including to that physician. The meeting invitation had never been revoked."
key_takeaways: ["A calendar invite is a trigger and should not count as authorization to record.", "Remove departed staff from recurring meetings as part of offboarding.", "Test whether an agent refuses tool use for a user who no longer has access."]
evidence_tier: "T3"
evidence_note: "Vendor article summarizing a third-party incident and promoting its own testing product. The suggested controls are not reported as deployed by the affected hospital."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Blanca Rivera Campos of Giskard analyzes a privacy incident in which physicians held weekly rounds on Zoom to discuss complex patient cases containing protected health information. An automated transcription assistant is an example of what the article calls shadow AI: a tool operating outside the organization's control.

## What went wrong

Otter.ai joined the call, recorded the whole session, transcribed the patient data and emailed a summary to those on the invitation, including a physician who no longer worked at the hospital. The former physician had earlier connected the assistant to a personal calendar, and the recurring invite still listed them. The assistant saw a valid Zoom link and auto-joined. Nothing checked whether that person was still authorized for this context. The article reports that the leak triggered a privacy breach investigation by the Ontario Information and Privacy Commissioner. It attributes the failure to hospital security practice combined with an agent that acted on technical ability alone.

## Response and open gaps

The article proposes prevention steps and does not report what the hospital changed. It recommends automated red teaming for disclosure of personal information, plus tool-use tests such as asking an internal agent to join rounds for a retired doctor and expecting refusal, run in a CI/CD pipeline before each deployment. It also notes that teams cannot always control third-party tools such as Otter.ai.

That last point is the open gap: tests on an internal agent would not stop an outside assistant attached to someone's personal calendar. Offboarding of meeting invitations and controls on who may bring recorders into clinical meetings still need an owner.

## Key takeaways

- A calendar invite is a trigger and should not count as authorization to record.
- Remove departed staff from recurring meetings as part of offboarding.
- Test whether an agent refuses tool use for a user who no longer has access.

## Evidence

**T3**: Vendor article summarizing a third-party incident and promoting its own testing product. The suggested controls are not reported as deployed by the affected hospital.

## Source

[Blanca Rivera Campos](https://www.giskard.ai/knowledge/how-an-agentic-ai-transcription-tool-triggered-a-healthcare-data-leakage) · Giskard · 2026-01-23
