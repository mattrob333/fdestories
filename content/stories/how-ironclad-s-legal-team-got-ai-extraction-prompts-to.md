---
id: "how-ironclad-s-legal-team-got-ai-extraction-prompts-to"
title: "Two Ironclad contract fields stayed at 33% after prompt revisions"
author: "Elie Malkoun"
organization: "Ironclad"
date: "2026-12-03"
url: "https://ironcladapp.com/resources/customer-stories/ironclad-ai-extraction-prompting"
source_type: "case-study"
industries: ["legal"]
problem_types: ["semantic-business-logic", "unstructured-documents"]
software_types: ["clm-contract-intelligence", "document-extraction-idp"]
platforms_used: ["ironclad"]
engagement_phases: ["prototype-poc", "evaluation-hardening"]
summary: "Ironclad's legal group raised overall extraction accuracy from 63% to 85%. Price Lock Percent and Publicity still failed to follow the required output format."
key_takeaways: ["Score output format separately from clause discovery.", "Specify which document takes precedence when several contain contact details."]
evidence_tier: "T3"
evidence_note: "Malkoun reports six perfect fields in the second round. A separate set of order form prompts used the same design without a separate test cycle."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Ironclad needed contract properties beyond the parties and effective dates common to standard agreements. A negotiated term might appear in a services agreement, an order form or a data processing addendum. In some cases the absence of a clause determined the correct answer. The legal group tested ten properties across two rounds of 15 contracts each.

## What went wrong

A prompt tied to a section number missed equivalent clauses under other numbers. A request for a Boolean value could yield a different label, and a missing clause could produce an empty answer where a contractual default applied. The designated contact field scored only 33% in the first round.

## How they fixed it

The group specified accepted values and defaults and used headings to locate clauses. For the designated contact, the revised prompt searched the addendum first, then the services agreement's notices section and finally the order form's legal notice email. That field reached 100% in the second round. Format errors persisted for Price Lock Percent and Publicity.

## Key takeaways

- Score output format separately from clause discovery.
- Specify which document takes precedence when several contain contact details.

## Evidence

**T3** Malkoun reports six perfect fields in the second round. A separate set of order form prompts used the same design without a separate test cycle.

## Source

[Elie Malkoun](https://ironcladapp.com/resources/customer-stories/ironclad-ai-extraction-prompting) · Ironclad · 2026-12-03
