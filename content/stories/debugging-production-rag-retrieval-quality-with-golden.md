---
id: "debugging-production-rag-retrieval-quality-with-golden"
title: "Debugging Production RAG Retrieval Quality With Golden Sets and Reranking Tests"
author: "Rashev and Dylan"
organization: "Future AGI and Qdrant Vector Search"
date: "unknown"
url: "https://www.youtube.com/watch?v=o73V446Po_o"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "data-quality-silos", "latency-cost", "hallucination-reliability"]
software_types: ["rag-enterprise-search", "llm-evaluation-harness"]
platforms_used: ["qdrant"]
engagement_phases: ["data-integration", "evaluation-hardening", "production-rollout"]
summary: "The team ran a live autopsy of a Pokemon RAG demo that returned duplicate chunks and ranked the correct result seventh. They built a golden set of questions with expected answers and ran evaluations before and after each fix. Hybrid search and reranking improved some cases but worsened others, so they tested changes against the golden set instead of assuming one method fits all."
key_takeaways: ["Production RAG can degrade with no error or bad deploy.", "A golden set is required to prove a retrieval fix works.", "Reranking can improve some cases and worsen others.", "Duplicate and unclean data can dominate top results."]
evidence_tier: "T4"
evidence_note: "Vendor-hosted live demo by named vendor speakers, not independent testing."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected hybrid search and reranking to improve retrieval quality. In the demo, some evaluation metrics went down after those changes."
---

## Context

The team ran a live autopsy of a Pokemon RAG demo that returned duplicate chunks and ranked the correct result seventh. They built a golden set of questions with expected answers and ran evaluations before and after each fix. Hybrid search and reranking improved some cases but worsened others, so they tested changes against the golden set instead of assuming one method fits all.



- **Other tools mentioned:** Future AGI

## What went wrong

- **Retrieval returned duplicate chunks and ranked the correct chunk seventh.** — *Root cause:* Duplicate ingestion and unclean data reduced retrieval quality.
- **Agent needed multiple searches per question, increasing latency.** — *Root cause:* Degraded retrieval forced the agent to search repeatedly.
- **Relevant chunks were retrieved but the final answer confused similar entities, such as Pichu and Pikachu.** — *Root cause:* Chunks lacked enough distinguishing information for the model to differentiate entities.
- **Hybrid search and reranking worsened some evaluations.** — *Root cause:* The technique that helped one case hurt others on this dataset.

## How to respond

- **Built a golden set of specific questions with expected answers and ran it before and after each fix.** — It showed how much each change moved the needle. Trade-off: Requires manual creation of questions and expected answers.
- **Set up tracing and answer-correctness evaluations on historical and new incoming traces.** — It made retrieval and answer quality measurable in production. Trade-off: Evaluation cost can grow, so sampling rate may be needed.
- **Tested hybrid search and reranking against the golden set and compared metrics.** — It prevented adopting a change that helped some cases but hurt others. Trade-off: Reranking can add latency and cost.

## Measured outcomes and stack

- **Searches per question**: maybe three searches for one question → one search per question *(vendor-claimed)*
- **Stack:** models=n/a | orchestration/RAG=Qdrant vector search, Hybrid search, Reranking | enterprise=n/a

## Playbook steps

- Trace production RAG runs and set up answer-correctness evaluations.
- Create a golden set of questions with expected answers.
- Run the golden set before and after each retrieval change.
- Test hybrid search and reranking separately and compare all metrics.
- Check for duplicate ingestion and unclean chunks before tuning search.
- Accept a change only if the golden set shows net improvement.
- **Trap / anti-pattern:** Assume hybrid search or reranking always improves retrieval.
- **Trap / anti-pattern:** Ship retrieval changes without a golden set to measure impact.
- **Trap / anti-pattern:** Ignore duplicate chunks from repeated ingestion.
- **Trap / anti-pattern:** Judge a fix by one question when other metrics may go down.
- **Ask on scoping call:** What golden questions and expected answers define correct retrieval?
- **Ask on scoping call:** How often is the knowledge base re-ingested, and are duplicates detected?
- **Ask on scoping call:** What latency and cost budget allows reranking?
- **Ask on scoping call:** Which metrics must not regress when retrieval changes?

## Key takeaways

- Production RAG can degrade with no error or bad deploy.

- A golden set is required to prove a retrieval fix works.

- Reranking can improve some cases and worsen others.

- Duplicate and unclean data can dominate top results.

## Evidence

**T4** — Vendor-hosted live demo by named vendor speakers, not independent testing.

## Source

[Rashev and Dylan](https://www.youtube.com/watch?v=o73V446Po_o) · Future AGI and Qdrant Vector Search · unknown
