---
id: "document-ai-in-production-why-pdf-demos-lie"
title: "Document AI in Production: Why PDF Demos Lie"
author: "Tian Pan"
organization: "Independent Engineering"
date: "2026-04-17"
url: "https://tianpan.co/blog/2026/04/17/document-ai-production-pdf-pipeline"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["hallucination-reliability", "evaluation-measurement", "production-monitoring-drift", "unstructured-documents", "latency-cost"]
software_types: ["document-extraction-idp", "rag-enterprise-search"]
platforms_used: ["aws-textract", "azure", "llamaindex", "anthropic-claude"]
engagement_phases: ["prototype-poc", "data-integration", "evaluation-hardening", "production-rollout"]
summary: "Clean PDF demos hide production failures. Real traffic includes multi-column layouts, complex tables, scans, and skewed pages. LLM extraction can return well-formed JSON with wrong values and no error signal. Production pipelines need confidence scores, business-rule checks, human review routing, and queue-based processing."
key_takeaways: ["Production document AI fails silently more often than it crashes.", "Confidence scores and business rules are required quality signals.", "Human-in-the-loop works as a routing layer, not a workaround.", "Queue-based workers scale better than synchronous demo code."]
evidence_tier: "T5"
evidence_note: "Secondary vendor-neutral blog post with no named customer deployment."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expect demo accuracy on clean PDFs to transfer to production. Production traffic includes 20-40% non-standard documents and silent semantic errors that pass schema validation."
---

## Context

Clean PDF demos hide production failures. Real traffic includes multi-column layouts, complex tables, scans, and skewed pages. LLM extraction can return well-formed JSON with wrong values and no error signal. Production pipelines need confidence scores, business-rule checks, human review routing, and queue-based processing.


- **Other tools mentioned:** LlamaParse, Docling, Unstructured, Azure Document Intelligence, Google Document AI

## What went wrong

- **Multi-column layouts parsed as a single interleaved column.** — *Root cause:* Parsers read left-to-right across columns and merge separate text streams.
- **Complex tables with merged cells and nested headers lose row-column relationships.** — *Root cause:* Table flattening during parsing and format conversion.
- **LLM extraction returns HTTP 200 and valid JSON with hallucinated or mis-mapped values.** — *Root cause:* No visible error signal for semantic errors.
- **Naive chunking breaks records across chunks.** — *Root cause:* Chunker does not preserve record boundaries.
- **Synchronous processing creates a bottleneck at thousands of documents per day.** — *Root cause:* Single-threaded processing couples arrival rate to processing rate.

## How to respond

- **Add field-level confidence scores and route low-confidence fields to human review.** — Separates high-confidence automation from uncertain cases before database commit. Trade-off: Adds review overhead for uncertain extractions.
- **Add business-rule validation such as line-item sums equaling totals.** — Catches cross-field errors that schema validation misses. Trade-off: Requires domain rules per document type.
- **Use a queue-based ingestion, classification, and stateless worker architecture.** — Decouples arrival rate from processing rate and allows horizontal scaling. Trade-off: More infrastructure than synchronous demo code.
- **Retry transient failures with exponential backoff and route exhausted retries to a dead-letter queue.** — Prevents silent drops and surfaces failure patterns. Trade-off: Requires DLQ investigation process.
- **Place checkpoints pre-extraction, post-extraction pre-commit, and in periodic audit.** — Rejects poor inputs early and catches drift in automated approvals. Trade-off: Adds validation steps at each stage.

## Measured outcomes and stack

- **Share of real-world enterprise documents outside standard demo templates**: 20-40% *(unverified)*
- **Simple table extraction accuracy with modern tools**: 95-99% *(unverified)*
- **Unstructured accuracy on simple tables**: 100% *(vendor-claimed)*
- **Azure custom extractor training time**: 32 minutes *(vendor-claimed)*
- **Stack:** models=n/a | orchestration/RAG=queue-based workers, LlamaIndex-based RAG pipelines | enterprise=S3, GCS

## Playbook steps

- Test on messy production-like documents, not only clean demo PDFs.
- Add preprocessing for deskew, DPI normalization, and contrast adjustment.
- Classify document type before routing to a specialized extractor.
- Record confidence scores with every extraction.
- Validate schema and business rules before database commit.
- Route low-confidence fields to human review.
- **Trap / anti-pattern:** Treat human review as a temporary crutch to remove later.
- **Trap / anti-pattern:** Convert PDF to Markdown and discard bounding boxes and reading order.
- **Trap / anti-pattern:** Use naive chunking that splits records across chunks.
- **Trap / anti-pattern:** Trust HTTP 200 and valid JSON as proof of correct extraction.
- **Trap / anti-pattern:** Drop documents that exhaust retries without a dead-letter queue.
- **Ask on scoping call:** What share of production documents use non-standard layouts or scans?
- **Ask on scoping call:** Which fields require human review based on business risk?
- **Ask on scoping call:** What confidence threshold separates automation from review?
- **Ask on scoping call:** What business rules can validate cross-field consistency?
- **Ask on scoping call:** What daily volume and peak arrival rate must the queue handle?

## Key takeaways

- Production document AI fails silently more often than it crashes.

- Confidence scores and business rules are required quality signals.

- Human-in-the-loop works as a routing layer, not a workaround.

- Queue-based workers scale better than synchronous demo code.

## Evidence

**T5** — Secondary vendor-neutral blog post with no named customer deployment.

## Source

[Tian Pan](https://tianpan.co/blog/2026/04/17/document-ai-production-pdf-pipeline) · Independent Engineering · 2026-04-17
