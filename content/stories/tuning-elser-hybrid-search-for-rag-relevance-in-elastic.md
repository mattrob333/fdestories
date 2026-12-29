---
id: "tuning-elser-hybrid-search-for-rag-relevance-in-elastic"
title: "Tuning ELSER Hybrid Search for RAG Relevance in Elastic Support Assistant"
author: "Antonio Schönmann"
organization: "elastic.co"
date: "2024-08-22"
url: "https://www.elastic.co/search-labs/blog/elser-rag-search-for-relevance"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["hallucination-reliability", "evaluation-measurement", "data-quality-silos"]
software_types: ["rag-enterprise-search", "customer-support-automation"]
platforms_used: ["elasticsearch", "bm25", "openai", "github", "azure", "azure-openai"]
engagement_phases: ["prototype-poc", "data-integration", "evaluation-hardening", "production-rollout"]
summary: "Elastic tuned hybrid search for its customer support RAG assistant. The team combined BM25 keyword search with ELSER semantic search. Tuning improved top-3 relevance and reduced uninformed LLM answers."
key_takeaways: ["Hybrid search needs query-specific tuning, not default settings.", "Phrase boosts help exact-term queries.", "Retrieval quality controls LLM trust and hallucination risk."]
evidence_tier: "T2"
evidence_note: "Named Elastic Field Engineering author describes first-hand tuning work."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected semantic search alone to retrieve relevant results. Version-specific and CVE queries returned irrelevant documents and caused misleading answers."
---

## Context

Elastic tuned hybrid search for its customer support RAG assistant. The team combined BM25 keyword search with ELSER semantic search. Tuning improved top-3 relevance and reduced uninformed LLM answers.



- **Other tools mentioned:** ELSER, Elastic Rerank, Elastic Stack 8.11

## What went wrong

- **CVE queries returned unrelated CVE documents.** — *Root cause:* Initial hybrid search did not weight exact identifiers and phrase matches enough.
- **Version comparison queries returned wrong product pages.** — *Root cause:* Search did not prioritize exact version numbers and relevant release documents.
- **Irrelevant retrieval caused uninformed LLM answers.** — *Root cause:* LLM generated answers from poor top-3 results.

## How to respond

- **Used cross_fields multi_match with minimum_should_match tuned for longer queries.** — Improved broad keyword relevance across title, summary, body, and id fields.
- **Boosted phrase matches on stemmed title, summary, and body fields.** — Phrase matches signaled greater relevance for exact terms.
- **Applied text_expansion semantic search on title and summary embeddings.** — Added semantic matching alongside keyword search.

## Measured outcomes and stack

- **Top-3 results relevance increase**: ~75% *(first-hand)*
- **AI-generated summaries available**: over 300,000 *(first-hand)*
- **Source documents indexed**: over 300,000 *(first-hand)*
- **Stack:** models=ELSER .elser_model_2, Elastic Rerank | orchestration/RAG=Hybrid search with text_expansion, RAG | enterprise=Elasticsearch knowledge-search index

## Playbook steps

- Index support knowledge articles and product documentation in Elasticsearch.
- Combine BM25 cross_fields search with ELSER text_expansion search.
- Tune minimum_should_match for queries with three or more words.
- Boost phrase matches on stemmed fields.
- Inspect top-3 results for CVE and version queries before generation.
- Fix retrieval before changing the LLM prompt.
- **Trap / anti-pattern:** Do not rely on semantic search alone for exact identifiers and version numbers.
- **Trap / anti-pattern:** Do not generate answers when top-3 retrieval is irrelevant.
- **Trap / anti-pattern:** Do not assume high-quality data alone fixes poor query tuning.
- **Ask on scoping call:** Which exact identifiers must match, such as CVEs and version numbers?
- **Ask on scoping call:** What top-k result set will the LLM receive?
- **Ask on scoping call:** How will the team measure top-3 relevance?

## Key takeaways

- Hybrid search needs query-specific tuning, not default settings.

- Phrase boosts help exact-term queries.

- Retrieval quality controls LLM trust and hallucination risk.

## Evidence

**T2** — Named Elastic Field Engineering author describes first-hand tuning work.

## Source

[Antonio Schönmann](https://www.elastic.co/search-labs/blog/elser-rag-search-for-relevance) · elastic.co · 2024-08-22
