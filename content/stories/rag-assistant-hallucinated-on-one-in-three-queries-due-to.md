---
id: "rag-assistant-hallucinated-on-one-in-three-queries-due-to"
title: "RAG Assistant Hallucinated on One in Three Queries Due to Eval Distribution Gap"
author: "Mohak Deep Singh"
organization: "Independent Engineering"
date: "2026-06-09"
url: "https://mohakdeepsingh.dev/blog/how-a-rag-system-i-built-was-hallucinating-every-third-query"
source_type: "postmortem"
industries: ["horizontal-enterprise"]
problem_types: ["hallucination-reliability", "evaluation-measurement"]
software_types: ["rag-enterprise-search"]
platforms_used: ["azure-openai", "qdrant", "slack", "openai", "azure", "langgraph", "llamaindex", "github", "kubernetes"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "A RAG knowledge assistant indexed about 2,800 internal documents for pre-sales and support staff. It used top-5 cosine similarity retrieval with no reranker or score threshold. In production, about one in three queries returned plausible answers with wrong or invented citations."
key_takeaways: ["Eval distribution must match user distribution, not corpus distribution.", "A threshold and reranker prevent marginal chunks from causing hallucination.", "Treat the eval set as a maintained artifact, not a one-time test."]
evidence_tier: "T2"
evidence_note: "Named author describes first-hand build, deployment, and debugging."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The author expected an offline precision@5 of 0.81 to prove production readiness. Real users phrased queries in customer language, not internal document language, and the pre-fix system scored 0.53 on a realistic eval set."
---

## Context

A RAG knowledge assistant indexed about 2,800 internal documents for pre-sales and support staff. It used top-5 cosine similarity retrieval with no reranker or score threshold. In production, about one in three queries returned plausible answers with wrong or invented citations.

- **Other tools mentioned:** text-embedding-3-large, GPT-4o

## What went wrong

- **About one in three queries returned answers with wrong or invented citations.** — *Root cause:* Marginally relevant chunks passed with no score threshold, and the generator synthesized answers instead of abstaining.
- **Offline eval overestimated retrieval quality.** — *Root cause:* The 47-question eval set used internal document vocabulary, unlike real customer-facing queries.
- **Query-document vocabulary gap reduced retrieval relevance.** — *Root cause:* Users asked in customer language while documents used product and engineering terms.

## How they fixed it

- **Added a cosine similarity threshold of 0.70 for this corpus.** — Blocked marginal retrievals from reaching the generator. Trade-off: Threshold is corpus-specific and must be calibrated per deployment.
- **Added a cross-encoder reranker as a second retrieval stage.** — Sorted candidates by a more accurate relevance judgment than bi-encoder scores. Trade-off: Added roughly 180ms latency per query.
- **Rebuilt the eval set to 137 questions using customer-facing language and ambiguous queries.** — Exposed the distribution gap missed by the original 47-question set. Trade-off: Required support reps to author realistic queries.

## Measured outcomes and stack

- **Retrieval precision@5, original eval set**: 0.81 *(first-hand)*
- **Retrieval precision@5, pre-fix system on new eval set**: 0.81 on old eval set → 0.53 *(first-hand)*
- **Reranker latency added**: roughly 180ms *(first-hand)*
- **Production query volume**: 200-400 queries per day *(first-hand)*
- **Stack:** models=GPT-4o via Azure OpenAI, text-embedding-3-large | orchestration/RAG=Top-5 cosine similarity retrieval, no reranker initially, Two-stage retrieval after fix: top-15 retrieval, cross-encoder rerank, top-4 to generator | enterprise=Slack

## Playbook steps

- Build the eval set from actual user language before deployment.
- Include ambiguous queries where the correct answer is abstention.
- Add a corpus-calibrated similarity threshold before generation.
- Retrieve top-15, rerank with a cross-encoder, and pass top-4 to the generator.
- Extend the eval set every two weeks with sampled production queries.
- **Trap / anti-pattern:** Building eval queries in the same vocabulary as the corpus.
- **Trap / anti-pattern:** Shipping top-k retrieval with no score threshold or reranker.
- **Trap / anti-pattern:** Treating a passing offline eval as proof of production readiness.
- **Trap / anti-pattern:** Copying a similarity threshold from another deployment.
- **Ask on scoping call:** What language do real users use, compared with document language?
- **Ask on scoping call:** What similarity threshold fits this specific corpus?
- **Ask on scoping call:** How many production queries should be sampled into the eval set each cycle?

## Key takeaways

- Eval distribution must match user distribution, not corpus distribution.

- A threshold and reranker prevent marginal chunks from causing hallucination.

- Treat the eval set as a maintained artifact, not a one-time test.

## Evidence

**T2** — Named author describes first-hand build, deployment, and debugging.

## Source

[Mohak Deep Singh](https://mohakdeepsingh.dev/blog/how-a-rag-system-i-built-was-hallucinating-every-third-query) · Independent Engineering · 2026-06-09
