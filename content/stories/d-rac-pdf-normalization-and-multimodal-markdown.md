---
id: "d-rac-pdf-normalization-and-multimodal-markdown"
title: "D-RAC: PDF Normalization and Multimodal Markdown Conversion for Retrieval-Aware Chunking"
author: "Uday Allu, Abhivanth Sivaprakash, Pratik Singh, Aman Manocha"
organization: "Yellow.ai / arxiv.org"
date: "2026-09-21"
url: "https://arxiv.org/abs/2609.24220"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["unstructured-documents", "data-quality-silos", "latency-cost", "hallucination-reliability", "evaluation-measurement"]
software_types: ["rag-enterprise-search", "llm-evaluation-harness"]
platforms_used: ["openai-gpt-4", "google-gemini", "pymupdf", "aws-bedrock", "pdfminer"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "D-RAC normalizes DOCX, PPTX, XLSX, HTML, scans, and PDFs into rendered PDF pages. A single multimodal LLM pass converts pages to retrieval-optimized Markdown. Chunk planning then uses identifiers, not regenerated text. The method processed 236 documents and 795 pages in 72 minutes with zero errors."
key_takeaways: ["Use PDF as the universal visual interchange format for heterogeneous documents.", "Use the multimodal LLM once for conversion, then plan chunks over identifiers.", "Convert tables to self-contained prose before embedding."]
evidence_tier: "T2"
evidence_note: "Named authors from Yellow.ai AI Research Team present first-hand preprint results."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected rule-based extraction or OCR to preserve reading order and tables. In practice, extraction destroyed reading order, flattened tables, and lost heading hierarchy."
---

## Context

D-RAC normalizes DOCX, PPTX, XLSX, HTML, scans, and PDFs into rendered PDF pages. A single multimodal LLM pass converts pages to retrieval-optimized Markdown. Chunk planning then uses identifiers, not regenerated text. The method processed 236 documents and 795 pages in 72 minutes with zero errors.



- **Other tools mentioned:** W-RAC, D-RAC, LibreOffice, RAG-Multi-Corpus

## What went wrong

- **Rule-based extraction and OCR destroyed reading order, flattened tables, and lost heading hierarchy.** — *Root cause:* PDF is a presentation format, not a semantic format. Text order follows geometry, not reading order.
- **Fully agentic chunking incurred high token costs and hallucination risk.** — *Root cause:* The LLM had to repair extraction damage and regenerate full document text.
- **W-RAC required recoverable structure such as HTML.** — *Root cause:* Deterministic parsing had no reliable structure to parse in PDFs.

## How to respond

- **Normalize all inputs to PDF, then render pages to PNG at 200 DPI.** — PDF rendering is deterministic and preserves visual content across formats. Trade-off: Adds a deterministic rendering stage before LLM use.
- **Use one multimodal LLM pass to convert rendered pages to Markdown and rewrite tables as self-contained prose.** — Preserves heading hierarchy and avoids fragmented table cells in embeddings. Trade-off: Pays text-generation cost once during conversion.
- **Plan chunks over stable identifiers instead of regenerating source text.** — Reduces output tokens and hallucination surface during chunking. Trade-off: Requires deterministic parsing into ID-addressable units first.

## Measured outcomes and stack

- **Chunking-stage output tokens vs agentic chunking**: 95.7% reduction *(first-hand)*
- **Chunking cost under GPT-4.1 pricing**: 77.8% reduction *(first-hand)*
- **Chunking cost under Gemini 2.5 Pro pricing**: 85.6% reduction *(first-hand)*
- **Chunking time vs agentic chunking**: 75% reduction *(first-hand)*
- **Corpus conversion and chunking**: 236 documents, 795 pages in 72 minutes, zero errors, 1,748 chunks *(first-hand)*
- **Stack:** models=GPT-4.1, Gemini 2.5 Pro | orchestration/RAG=D-RAC, W-RAC, multimodal Markdown conversion, ID-addressable chunk planning | enterprise=PDF, DOCX, PPTX, XLSX, HTML, scanned images

## Playbook steps

- Normalize DOCX, PPTX, XLSX, HTML, scans, and PDFs to PDF with deterministic tooling.
- Render each PDF page to PNG at 200 DPI, capped at 1,568 pixels per dimension.
- Batch 5 rendered pages per multimodal LLM conversion call.
- Convert pages to Markdown and rewrite tables as row-level prose statements.
- Parse Markdown deterministically into ID-addressable units.
- Plan chunk boundaries by emitting ordered identifier lists.
- **Trap / anti-pattern:** Do not rely on rule-based PDF extraction for multi-column layouts and dense tables.
- **Trap / anti-pattern:** Do not use a large vision model for both understanding and chunk generation.
- **Trap / anti-pattern:** Do not regenerate full document text during chunking.
- **Ask on scoping call:** What input formats dominate the knowledge base?
- **Ask on scoping call:** How many pages and tables appear per document?
- **Ask on scoping call:** Can documents be rendered deterministically to PDF?
- **Ask on scoping call:** What chunking cost and latency targets apply?

## Key takeaways

- Use PDF as the universal visual interchange format for heterogeneous documents.

- Use the multimodal LLM once for conversion, then plan chunks over identifiers.

- Convert tables to self-contained prose before embedding.

## Evidence

**T2** — Named authors from Yellow.ai AI Research Team present first-hand preprint results.

## Source

[Uday Allu, Abhivanth Sivaprakash, Pratik Singh, Aman Manocha](https://arxiv.org/abs/2609.24220) · Yellow.ai / arxiv.org · 2026-09-21
