---
id: "making-legacy-data-sap-ready-attribute-gaps-and-enrichment"
title: "Making Legacy Data SAP-Ready: Attribute Gaps and Enrichment"
author: "Steele Arbeeny"
organization: "exa.ai"
date: "2026-06-10"
url: "https://exa.ai/library/podcast/v7pfb86v0wx/episode/mq49hfbfmrs"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["legacy-integration", "data-quality-silos"]
software_types: ["erp-data-foundation"]
platforms_used: ["sap-s4hana"]
engagement_phases: ["discovery-scoping", "data-integration", "evaluation-hardening"]
summary: "The guest compares JDE and SAP customer and vendor records. JDE stores about 10 attributes in an address book module. SAP requires about 100 attributes. Teams must enrich legacy data before migration. They cannot leave required SAP fields blank."
key_takeaways: ["Attribute gaps between legacy ERP and SAP drive enrichment work.", "Data selection affects both migration agility and AI relevance.", "Required-field design must be checked early in scoping."]
evidence_tier: "T3"
evidence_note: "Named podcast guest, North American CTO of SNP, speaking first-hand about SAP migration practice."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams may assume legacy records can move directly into SAP. In reality, SAP requires far more attributes, so teams must enrich and decide what to carry forward."
---

## Context

The guest compares JDE and SAP customer and vendor records. JDE stores about 10 attributes in an address book module. SAP requires about 100 attributes. Teams must enrich legacy data before migration. They cannot leave required SAP fields blank.



- **Other tools mentioned:** JD Edwards (JDE), SNP software

## What went wrong

- **SAP requires about 100 customer or vendor attributes versus about 10 in JDE.** — *Root cause:* Source and target ERP data models differ in required fields.
- **Carrying all historical data forward can harm agility and AI training.** — *Root cause:* AI models learn from historical data and may learn outdated behavior.

## How to respond

- **Enrich legacy records to populate required SAP attributes.** — SAP cannot accept all required fields left blank. Trade-off: Enrichment adds work and requires decisions about which fields to change or keep.
- **Decide deliberately what historical data to bring forward instead of bringing everything.** — Training on data from 10 years ago can teach irrelevant past behavior. Trade-off: Excluding data may remove history needed for some uses.

## Measured outcomes and stack

- **AI initiatives failing to deliver value due to data**: 65% *(vendor-claimed)*
- **SNP projects completed with software portfolio**: over 15,000 *(vendor-claimed)*
- **Stack:** models=n/a | orchestration/RAG=n/a | enterprise=JD Edwards (JDE), SAP S/4HANA

## Playbook steps

- Compare source and target attribute counts before migration.
- List required SAP fields that have no source equivalent.
- Plan enrichment for missing required attributes.
- Decide what historical data to carry forward for agility and AI use.
- Check whether old training data reflects current behavior.
- **Trap / anti-pattern:** Leaving required SAP attributes blank.
- **Trap / anti-pattern:** Moving all historical data forward by default.
- **Trap / anti-pattern:** Training AI models on stale historical behavior.
- **Ask on scoping call:** How many required SAP attributes lack a source field?
- **Ask on scoping call:** Which attributes can be enriched, and from what source?
- **Ask on scoping call:** How old is the historical data proposed for AI training?
- **Ask on scoping call:** What data must be retained for audit or business history?

## Key takeaways

- Attribute gaps between legacy ERP and SAP drive enrichment work.

- Data selection affects both migration agility and AI relevance.

- Required-field design must be checked early in scoping.

## Evidence

**T3** — Named podcast guest, North American CTO of SNP, speaking first-hand about SAP migration practice.

## Source

[Steele Arbeeny](https://exa.ai/library/podcast/v7pfb86v0wx/episode/mq49hfbfmrs) · exa.ai · 2026-06-10
