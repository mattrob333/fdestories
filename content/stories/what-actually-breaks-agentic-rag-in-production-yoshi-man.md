---
id: "what-actually-breaks-agentic-rag-in-production-yoshi-man"
title: "What broke in an agentic RAG system for cleaning-robot field technicians"
author: "Yoshi Man"
organization: "Yoshi Man"
date: "2026-02-18"
url: "https://yoshi-m.com/writing/what-breaks-agentic-rag-in-production"
source_type: "war-story"
industries: ["manufacturing"]
problem_types: ["hallucination-reliability", "evaluation-measurement", "unstructured-documents", "latency-cost"]
software_types: ["rag-enterprise-search", "agentic-workflow"]
platforms_used: []
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "A RAG agent for cleaning-robot technicians could answer from the wrong model's documentation and miss error codes. Source-specific retrieval, hybrid exact matching, a small golden set and operational logging addressed the failures."
key_takeaways: ["Split sources into separate retrieval tools with metadata filters before similarity search.", "Handle error codes and part numbers with exact matching, since embeddings miss them.", "A golden set of thirty technician questions was enough to classify failures as retrieval, chunking or synthesis."]
evidence_tier: "T2"
evidence_note: "A first-hand builder account with concrete failure examples and fixes. It reports no production accuracy or usage measurements."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

The author built an agentic RAG system for a cleaning-robot company so field technicians could troubleshoot faster. Repair knowledge was spread across past maintenance tickets, manuals and troubleshooting PDFs, product and spec documents, and the memory of one senior technician. The aim was repair search that technicians would trust enough to use instead of guessing.

## What went wrong

The first version put tickets, manuals and product documents into a single index. A question about model K2 could retrieve a charging section for K1, and the model would write a plausible checklist for the wrong robot. Error codes such as E42 are not semantic, so embedding search returned general charging or error sections without the chunk that mentions the code. Adding more agent steps increased latency and new failure points such as timeouts and rate limits. Testing relied for too long on a few questions already known to work.

## How they fixed it

The author replaced the single retriever with source-specific retrieval tools that pre-filter, leaving the agent mainly to route. Retrieval became hybrid with exact matching for codes and part numbers, chunking kept procedures intact, and metadata filtering ran before similarity. Tool calls were capped, with timeouts, retries, parallel independent retrieval and smaller context windows. A golden set of thirty questions ran as a regression check after retrieval changes. The shipped system also had explicit job statuses, a cancel button, structured logs keyed by conversation and message ID, dashboards and runbooks.

## Key takeaways

- Split sources into separate retrieval tools with metadata filters before similarity search.
- Handle error codes and part numbers with exact matching, since embeddings miss them.
- A golden set of thirty technician questions was enough to classify failures as retrieval, chunking or synthesis.

## Evidence

**T2** — A first-hand builder account with concrete failure examples and fixes. It reports no production accuracy or usage measurements.

## Source

[Yoshi Man](https://yoshi-m.com/writing/what-breaks-agentic-rag-in-production) · Yoshi Man · 2026-02-18
