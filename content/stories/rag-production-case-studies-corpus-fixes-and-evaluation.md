---
id: "rag-production-case-studies-corpus-fixes-and-evaluation"
title: "RAG Production Case Studies: Corpus Fixes and Evaluation Gaps Across Seven Deployments"
author: "Sanskriti Khandelwal"
organization: "ZanDigital"
date: "2026-10-29"
url: "https://zandigital.in/rag-production-case-studies"
source_type: "engineering-blog"
industries: ["horizontal-enterprise", "financial-services", "logistics-supply-chain"]
problem_types: ["data-quality-silos", "evaluation-measurement", "hallucination-reliability", "latency-cost", "unstructured-documents"]
software_types: ["rag-enterprise-search", "text-to-sql-analytics", "customer-support-automation", "llm-evaluation-harness"]
platforms_used: ["openai-gpt-4", "openai", "qdrant", "bm25", "slack"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "The article reviews seven named RAG deployments from LinkedIn, Uber, Grab, Morgan Stanley, DoorDash, and Pinterest. Most gains came from fixing document parsing, chunking, and metadata. Few teams reported gains from swapping the model. None of four fully read write-ups disclosed eval set size, absolute quality score, and production outcome together."
key_takeaways: ["Corpus and parsing changes moved quality more than model swaps.", "Golden sets, LLM judges, and human review appear together in mature setups.", "Quality reached 80% of basic experience in month one, then stalled.", "Guardrails and fallbacks kept systems usable in production."]
evidence_tier: "T5"
evidence_note: "Secondary synthesis of vendor and company write-ups, not independent testing."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected model choice to drive quality. In practice, parsing and corpus structure drove most measured gains. Quality also rose fast, then stalled below full experience targets."
---

## Context

The article reviews seven named RAG deployments from LinkedIn, Uber, Grab, Morgan Stanley, DoorDash, and Pinterest. Most gains came from fixing document parsing, chunking, and metadata. Few teams reported gains from swapping the model. None of four fully read write-ups disclosed eval set size, absolute quality score, and production outcome together.

- **Other tools mentioned:** Neo4j, Cypher

## What went wrong

- **Fixed-length chunking separated ticket problem descriptions from solutions.** — *Root cause:* Retrieval returned half an answer.
- **Standard PDF loaders broke Uber policy tables.** — *Root cause:* Parsing did not preserve table structure.
- **About 10% of LinkedIn model responses had malformed parameters.** — *Root cause:* Model output format errors.
- **Chain-of-thought added latency and triggered a timeout alert.** — *Root cause:* A 10ms rise per token added about 2 seconds for a 200-token step.

## How to respond

- **LinkedIn parsed tickets into structured trees and linked them into a knowledge graph.** — Retrieval returned complete problem and solution pairs. Trade-off: Indexing cost is noted as a separate question.
- **Uber built a custom Google Docs loader and converted tables to markdown.** — Acceptable answers rose and incorrect advice fell after the parsing change.
- **LinkedIn added a defensive parser for malformed parameters.** — Output format errors fell from about 10% to about 0.01%.
- **LinkedIn fell back to plain text retrieval when graph queries failed.** — The system stayed available when generated graph queries failed.

## Measured outcomes and stack

- **LinkedIn median support resolution time**: 7 hours → 5 hours *(vendor-claimed)*
- **LinkedIn MRR**: 0.522 → 0.927 *(vendor-claimed)*
- **Uber acceptable answers**: up 27% relative *(vendor-claimed)*
- **Uber incorrect advice**: down 60% relative *(vendor-claimed)*
- **LinkedIn output format errors**: about 10% → about 0.01% *(vendor-claimed)*
- **Morgan Stanley Financial Advisor team adoption**: 98% *(unverified)*
- **Stack:** models=GPT-4, OpenAI model | orchestration/RAG=knowledge graph retrieval, vector plus BM25 retrieval, pre-written SQL and Python API retrieval | enterprise=Slack, Neo4j, Qdrant

## Playbook steps

- Fix document parsing and metadata before the model.
- Build a golden set with subject experts.
- Calibrate an LLM judge against the golden set.
- Route failed answers to a human or a simpler retriever.
- Evaluate routing, retrieval, and generation separately.
- Add a defensive parser for model output format.
- **Trap / anti-pattern:** Use fixed-length chunking on tickets with separate problem and solution sections.
- **Trap / anti-pattern:** Report only relative gains without eval set size or absolute scores.
- **Trap / anti-pattern:** Swap models before fixing parsing, chunking, and metadata.
- **Trap / anti-pattern:** Assume early quality gains will continue at the same rate.
- **Ask on scoping call:** What is the eval set size and who wrote the authoritative answers?
- **Ask on scoping call:** What absolute quality score does the baseline achieve?
- **Ask on scoping call:** What production outcome will be measured, and for how long?
- **Ask on scoping call:** How will failed graph or retrieval queries fall back?

## Key takeaways

- Corpus and parsing changes moved quality more than model swaps.

- Golden sets, LLM judges, and human review appear together in mature setups.

- Quality reached 80% of basic experience in month one, then stalled.

- Guardrails and fallbacks kept systems usable in production.

## Evidence

**T5** — Secondary synthesis of vendor and company write-ups, not independent testing.

## Source

[Sanskriti Khandelwal](https://zandigital.in/rag-production-case-studies) · ZanDigital · 2026-10-29
