---
id: "what-we-learned-processing-100-000-invoices-with-ai"
title: "The decimal separator error that survived invoice extraction"
author: "Leventech Solutions Engineering"
organization: "Leventech Solutions"
date: "2025-12-05"
url: "https://leventech.hu/en/blog/document-automation-lessons-from-100k-invoices"
source_type: "engineering-blog"
industries: ["logistics-supply-chain"]
problem_types: ["data-quality-silos", "production-monitoring-drift"]
software_types: ["finance-ap-automation", "document-extraction-idp"]
platforms_used: []
engagement_phases: ["data-integration", "evaluation-hardening", "production-rollout"]
summary: "A logistics company discovered about €23,000 in booking errors after its invoice processor interpreted decimal separators inconsistently."
key_takeaways: ["Compare booked amounts with independent records even when extraction looks correct.", "Track errors by supplier so a template change becomes visible in its own queue."]
evidence_tier: "T3"
evidence_note: "Leventech describes roughly 100,000 invoices over a year. The reported misbooked amount measures incorrect entries and does not establish a permanent loss."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

A logistics company processed about 8,000 invoices a month from 340 suppliers. Leventech’s extraction system scored 94% on test documents and 71% during its first week of actual use. Scans carried smudges and handwritten changes. One supplier sent amounts in the email body with a blank PDF attached.

## What went wrong

The most expensive error survived for months inside invoices the system counted as correct. Hungarian invoices used decimal commas while some suppliers used periods. In month seven the team found a separator problem in 12% of supposedly correct extractions. Earlier, a supplier template change had left 400 invoices waiting before anyone noticed. A replacement scanner also changed image characteristics enough to depress accuracy for two weeks.

## How they fixed it

Leventech added nightly reconciliation against bank statements, introduced alerts for deviations from known supplier layouts and recalibrated preprocessing for the new scanner. The team also split review by confidence. High-confidence invoices went through purchase order validation and booking. Reviewers checked flagged fields for the middle group and received partially filled records for manual processing in the lowest group.

## Key takeaways

- Compare booked amounts with independent records even when extraction looks correct.
- Track errors by supplier so a template change becomes visible in its own queue.

## Evidence

**T3** Leventech describes roughly 100,000 invoices over a year. The reported misbooked amount measures incorrect entries and does not establish a permanent loss.

## Source

[Leventech Solutions Engineering](https://leventech.hu/en/blog/document-automation-lessons-from-100k-invoices) · Leventech Solutions · 2025-12-05
