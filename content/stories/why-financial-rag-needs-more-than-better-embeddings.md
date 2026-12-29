---
id: "why-financial-rag-needs-more-than-better-embeddings"
title: "Why Financial RAG Needs More Than Better Embeddings"
author: "Shriram Shikhe"
organization: "ex a.ai / Machine Learning Tech Brief By HackerNoon"
date: "2026-08-23"
url: "https://exa.ai/library/podcast/lh8wx2dzpns/episode/2r918gqycx6"
source_type: "interview-podcast"
industries: ["financial-services"]
problem_types: ["unstructured-documents", "evaluation-measurement", "hallucination-reliability"]
software_types: ["rag-enterprise-search"]
platforms_used: ["openai", "openai-gpt-4", "langchain", "llamaindex", "aws-textract", "oracle"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "Financial RAG pipelines flatten tables and pages into plain text at parsing, embedding, and retrieval. FinanceBench showed GPT-4 Turbo still failed on SEC filing questions even with the correct pages supplied. The fixes discussed keep structure: use regulator-tagged sources, layout-aware parsing, metadata filters, multi-vector table descriptions, and routing arithmetic questions away from vector search."
key_takeaways: ["Structure loss at parsing, embedding, and retrieval compounds.", "Metadata filters are cheaper and more reliable than asking embeddings to infer period or entity.", "Search on table descriptions and reason over intact tables.", "Route math questions away from vector search and instrument the router."]
evidence_tier: "T3"
evidence_note: "Named podcast guest discussing published FinanceBench results and related research."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected a better extractor or better embeddings would fix financial RAG. In reality, flattening at every pipeline step caused failures, and search shape and structure handling moved accuracy more than the model alone."
---

## Context

Financial RAG pipelines flatten tables and pages into plain text at parsing, embedding, and retrieval. FinanceBench showed GPT-4 Turbo still failed on SEC filing questions even with the correct pages supplied. The fixes discussed keep structure: use regulator-tagged sources, layout-aware parsing, metadata filters, multi-vector table descriptions, and routing arithmetic questions away from vector search.

## What went wrong

- **Parsers converted two-dimensional pages into one-dimensional text and lost header and figure context.** — *Root cause:* Each pipeline component expected plain running text from the previous component.
- **Embedding models reduced whole tables to one vector and retrievers treated conceptual and arithmetic questions as nearest-neighbor search.** — *Root cause:* Structure was discarded before retrieval and reasoning.
- **Most labeled questions required numerical reasoning, not pure extraction.** — *Root cause:* Pipelines treated math questions as search queries.

## How to respond

- **Find regulator-structured copies such as EDGAR HTML or XBRL before parsing a PDF print.** — The source already carries structure that PDF parsing must reconstruct. Trade-off: Tagged filings do not cover decks, credit agreements, scanned documents, or email attachments.
- **Use layout-aware parsing and record period and entity metadata, then filter on those fields before vector search.** — Hard metadata constraints remove wrong-period tables without relying on embedding similarity. Trade-off: Requires parser output that preserves coordinates and table context.
- **Embed a short prose description of each table as the searchable key, then return the original table intact to the model.** — Search uses prose, while reasoning uses the original grid. Trade-off: Adds description generation and a lookup back to source tables.
- **Route questions at the front: conceptual questions to vector search and arithmetic questions to a calculation path.** — Math questions need computation, not semantic proximity. Trade-off: A misrouted arithmetic question can return a fluent but wrong answer.

## Measured outcomes and stack

- **Oracle setting accuracy with exact pages supplied**: 15% wrong *(independent)*
- **Stack:** models=GPT-4 Turbo, OpenAI Ada 002 embeddings, finance-trained embeddings | orchestration/RAG=vector store retrieval, metadata filtering, multi-vector retrieval, hybrid routing | enterprise=EDGAR HTML, XBRL filings, European single electronic format

## Playbook steps

- Check for a regulator-structured source before parsing a PDF.
- Parse with layout awareness and preserve table coordinates, period, and entity.
- Filter candidates on period and entity metadata before vector search.
- Create a prose description for each table and embed the description, not only the raw table.
- Return the original table to the model when a description matches.
- Route conceptual questions to vector search and arithmetic questions to a calculation path.
- **Trap / anti-pattern:** Fixing flattening at one pipeline step while the next step flattens again.
- **Trap / anti-pattern:** Converting EDGAR HTML to PDF only to stay comparable with a benchmark.
- **Trap / anti-pattern:** Treating every question as nearest-neighbor search.
- **Trap / anti-pattern:** Prepending filenames helps, but it does not replace structure preservation.
- **Trap / anti-pattern:** Letting a misrouted arithmetic question fail silently with a fluent answer.
- **Ask on scoping call:** Do source documents exist in tagged HTML or XBRL form?
- **Ask on scoping call:** What share of the corpus is tagged filings versus decks, agreements, scans, and attachments?
- **Ask on scoping call:** What share of questions require calculation versus extraction?
- **Ask on scoping call:** Can the parser record period, entity, and table coordinates?
- **Ask on scoping call:** Can routing decisions be logged and audited?

## Key takeaways

- Structure loss at parsing, embedding, and retrieval compounds.

- Metadata filters are cheaper and more reliable than asking embeddings to infer period or entity.

- Search on table descriptions and reason over intact tables.

- Route math questions away from vector search and instrument the router.

## Evidence

**T3** — Named podcast guest discussing published FinanceBench results and related research.

## Source

[Shriram Shikhe](https://exa.ai/library/podcast/lh8wx2dzpns/episode/2r918gqycx6) · ex a.ai / Machine Learning Tech Brief By HackerNoon · 2026-08-23
