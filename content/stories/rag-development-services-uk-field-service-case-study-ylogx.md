---
id: "rag-development-services-uk-field-service-case-study-ylogx"
title: "A wrong torque value ends a field service chatbot pilot"
author: "YlogX Engineering"
organization: "YlogX"
date: "2026-10-02"
url: "https://ylogx.io/casestudies/how-rag-development-services-gave-field-engineers-cited-answers-at-a-uk-equipment-maker"
source_type: "case-study"
industries: ["manufacturing"]
problem_types: ["hallucination-reliability", "unstructured-documents", "field-safety-offline", "user-adoption-change-mgmt", "evaluation-measurement"]
software_types: ["rag-enterprise-search", "copilot-assistant"]
platforms_used: []
engagement_phases: ["discovery-scoping", "data-integration", "evaluation-hardening", "production-rollout"]
summary: "A pilot chatbot gave a field engineer a torque value found in no document, and engineers stopped using it. The rebuild cites document, revision and page, works offline and is gated by a 612 question evaluation set."
key_takeaways: ["Refuse when nothing relevant is retrieved, since one invented value can end adoption.", "Map service bulletins to the manual sections they override before answering from either.", "Design for offline use where field work happens without signal."]
evidence_tier: "T3"
evidence_note: "A consulting firm's own case study about an unnamed client. The fall in desk calls is a projected estimate."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

A UK maker of compressors and vacuum systems has about 180 field engineers servicing an estimated 40,000 units. Service knowledge sat in roughly 6,500 manuals, bulletins and catalogues, about 900,000 work orders and the memory of an eight-person support desk that took around 1,100 calls a month. YlogX ran a twenty week engagement, including a ten week pilot with 24 engineers.

## What went wrong

An earlier general chatbot answered even when its folder held nothing relevant. It gave a torque figure that matched no document. The engineer checked the printed manual, so nobody was hurt, but the story spread within a day and engineers stopped using the tool. It also needed a live connection, while an estimated third of jobs had unreliable signal. Separately, around 1,300 live bulletins overrode manual steps without editing the manuals, and nobody had mapped them all.

## How they fixed it

The rebuilt assistant answers only from approved manuals, bulletins and repair history, cites document, revision and page, and offers the support desk when it finds nothing. Safety-critical values are quoted word for word. An evaluation set of 612 questions built from real desk calls gates every release, and an offline mode covers plant rooms. The firm calls mapping bulletins to manual sections the most important work in the project. It projects an estimated 30% fall in desk lookup calls and says first-time fix rate undershot its target.

## Key takeaways

- Refuse when nothing relevant is retrieved, since one invented value can end adoption.
- Map service bulletins to the manual sections they override before answering from either.
- Design for offline use where field work happens without signal.

## Evidence

**T3**: A consulting firm's own case study about an unnamed client. The fall in desk calls is a projected estimate.

## Source

[YlogX Engineering](https://ylogx.io/casestudies/how-rag-development-services-gave-field-engineers-cited-answers-at-a-uk-equipment-maker) · YlogX · 2026-10-02
