---
id: "jason-liu-on-rag-baselines-bm25-vs-embeddings"
title: "Jason Liu on RAG Baselines, BM25 vs Embeddings, and Shipping Imperfect AI"
author: "Jason Liu"
organization: "High Agency: The Podcast for AI Builders"
date: "2024-07-24"
url: "https://exa.ai/library/podcast/tlvlm5kvcm2/episode/fh7628hsyfl"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "data-quality-silos", "latency-cost", "hallucination-reliability", "user-adoption-change-mgmt"]
software_types: ["rag-enterprise-search", "fine-tuning-mlops", "llm-evaluation-harness"]
platforms_used: ["bm25", "openai", "openai-gpt-4", "github", "notion-ai"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "Jason Liu argues teams should start with simple baselines and measure recall before adding embeddings or agents. He reports a filename indexing fix raised recall from 0.4 to 0.9. He also reports BM25 and semantic search both reached about 95-96% recall on a synthetic Paul Graham essay test."
key_takeaways: ["Indexing bugs can outweigh model choice for RAG recall.", "BM25 can match semantic search when query phrasing matches source text.", "Start with baselines and iterate; methods are hard to predict in advance.", "AI release criteria differ from deterministic CI and need expectation management."]
evidence_tier: "T3"
evidence_note: "Named podcast guest with first-hand consulting experience; host Reza Habib."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected embeddings or agents to be the main fix. In practice, indexing errors and data gaps caused most failures, and simple BM25 often matched semantic search on self-authored text."
---

## Context

Jason Liu argues teams should start with simple baselines and measure recall before adding embeddings or agents. He reports a filename indexing fix raised recall from 0.4 to 0.9. He also reports BM25 and semantic search both reached about 95-96% recall on a synthetic Paul Graham essay test.



- **Other tools mentioned:** Instructor Library, OpenAI 3.5

## What went wrong

- **RAG recall was low at 0.4 despite model changes.** — *Root cause:* Mistake in how the file name was indexed.
- **RAG over LinkedIn bios worked for junior engineers but failed for senior people.** — *Root cause:* Senior profiles had sparse titles such as investor, CEO, and board member with no extra context.
- **Teams blocked release until 100% of tests passed, unlike regular CI.** — *Root cause:* AI systems ship at 85-90% success and need expectation setting for the remaining failures.

## How to respond

- **Fix filename indexing and re-measure recall.** — Recall rose from 0.4 to 0.9 in three experiments. Trade-off: Requires inspecting indexing code, not just model tuning.
- **Start with the easiest baseline, then test BM25 and semantic search with generated questions.** — A combination of both was almost always better, with a clear recall versus latency trade-off. Trade-off: Semantic search takes hundreds of milliseconds versus a couple of milliseconds for BM25.
- **Use human labels or pass-fail validators instead of LLM-as-judge for evaluation.** — Gives direct evidence that fine-tuning changed behavior as expected. Trade-off: Human evaluation is slower than automated judging.
- **Set user expectations with copy and modals for input space the system cannot serve well.** — Separates a 10% failure rate spread across inputs from a specific unservable segment. Trade-off: Requires product work to explain limits clearly.

## Measured outcomes and stack

- **RAG recall after filename indexing fix**: 0.4 → 0.9 *(first-hand)*
- **BM25 recall on Paul Graham essay synthetic test**: 95% *(first-hand)*
- **Semantic search recall on Paul Graham essay synthetic test**: 96% *(first-hand)*
- **Stack:** models=OpenAI 3.5 | orchestration/RAG=BM25, Semantic Search, Instructor Library for structured prompting | enterprise=n/a

## Playbook steps

- Define the user outcome before choosing AI features.
- Build the simplest baseline first and measure recall.
- Test BM25 and semantic search on generated questions from real chunks.
- Check indexing details such as file names before tuning models.
- Combine BM25 and semantic search only if recall gain justifies latency.
- Evaluate fine-tuning with human labels or pass-fail validators.
- **Trap / anti-pattern:** Treating AI as magic and under-investing in software quality.
- **Trap / anti-pattern:** Assuming embeddings are always needed when the author and asker use the same words.
- **Trap / anti-pattern:** Using a single metric number without checking which input segment fails.
- **Trap / anti-pattern:** Relying on LLM-as-judge instead of human evaluation for fine-tuning checks.
- **Ask on scoping call:** Who wrote the indexed text and who asks the questions?
- **Ask on scoping call:** What recall and latency can the product afford?
- **Ask on scoping call:** Which input segments have sparse or missing context?
- **Ask on scoping call:** How will users know when the system cannot serve a request?

## Key takeaways

- Indexing bugs can outweigh model choice for RAG recall.

- BM25 can match semantic search when query phrasing matches source text.

- Start with baselines and iterate; methods are hard to predict in advance.

- AI release criteria differ from deterministic CI and need expectation management.

## Evidence

**T3** — Named podcast guest with first-hand consulting experience; host Reza Habib.

## Source

[Jason Liu](https://exa.ai/library/podcast/tlvlm5kvcm2/episode/fh7628hsyfl) · High Agency: The Podcast for AI Builders · 2024-07-24
