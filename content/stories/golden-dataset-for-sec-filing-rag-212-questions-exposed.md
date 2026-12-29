---
id: "golden-dataset-for-sec-filing-rag-212-questions-exposed"
title: "Golden Dataset for SEC Filing RAG: 212 Questions Exposed Retrieval and Generation Failures"
author: "Roland Utz"
organization: "Independent Engineering"
date: "unknown"
url: "https://www.rolandutz.com/blog/RAG-series-7"
source_type: "engineering-blog"
industries: ["financial-services"]
problem_types: ["evaluation-measurement", "data-quality-silos", "hallucination-reliability", "unstructured-documents"]
software_types: ["rag-enterprise-search", "llm-evaluation-harness"]
platforms_used: ["bm25"]
engagement_phases: ["evaluation-hardening", "prototype-poc", "data-integration"]
summary: "Roland Utz built a 212-question golden dataset for Filing Desk, a RAG system over SEC filings. The first run showed the reranker hurt numeric lookups, exact identifiers stayed weak, and amendments lost to originals. Scoring retrieval and generation separately exposed generation errors even when retrieval was correct."
key_takeaways: ["Per-category retrieval scores reveal regressions hidden by averages.", "Evidence paths handle multiple valid retrieval sets for one answer.", "Separate retrieval and generation scores prevent tuning the wrong component.", "Correct retrieval does not guarantee correct numeric generation from tables."]
evidence_tier: "T2"
evidence_note: "Named author describes first-hand side project build and evaluation results."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The author expected the hybrid retrieval pipeline with reranker to work well based on manual testing. The dataset showed five pipeline beliefs were wrong, including hidden category-level regressions."
---

## Context

Roland Utz built a 212-question golden dataset for Filing Desk, a RAG system over SEC filings. The first run showed the reranker hurt numeric lookups, exact identifiers stayed weak, and amendments lost to originals. Scoring retrieval and generation separately exposed generation errors even when retrieval was correct.

## What went wrong

- **Reranker hurt numeric lookup Recall@5 while helping overall average.** — *Root cause:* Financial tables flattened into pipe-separated rows scored low with the cross-encoder.
- **Exact identifiers had weakest Recall@5 at 0.64 versus 0.86 for narrative.** — *Root cause:* Fiscal period variants such as FY24, fiscal 2024, and 2024 map to different filings for non-calendar fiscal years.
- **Amendments and restatements lost to original filings on temporal questions.** — *Root cause:* Ranking did not know superseded versions; prior-year comparatives remained relevant but wrong.
- **Fallback routed about 19% of queries to web search.** — *Root cause:* Web results mixed news and adjusted non-GAAP figures with GAAP filing numbers.
- **About one in five numeric answers was wrong even when correct chunk was in top 5.** — *Root cause:* Generation misread tables: prior-year column, thousands as millions, segment subtotal as total.

## How they fixed it

- **Built golden dataset with evidence paths instead of flat expected chunk lists.** — Best-path scoring accepts either a single filing with both years or two filings together. Trade-off: More complex schema and scoring, but handles interchangeable evidence.
- **Scored retrieval and generation separately, per category.** — Prevented blaming retriever for generation table errors and exposed reranker regression hidden by average. Trade-off: Requires reference answers and evidence labels for each entry.
- **Used as_of date so retriever only sees filings accepted on or before that date.** — Makes most recent quarter mean what it meant on that date. Trade-off: Evaluation must store as_of per entry.

## Measured outcomes and stack

- **Golden dataset size**: 212 questions *(first-hand)*
- **Numeric lookup Recall@5 with reranker**: 0.79 → 0.71 *(first-hand)*
- **Exact identifier Recall@5**: 0.64 *(first-hand)*
- **Temporal questions with wrong-version top chunk**: 11 of 23 *(first-hand)*
- **Queries routed to web search fallback**: about 19% *(first-hand)*
- **Wrong numeric answers despite correct chunk in top 5**: roughly one in five *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=Hybrid retrieval with BM25 and embeddings, Cross-encoder reranker, Retrieval grader with fallback path | enterprise=SEC EDGAR filings

## Playbook steps

- Write 20 must-answer questions with source document before building evaluation.
- Build dataset from real query logs, hand-written gap coverage, and filtered synthetic questions.
- Define evidence paths with interchangeable chunks per piece.
- Score Recall@k and MRR per category, not only overall average.
- Score generation separately against reference answer and given context.
- Apply as_of cutoff so retrieval matches knowledge available on entry date.
- **Trap / anti-pattern:** Relying on vibes testing or chat-window poking instead of measured evaluation.
- **Trap / anti-pattern:** Reporting only overall average, which hid reranker harm to numeric lookups.
- **Trap / anti-pattern:** Using flat expected chunk lists for multi-hop comparison questions.
- **Trap / anti-pattern:** Routing SEC filing queries to web fallback that mixes non-GAAP and GAAP figures.
- **Trap / anti-pattern:** Using LLM-generated questions that share vocabulary with chunks and inflate scores.
- **Ask on scoping call:** Can you write 20 must-answer questions with the document each answer lives in?
- **Ask on scoping call:** What sectors and filing shapes must the corpus handle?
- **Ask on scoping call:** How should fiscal period variants map to filings for non-calendar years?
- **Ask on scoping call:** How should superseded, amended, and restated filings be ranked?

## Key takeaways

- Per-category retrieval scores reveal regressions hidden by averages.

- Evidence paths handle multiple valid retrieval sets for one answer.

- Separate retrieval and generation scores prevent tuning the wrong component.

- Correct retrieval does not guarantee correct numeric generation from tables.

## Evidence

**T2** — Named author describes first-hand side project build and evaluation results.

## Source

[Roland Utz](https://www.rolandutz.com/blog/RAG-series-7) · Independent Engineering · unknown
