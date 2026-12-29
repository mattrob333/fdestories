---
id: "invoice-extraction-accuracy-why-90-breaks-in-production"
title: "Invoice Extraction Accuracy: Why 90% Breaks in Production"
author: "Anubhav Nagpal"
organization: "strategypeeps.com"
date: "2026-06-09"
url: "https://strategypeeps.com/document-ai-in-practice-what-invoice-extraction-gets-wrong/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["unstructured-documents", "evaluation-measurement", "workflow-orchestration", "user-adoption-change-mgmt"]
software_types: ["document-extraction-idp", "finance-ap-automation"]
platforms_used: ["azure", "aws-textract", "power-automate", "servicenow"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "Off-the-shelf invoice extraction reaches 85-90% field accuracy in pilots. The remaining errors cluster on multi-page, non-standard, and low-quality invoices. Production needs per-field thresholds, exception routing, and vendor templates."
key_takeaways: ["The last 10-15% of errors are structural, not random noise.", "Per-field thresholds beat a single global threshold.", "Exception routing inside existing AP tools prevents queue bottlenecks.", "Vendor templates matter more than general model tuning for top vendors."]
evidence_tier: "T5"
evidence_note: "Secondary vendor-neutral blog post with no named customer deployment."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected 90% field accuracy to mean low manual work. In production, errors clustered on complex invoices and created a human queue that blocked ROI."
---

## Context

Off-the-shelf invoice extraction reaches 85-90% field accuracy in pilots. The remaining errors cluster on multi-page, non-standard, and low-quality invoices. Production needs per-field thresholds, exception routing, and vendor templates.



- **Other tools mentioned:** Rossum, Azure Document Intelligence

## What went wrong

- **Field-level accuracy hid queue load.** — *Root cause:* Pilots measured isolated fields, not straight-through processing.
- **Errors clustered on complex documents.** — *Root cause:* Non-standard layouts, multi-page line items, handwriting, merged cells, and low-resolution scans degraded extraction.
- **Single global confidence threshold created a bottleneck.** — *Root cause:* All low-confidence documents went to one shared inbox with no triage.
- **Vendor layouts were not handled consistently.** — *Root cause:* General model lacked positional references for smaller or international vendors.

## How to respond

- **Set per-field confidence thresholds by financial risk.** — Totals, VAT, and bank details get tighter control than low-risk reference fields. Trade-off: Requires engineering work to configure and maintain thresholds.
- **Route exceptions inside the existing AP workflow by type and risk tier.** — Reviewers process high-value exceptions first instead of FIFO order. Trade-off: Requires integration with the current AP tool.
- **Build dedicated templates for top vendors by volume.** — Top vendors have stable layouts that a general model handles poorly. Trade-off: Template build and maintenance work must be scoped from day one.
- **Enforce minimum scan resolution at ingestion.** — OCR confidence collapses below 150 DPI before extraction starts. Trade-off: Low-resolution files are rejected and re-queued.
- **Log reviewer corrections and feed them into retraining.** — Live correction data targets the actual failure categories. Trade-off: Needs a retraining pipeline and three to four months of production data.

## Measured outcomes and stack

- **Off-the-shelf extraction accuracy**: 85-90% *(unverified)*
- **Invoices touching human queue at 5,000 per month**: approximately 500 *(unverified)*
- **Share of invoices from top 20 vendors**: 60-70% *(unverified)*
- **Straight-through processing target above 80%**: requires at least one full retraining cycle *(unverified)*
- **Stack:** models=n/a | orchestration/RAG=power-automate, servicenow | enterprise=ERP / AP system via API

## Playbook steps

- Define the straight-through processing rate target before selecting a model.
- Audit the top 30 vendors by volume and layout type.
- Set per-field confidence thresholds mapped to financial risk.
- Build exception routing inside the existing AP workflow.
- Create dedicated templates for high-volume vendors.
- Enforce a minimum scan resolution quality gate at ingestion.
- **Trap / anti-pattern:** Measure success by field-level accuracy instead of straight-through processing rate.
- **Trap / anti-pattern:** Use one global confidence threshold for all fields.
- **Trap / anti-pattern:** Send all exceptions to a single shared inbox.
- **Trap / anti-pattern:** Discard reviewer corrections instead of feeding retraining.
- **Trap / anti-pattern:** Size the review queue for average daily volume only.
- **Ask on scoping call:** What straight-through processing rate justifies the business case?
- **Ask on scoping call:** Which top vendors account for most invoice volume?
- **Ask on scoping call:** What scan resolution do ingested documents meet?
- **Ask on scoping call:** Which existing AP tool will host exception routing?
- **Ask on scoping call:** Which fields carry the highest financial risk?

## Key takeaways

- The last 10-15% of errors are structural, not random noise.

- Per-field thresholds beat a single global threshold.

- Exception routing inside existing AP tools prevents queue bottlenecks.

- Vendor templates matter more than general model tuning for top vendors.

## Evidence

**T5** — Secondary vendor-neutral blog post with no named customer deployment.

## Source

[Anubhav Nagpal](https://strategypeeps.com/document-ai-in-practice-what-invoice-extraction-gets-wrong/) · strategypeeps.com · 2026-06-09
