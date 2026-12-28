---
id: "wns-metro-shipping-customs-ai"
title: "Metro Shipping checked dozens of fields per declaration"
author: "A WNS Perspective"
organization: "WNS"
date: "2023-08-14"
url: "https://www.wns.com/perspectives/case-studies/metro-shipping-transforms-customs-clearance-with-ai-led-digitization"
source_type: "case-study"
industries: ["logistics-supply-chain"]
problem_types: ["unstructured-documents", "data-quality-silos", "evaluation-measurement", "workflow-orchestration"]
software_types: ["customs-document-processing", "document-extraction-idp"]
platforms_used: ["wns-malkom", "wns-skense"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "production-rollout"]
summary: "WNS describes a customs workflow handling about 1,500 declarations a week. One incorrect field can hold up a declaration with dozens of correct values."
key_takeaways: ["Show the source for each extracted value and direct exceptions to a specialist.", "Count declarations accepted without a correction."]
evidence_tier: "T3"
evidence_note: "WNS reports on a post-Brexit increase in documentation at Metro Shipping. The case volume reflects that period."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

WNS (August 14, 2023) describes a co-created customs digitization engagement. Metro Shipping had pre-empted the UK CHIEF-to-CDS transition by building an API based on the EU Common Data Model (CuDoS) and challenged WNS to digitize the PDFs received from customers and supply-chain partners; the Technical Solutions Director's testimonial reports daily calls during go-live, then weekly, then monthly review. WNS gives volumes and field counts. The exact change in turnaround time remains unclear.

## What went wrong

- **Post-Brexit documentation surge.** Customs clearance requirements became more complex and paperwork volume grew exponentially, lengthening turnaround and cascading into sales, transport costs, port congestion and SLA risk — worst for perishable goods on short windows.
- **Manual formality handling scaled by headcount.** Without digitization the client had to allocate additional resources for customs formalities, and manual processes introduced inadvertent errors.
- **Customer PDFs are the ingestion problem.** The challenge was not the declaration system (CuDoS already existed) but digitizing the PDFs customers and partners sent.

## How they fixed it

- **Ingest + contextualize.** Malkom handles document digitization/ingestion (custom connectors/APIs, digital files, flat files, images); SKENSE extracts and contextualizes data with customizable business rules, AI/ML models and ontologies.
- **Straight-through only when validated.** Auto quality checks use validation/business rules or reference-data comparison, enabling straight-through processing if all fields are correct; champion-challenger retraining and an auditable trail with search support feedback loops.
- **Commercial model matched to risk.** WNS reports zero upfront cost, pay-per-use, and contractually guaranteed performance; the go-live was managed with daily calls tapering to monthly review.

## Playbook steps

1. Separate the declaration system from document ingestion: if the target API exists (CuDoS here), scope the AI work to digitizing inbound PDFs into it.
2. Define straight-through by validation rules and reference data, not by extraction confidence alone; keep an audit trail for every declaration.
3. Contract on throughput and guaranteed performance before go-live, and taper governance calls (daily → weekly → monthly) as evidence accumulates.
4. Report TAT, accuracy and resource figures only with the values attached — the source's percentage headings did not survive fetch, a reminder to capture numbers at source.

## Key takeaways

- Throughput is concrete and vendor-reported: over 1,500 import/export declarations and TADs per week for an average of 50-60 clients, 200 declarations digitized per day at an average of ~40 extracted fields per declaration, handling volume spikes.
- The integration point was the client's own CuDoS API (EU-CDM-based) for the CHIEF-to-CDS transition, with go-live on January 1, 2021 — the AI work was ingestion into an existing target, not a new declaration system.
- WNS reports that the team handled a 25% increase in volume with fewer resources. The exact reduction is unclear.
- The platform pattern is ingest (Malkom) + AI extraction/contextualization (SKENSE) + rule/reference validation + champion-challenger retraining, with pay-per-use and contractually guaranteed performance.

## Evidence

**T3** — WNS reports on a post-Brexit increase in documentation at Metro Shipping. The case volume reflects that period.

## Source

[A WNS Perspective](https://www.wns.com/perspectives/case-studies/metro-shipping-transforms-customs-clearance-with-ai-led-digitization) · WNS · 2023-08-14
