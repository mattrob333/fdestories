---
id: "document-ai-breaks-at-schema-validation-and-queue-design"
title: "Document AI breaks at schema validation and queue design, not OCR accuracy"
author: "Naveen Karakavalasa"
organization: "Independent Engineering"
date: "2026-04-02"
url: "https://www.nkspace.dev/learning-log/document-ai-in-production-part-2"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["data-quality-silos", "unstructured-documents", "production-monitoring-drift", "workflow-orchestration"]
software_types: ["document-extraction-idp"]
platforms_used: ["aws-textract", "slack", "azure"]
engagement_phases: ["prototype-poc", "data-integration", "evaluation-hardening", "production-rollout"]
summary: "DocPipeline extracted fields correctly but returned inconsistent types and formats. Downstream systems failed silently on dates, amounts, and missing required fields. The fix was a per-document-type schema validation layer after extraction. A second fix split OCR and extraction into two independent queues so one failed page did not discard a whole job."
key_takeaways: ["Schema validation, not OCR accuracy, caused silent downstream breaks.", "Per-page queue isolation enables partial completion and targeted retries.", "Field-level confidence routing preserves automation on clean fields."]
evidence_tier: "T2"
evidence_note: "Named author describes first-hand DocPipeline build and failures."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team assumed extracted fields meant usable data and that the queue was simple infrastructure. In reality, values arrived in wrong formats and one bad page failed the entire 20-page job with no retry or visibility."
---

## Context

DocPipeline extracted fields correctly but returned inconsistent types and formats. Downstream systems failed silently on dates, amounts, and missing required fields. The fix was a per-document-type schema validation layer after extraction. A second fix split OCR and extraction into two independent queues so one failed page did not discard a whole job.



- **Other tools mentioned:** DocPipeline, PaddleOCR, Azure Document Intelligence, Google Document AI, Google Sheets

## What went wrong

- **Extracted values had inconsistent types and formats, e.g. invoice_date as '15th March 2024' instead of ISO 8601, total_amount as '$1,234.00' instead of float.** — *Root cause:* No schema validation layer after extraction; model output passed directly downstream.
- **Required fields returned null and passed silently; tax_rate arrived as '18%', '0.18', or '18'.** — *Root cause:* No required-field presence check or normalization rules.
- **One unreadable page caused the entire job to fail with no partial results, retry, or visibility.** — *Root cause:* Single pipeline treated a 15 to 30 step job as one operation.

## How they fixed it

- **Added schema validation immediately after extraction with type coercion, required-field flagging, and confidence thresholds for human review.** — Defined what extracted successfully means in downstream-expected types and formats. Trade-off: Schema must be maintained per document type; a purchase order schema differs from a utility bill schema.
- **Split pipeline into ocr_queue for stateless GPU OCR workers and ocr_results for extraction workers.** — Only the failed page retries; successful pages continue and failed pages keep full event history in dead-letter state. Trade-off: Two queues and workers to operate instead of one pipeline.
- **Requeue schema failures to ocr_results with updated prompt without re-running OCR; requeue OCR failures to ocr_queue with fallback engine.** — Preserved raw text for schema retries and isolated OCR engine failures. Trade-off: Requires fallback OCR engine integration, e.g. PaddleOCR and Azure Document Intelligence.
- **Used confidence-threshold routing at field level, not document level, so only uncertain fields go to review.** — An 18 of 20 field invoice did not block the entire document for review. Trade-off: Requires field-level confidence scores from the model.

## Measured outcomes and stack

- **Steps per document job**: 15-30 *(first-hand)*
- **Confidence threshold range for routing**: 0.7 to 0.8 *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=ocr_queue, ocr_results, dead-letter state | enterprise=ERP system, webhook, Google Sheets, Slack, cloud storage, UI review

## Playbook steps

- Test five real production documents and check exact downstream type and format, not only whether fields were found.
- Build a per-document-type schema with field names, types, required flags, format rules, and confidence floor.
- Run schema validation immediately after extraction before any downstream write.
- Split OCR and extraction into separate queues with independent workers.
- Retry failed pages individually; keep failed pages in dead-letter state with event history.
- Route only low-confidence fields to human review.
- **Trap / anti-pattern:** Treating model-found fields as production-ready data.
- **Trap / anti-pattern:** Using one schema for all document types.
- **Trap / anti-pattern:** Failing an entire job when one page fails.
- **Trap / anti-pattern:** Re-running OCR when only schema validation failed.
- **Trap / anti-pattern:** Flagging an entire document for review when only two fields are uncertain.
- **Ask on scoping call:** What happens when a field is extracted but in the wrong format?
- **Ask on scoping call:** What happens when a required field comes back null?
- **Ask on scoping call:** Which document types need separate schemas?
- **Ask on scoping call:** What confidence floor triggers human review per field?
- **Ask on scoping call:** Which fallback OCR engine handles a failed page?

## Key takeaways

- Schema validation, not OCR accuracy, caused silent downstream breaks.

- Per-page queue isolation enables partial completion and targeted retries.

- Field-level confidence routing preserves automation on clean fields.

## Evidence

**T2** — Named author describes first-hand DocPipeline build and failures.

## Source

[Naveen Karakavalasa](https://www.nkspace.dev/learning-log/document-ai-in-production-part-2) · Independent Engineering · 2026-04-02
