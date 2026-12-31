---
id: "the-silent-hallucination-loop-how-our-autonomous-data"
title: "How an ingestion pipeline poisoned its own vector store with guessed metadata"
author: "Emmanuel Akita"
organization: "The New Stack"
date: "2026-07-09"
url: "https://thenewstack.io/silent-llm-hallucination-loop/"
source_type: "postmortem"
industries: ["financial-services"]
problem_types: ["hallucination-reliability", "data-quality-silos", "unstructured-documents", "llm-as-judge-bias"]
software_types: ["rag-enterprise-search", "document-extraction-idp"]
platforms_used: ["postgres"]
engagement_phases: ["data-integration", "production-rollout", "evaluation-hardening"]
summary: "An extraction model guessed fiscal years for poorly scanned financial PDFs and a validator model approved them. The team replaced the validator with deterministic Pydantic grounding, database cross-checks and a quarantine table."
key_takeaways: ["Treat model-extracted metadata as untrusted input and check it against the source text.", "A second model reviewing the first agreed with its guesses instead of rejecting them.", "Quarantine records until they pass deterministic checks before embedding."]
evidence_tier: "T2"
evidence_note: "A first-person postmortem published by The New Stack with validator code. The fintech customer is unnamed and no post-fix error rate is given."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

The author's team delivered a retrieval system for a fintech customer. It ingested thousands of unstructured financial PDFs, extracted text chunks and metadata (document type, fiscal year, company entity and summary) with a frontier LLM, and stored embeddings in a vector database behind an internal Q&A chatbot. Dashboards stayed green with sub-100ms latency.

## What went wrong

The chatbot answered questions about 2022 performance while citing 2018 data, and attributed competitor revenue to the client's subsidiaries. Retrieval itself was working. The ingestion agent could not read a fiscal year in a poorly scanned PDF and, instead of raising an error, guessed 2024. That guess was embedded as metadata. A secondary validator agent compared the JSON with the raw text and agreed with the extractor even when no year was present. Stricter prompt instructions made the validator reject good data, and API costs rose 40% with reasoning steps included.

## How they fixed it

The team replaced the validator model with deterministic Python built on Pydantic and the existing relational database. A fiscal year had to fall within bounds and physically appear in the raw text, checked by regular expression. Company names were fuzzy matched against the client's SQL list of real entities, with a competitor flag so analysis of competitors did not flood the dead letter queue; client entities below a 95% match went to that queue. Extracted records first landed in an intermediate PostgreSQL table, and only records passing the checks were embedded.

## Key takeaways

- Treat model-extracted metadata as untrusted input and check it against the source text.
- A second model reviewing the first agreed with its guesses instead of rejecting them.
- Quarantine records until they pass deterministic checks before embedding.

## Evidence

**T2** — A first-person postmortem published by The New Stack with validator code. The fintech customer is unnamed and no post-fix error rate is given.

## Source

[Emmanuel Akita](https://thenewstack.io/silent-llm-hallucination-loop/) · The New Stack · 2026-07-09
