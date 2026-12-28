---
id: "tonkean-coupa-procurement-intake"
title: "Why procurement requests started in Slack and Teams"
author: "Tonkean (reporting Michael van Keulen, Sagi Eliyahu and Alejandro Fernandez)"
organization: "Tonkean / Coupa"
date: "unknown"
url: "https://www.tonkean.com/customer-showcase/coupa"
source_type: "case-study"
industries: ["horizontal-enterprise"]
problem_types: ["data-quality-silos", "workflow-orchestration", "user-adoption-change-mgmt", "legacy-integration"]
software_types: ["procurement-intake-orchestration", "agentic-workflow", "copilot-assistant"]
platforms_used: ["coupa", "tonkean-procurementworks", "slack"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "production-rollout", "adoption-training"]
summary: "Tonkean describes connecting everyday messaging tools to Coupa. Employees bypassed the purchasing system and sent requests by email."
key_takeaways: ["Collect the required fields in the channel employees already use and create a tracked request in Coupa.", "Check that a retry creates only one requisition."]
evidence_tier: "T3"
evidence_note: "Tonkean describes an implementation for occasional purchase requesters. Frequent Coupa users had a different experience."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Tonkean's customer showcase (first appearing in the July edition of Procurement Magazine, heading into 2024) quotes Coupa CPO Michael van Keulen: procurement processes are 'the means by which you increase efficiency, make key strategic adjustments, and respond to large external risks at scale'. The diagnosis is upstream: 'In many organizations, the procurement process starts when you already have a requisition... That is too late.' Tonkean's framing is 'intent to procure' — engage when someone has a question, not when they are ready to buy.

## What went wrong

- **The system of record is loved by the wrong users.** Power users (procurement) loved Coupa; occasional requesters found it unfamiliar and went around it via email and one-off communications, losing compliance and spend visibility.
- **Intake starts too late.** Procurement engagement began at requisition, when the decision was already made, instead of at intent, when a question could still steer the purchase.
- **Process forces behavior change.** Tonkean CEO Sagi Eliyahu: 'problems with inefficiency often stem from processes that force employees to change their behavior and learn how to navigate systems they are not used to... you are losing in both hands: either losing compliance or losing efficiency.'

## How they fixed it

- **Meet requesters where they already work.** ProcurementWorks is accessible via Slack, Teams, email and custom portals; requests start through plain-language prompts and dynamic form sequences with catalog and non-catalog options; FAQs are handled automatically and requests route to the right approvers in Coupa.
- **Feed the system of record.** Tonkean augments Coupa's intake experience but still feeds requests and data back to procurement in Coupa — 'upstream innovation', not a parallel process.
- **Certify into the marketplace.** Coupa certified Tonkean for use within Coupa Business Spend Management and listed 'Tonkean Intake Orchestration for Coupa' on the Coupa App Marketplace.

## Playbook steps

1. Fix intake adoption before automating approvals: if requesters bypass the system of record, automating the record automates an empty pipe.
2. Start at 'intent to procure' — a question about procurement — and route to approvers in the system of record (Coupa), keeping the record authoritative.
3. Quote cycle-time results per named customer (Semrush 19 → 10 days) separately from unnamed 'some customers' claims (13 → 7 days, +40% spend under management).
4. Use the existing stack, policies and processes rather than a new front door that requires change management.

## Key takeaways

- The problem was adoption, not procurement capability: occasional requesters bypassed Coupa via email and one-off communications, losing compliance and spend-under-management visibility.
- Vendor-reported results: some Coupa customers cut cycle times from 13 to just 7 days and increased spend under management by 40%; Semrush (Alejandro Fernandez, Head of Global Procurement) reported 19 days to 10, with less time sifting orders from email, Slack and web forms.
- The solution keeps Coupa as the approver/system of record: Tonkean guides intake in Slack, Teams, email or portals, handles FAQs, and routes requests to the right approvers in Coupa.
- Coupa certified Tonkean for Coupa Business Spend Management and listed it on the Coupa App Marketplace — certification as the adoption mechanism.

## Evidence

**T3** — Tonkean describes an implementation for occasional purchase requesters. Frequent Coupa users had a different experience.

## Source

[Tonkean (reporting Michael van Keulen, Sagi Eliyahu and Alejandro Fernandez)](https://www.tonkean.com/customer-showcase/coupa) · Tonkean / Coupa · unknown
