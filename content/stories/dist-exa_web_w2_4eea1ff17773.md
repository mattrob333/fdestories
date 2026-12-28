---
id: "dist-exa_web_w2_4eea1ff17773"
title: "RAG bot quoted wrong insurance deductible due to parsing and chunking"
author: "unknown"
organization: "reactapp.top"
date: "2026-09-26"
url: "https://www.reactapp.top/en/articles/when-a-rag-bot-quotes-the-wrong-insurance-deductible"
source_type: "engineering-blog"
industries: ["insurance"]
problem_types: ["hallucination-reliability", "evaluation-measurement", "unstructured-documents"]
software_types: ["rag-enterprise-search"]
platforms_used: ["langchain", "llamaindex", "aws-textract", "azure", "openai-whisper", "deepgram", "slack", "bm25"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "A RAG assistant quoted a $500 flood deductible instead of $5,000. PDF extraction broke the number across lines, and a fixed-size chunker split it further. The team rebuilt parsing first, then tested chunking tiers against a golden question set."
key_takeaways: ["Parsing sets the ceiling for chunking quality.", "A boring recursive baseline prevents expensive chunkers from looking better than they are.", "Parent-document retrieval separates match size from delivery size.", "Refusal paths belong in product requirements for regulated answers."]
evidence_tier: "T5"
evidence_note: "Composite teaching narrative with invented names and amounts; failure modes described as typical for production RAG."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected a smarter chunker to fix wrong answers. In reality, the parser had already destroyed headings and tables, so no chunker could recover the correct boundaries."
---

## Context

A RAG assistant quoted a $500 flood deductible instead of $5,000. PDF extraction broke the number across lines, and a fixed-size chunker split it further. The team rebuilt parsing first, then tested chunking tiers against a golden question set.



- **Other tools mentioned:** LlamaParse, Unstructured.io, Docling, PaddleOCR, Tesseract, AssemblyAI, spaCy, RAPTOR

## What went wrong

- **Deductible $5,000 was retrieved as $5 and $500, causing a confident wrong answer.** — *Root cause:* PDF extraction broke a number across lines, then a fixed-size chunker sliced every 500 characters.
- **Headings collapsed into body copy and deductible tables flattened into run-on text.** — *Root cause:* Naive text extraction destroyed document structure before chunking.
- **Recursive baseline failed on long sections and hits without policy or section context.** — *Root cause:* Chunks lacked header path metadata and matching size differed from delivery size.

## How to respond

- **Rebuilt parsing to emit structured markdown with titles, tables, and lists; added OCR confidence for scans.** — Chunkers could split on real headings and keep tables intact. Trade-off: Requires parser selection per input type.
- **Set recursive character splitting at 500 tokens with 50 overlap as the measured baseline.** — On re-parsed text it kept the deductible section and table together. Trade-off: Baseline only; not the finished design.
- **Upgraded to parent-document retrieval so small units match and larger parent sections are delivered.** — Answers gained surrounding section context. Trade-off: Higher indexing and retrieval complexity than flat chunks.
- **Added a refusal and escalation path when a deductible cannot be verified from the filed form.** — Prevents casually wrong high-stakes answers. Trade-off: More escalations than confident guessing.

## Measured outcomes and stack

- **Golden-set accuracy with recursive-500/50**: ~71% *(unverified)*
- **Golden-set accuracy after rebuild**: ~71% → near 93% *(unverified)*
- **Golden-set size**: ~80 questions → ~300 questions *(unverified)*
- **Stack:** models=embedding model (unnamed), LLM (unnamed) | orchestration/RAG=vector store, recursive character splitting, header splitting, parent-document retrieval | enterprise=n/a

## Playbook steps

- Inspect the extracted text, not the PDF, before tuning chunkers.
- Match parsers to input type and require structured markdown or layout blocks.
- Ship recursive 500-token / 50-overlap splitting as a measured baseline.
- Build a golden question set and require new chunkers to beat the baseline.
- Add header metadata and parent-document retrieval before model-based chunking.
- Route by document class instead of seeking one universal chunker.
- **Trap / anti-pattern:** Tuning splitters before repairing extraction.
- **Trap / anti-pattern:** Using fixed-size chunking beyond prototypes.
- **Trap / anti-pattern:** Applying semantic chunking tuned on speech to dense policy prose.
- **Trap / anti-pattern:** Using proposition chunking where verbatim citation is required.
- **Trap / anti-pattern:** Adopting hierarchical RAPTOR for frequently updated policy forms.
- **Ask on scoping call:** Which input types must be parsed: native PDFs, scans, HTML, decks, or audio?
- **Ask on scoping call:** How often do source documents change, and what rebuild budget exists?
- **Ask on scoping call:** What golden question set defines acceptable accuracy?
- **Ask on scoping call:** When must the assistant refuse instead of answer a deductible or similar value?

## Key takeaways

- Parsing sets the ceiling for chunking quality.

- A boring recursive baseline prevents expensive chunkers from looking better than they are.

- Parent-document retrieval separates match size from delivery size.

- Refusal paths belong in product requirements for regulated answers.

## Evidence

**T5** — Composite teaching narrative with invented names and amounts; failure modes described as typical for production RAG.

## Source

[unknown](https://www.reactapp.top/en/articles/when-a-rag-bot-quotes-the-wrong-insurance-deductible) · reactapp.top · 2026-09-26
