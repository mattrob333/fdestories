---
id: "longitudinal-aware-rag-evaluation-for-evolving-credit"
title: "Longitudinal-aware RAG evaluation for evolving credit policy documents"
author: "Kyosuke Morita, Jack Sanderson, Holly Hewitt"
organization: "Lloyds Banking Group"
date: "2026-01-01"
url: "https://doi.org/10.18653/2026.emnlp-industry.40"
source_type: "research-paper"
industries: ["financial-services"]
problem_types: ["evaluation-measurement", "unstructured-documents", "latency-cost"]
software_types: ["rag-enterprise-search", "llm-evaluation-harness"]
platforms_used: ["google-gemini", "postgres"]
engagement_phases: ["data-integration", "evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "The team deployed a RAG system for credit policy question answering in April 2026. The corpus changes several times per quarter. The team built a longitudinal evaluation framework to separate system drift from corpus drift."
key_takeaways: ["Corpus drift can look like system regression in RAG evaluation.", "Change-type stratification separates corpus drift from system drift.", "Subsection-level chunking preserves policy structure and provenance."]
evidence_tier: "T2"
evidence_note: "Named Lloyds Banking Group authors describe a production system first-hand."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected a conventional longitudinal protocol to measure system quality. The protocol instead reported a recall decline of up to 25.7 points. Paired comparisons on unchanged items showed no evidence of regression."
---

## Context

The team deployed a RAG system for credit policy question answering in April 2026. The corpus changes several times per quarter. The team built a longitudinal evaluation framework to separate system drift from corpus drift.



- **Other tools mentioned:** pgvector, Gemini embeddings 001

## What went wrong

- **Static test sets decay as the corpus is revised.** — *Root cause:* Revisions change thresholds, narrow scopes, and restructure tables.
- **Scores across corpus versions cannot separate system drift from corpus drift.** — *Root cause:* Conventional evaluation does not stratify by how gold-supporting provisions changed.

## How they fixed it

- **Built a change-type taxonomy: Stable, Evolved, Added, Removed.** — Deterministic subsection alignment made explicit which scores remain comparable across releases.
- **Built a versioned, class-stratified synthetic QA pipeline.** — The pipeline keeps the test set current at revision cadence.
- **Used a statement-level LLM judge calibrated against subject-matter experts.** — The judge evaluates compound policy answers at revision cadence.
- **Segmented documents at subsection boundaries and extracted tabular constraints as structured rows.** — Subsections are the smallest semantically self-contained unit and tables carry operative policy values.

## Measured outcomes and stack

- **Queries served in last month**: more than 600 *(first-hand)*
- **Median latency**: 17 seconds *(first-hand)*
- **Marginal cost per query**: $0.03 *(first-hand)*
- **Conventional protocol recall decline across three corpus versions**: up to 25.7 points *(first-hand)*
- **Paired comparison on answer-invariant items**: no regression evidence *(first-hand)*
- **Stack:** models=Gemini 2.5 Flash, Gemini 2.5 Pro, Gemini embeddings 001 | orchestration/RAG=Query analyser with credit policy glossary expansion, Hybrid lexical and semantic retrieval with reciprocal rank fusion, Chunk grader, Generator with cited source sections | enterprise=PostgreSQL/pgvector

## Playbook steps

- Align document subsections deterministically between corpus versions.
- Label each question Stable, Evolved, Added, or Removed by gold-supporting provision change.
- Regenerate a class-stratified synthetic QA set at each revision.
- Grade compound answers at statement level with an expert-calibrated LLM judge.
- Compare only answer-invariant items to test for system regression.
- **Trap / anti-pattern:** Do not compare raw scores across corpus versions without change-type stratification.
- **Trap / anti-pattern:** Do not use fixed token windows for policy documents with operative tables.
- **Trap / anti-pattern:** Do not allow asserted conditions without a cited source section.
- **Ask on scoping call:** How often does the policy corpus change, and what changes in each revision?
- **Ask on scoping call:** Which scores must remain comparable across releases?
- **Ask on scoping call:** Can subject-matter experts calibrate the evaluation judge?

## Key takeaways

- Corpus drift can look like system regression in RAG evaluation.

- Change-type stratification separates corpus drift from system drift.

- Subsection-level chunking preserves policy structure and provenance.

## Evidence

**T2** — Named Lloyds Banking Group authors describe a production system first-hand.

## Source

[Kyosuke Morita, Jack Sanderson, Holly Hewitt](https://doi.org/10.18653/2026.emnlp-industry.40) · Lloyds Banking Group · 2026-01-01
