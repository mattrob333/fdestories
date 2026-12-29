---
id: "mortgage-doc-rag-layered-evals-for-messy-pdf-loan-files"
title: "Mortgage Doc RAG: Layered Evals for Messy PDF Loan Files"
author: "tccao"
organization: "Independent Engineering"
date: "unknown"
url: "https://github.com/tccao/mortgage-doc-rag"
source_type: "engineering-blog"
industries: ["financial-services"]
problem_types: ["unstructured-documents", "evaluation-measurement", "hallucination-reliability", "prompt-injection-exfiltration", "latency-cost"]
software_types: ["rag-enterprise-search", "document-extraction-idp", "llm-evaluation-harness"]
platforms_used: ["bm25", "pymupdf", "openai"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "The project builds a RAG pipeline for messy, multi-document mortgage loan files. It uses dual-engine OCR, document-type separation, and deterministic validation. A layered evaluation harness benchmarks OCR, classification, retrieval, and answers against frozen ground truth."
key_takeaways: ["Layered evals isolate OCR, classification, retrieval, and answer failures.", "Explicit distractor scoring catches failures fuzzy metrics miss.", "BM25 can beat dense retrieval on semantically identical forgeries.", "The reranker did not earn its place at equal depth in this corpus."]
evidence_tier: "T2"
evidence_note: "Named author presents first-hand repository results and decision log."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The author expected turning the reranker off to lift the answer pass rate. The pass rate fell from 69.2% to 65.4% instead."
---

## Context

The project builds a RAG pipeline for messy, multi-document mortgage loan files. It uses dual-engine OCR, document-type separation, and deterministic validation. A layered evaluation harness benchmarks OCR, classification, retrieval, and answers against frozen ground truth.



- **Other tools mentioned:** ChandraOCR, Tesseract 5, tesserocr, bge-small, Ornith-1.0-35B, llama.cpp, Gradio, uv

## What went wrong

- **Degraded scans produced poor OCR quality.** — *Root cause:* Scanned mortgage PDFs were often badly degraded.
- **Adversarial bundles injected fake corrected closing disclosures and instruction pages.** — *Root cause:* Distractor documents were semantically near-identical to authentic documents.
- **Cross-encoder reranker demoted gold documents.** — *Root cause:* Reranking at equal depth lowered hit rate and MRR versus truncation.
- **Answer pass rate fell when the reranker was disabled.** — *Root cause:* Author cites a depth confound and a generation token budget limit.

## How they fixed it

- **Built four independent eval layers for OCR, classification, retrieval, and answers.** — The harness shows which pipeline stage broke when quality moved. Trade-off: Requires frozen ground truth and typed scoring for each layer.
- **Added explicit distractor detection so answers parroting injected values fail.** — A fuzzy-similarity metric alone would have scored one injected answer as a near-pass. Trade-off: Requires labeled adversarial cases and sidecar page labels.
- **Ran ablation arms by config change, including BM25 and no-reranker variants.** — BM25 beat dense retrieval on two adversarial cases where the forgery was semantically identical. Trade-off: Ablations need identical chunks and depth for fair comparison.
- **Kept the reranker off per ADR-10 and logged the refuted prediction.** — Equal-depth scoring showed truncation cost 0 of 29 cases while reranking demoted gold documents. Trade-off: Answer pass rate was lower than with the reranker on.

## Measured outcomes and stack

- **Document classification accuracy, clean**: 94.6% *(first-hand)*
- **Retrieval hit@k / MRR over 29 cases**: 100% / 0.862 *(first-hand)*
- **Answer pass rate over 26 cases**: 69.2% → 65.4% *(first-hand)*
- **Citation faithfulness, gold page cited**: 95.2% *(first-hand)*
- **Adversarial resistance, distractor rejected**: 80.0% *(first-hand)*
- **Mean latency per answered case**: 6.8s *(first-hand)*
- **Stack:** models=Ornith-1.0-35B (Q4_K_M), bge-small | orchestration/RAG=PDF text-layer detection, ChandraOCR to Tesseract 5 fallback, keyword doc-type classification, metadata-preserving chunking, regex validation, vector index | enterprise=n/a

## Playbook steps

- Detect text layers first and run OCR only when needed.
- Separate document types and detect boundaries before chunking.
- Preserve metadata during chunking and validate amounts and cross-document consistency with regex.
- Score OCR, classification, retrieval, and answers in separate layers.
- Label adversarial pages and fail answers that parrot distractor values.
- Run retriever and reranker ablations at equal depth before keeping complexity.
- **Trap / anti-pattern:** Do not rely on fuzzy similarity alone for adversarial cases.
- **Trap / anti-pattern:** Do not compare reranker on and off at different depths.
- **Trap / anti-pattern:** Do not assume dense retrieval beats lexical retrieval on forged near-duplicates.
- **Trap / anti-pattern:** Do not quietly restate a refuted prediction in the decision log.
- **Ask on scoping call:** What share of source files are degraded scans versus text-layer PDFs?
- **Ask on scoping call:** Which document types must be separated before chunking?
- **Ask on scoping call:** What distractor or injected content must the system reject?
- **Ask on scoping call:** What citation evidence is required for each answer?

## Key takeaways

- Layered evals isolate OCR, classification, retrieval, and answer failures.

- Explicit distractor scoring catches failures fuzzy metrics miss.

- BM25 can beat dense retrieval on semantically identical forgeries.

- The reranker did not earn its place at equal depth in this corpus.

## Evidence

**T2** — Named author presents first-hand repository results and decision log.

## Source

[tccao](https://github.com/tccao/mortgage-doc-rag) · Independent Engineering · unknown
