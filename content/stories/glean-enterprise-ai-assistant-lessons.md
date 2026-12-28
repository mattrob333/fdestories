---
id: "glean-enterprise-ai-assistant-lessons"
title: "How Glean keeps search results within a user’s permissions"
author: "Chau Tran, Mrinal Mohit, and Arvind Jain"
organization: "Glean"
date: "2023-07-09"
url: "https://www.glean.com/blog/lessons-and-learnings-from-building-an-enterprise-ready-ai-assistant"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["security-compliance-rbac", "data-quality-silos", "hallucination-reliability", "legacy-integration", "evaluation-measurement"]
software_types: ["rag-enterprise-search", "copilot-assistant"]
platforms_used: ["glean", "salesforce", "slack", "aws-bedrock"]
engagement_phases: ["data-integration", "evaluation-hardening", "security-governance", "production-rollout"]
summary: "Glean describes building an assistant over multiple enterprise data sources. Search can expose restricted material through snippets and citations as well as direct answers."
key_takeaways: ["Index access rules with the documents and enforce them at query time.", "Revoke a group membership and repeat a previously successful search."]
evidence_tier: "T4"
evidence_note: "Glean’s founding team explains its design. A permissions test still needs the customer’s actual sharing rules."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Glean's engineering and CEO team lays out why applying ChatGPT-style LLMs to proprietary enterprise data is hard — security permissions, scaling infrastructure, and a high-quality knowledge graph — and why their answer is a retrieval-first architecture. The post contrasts fine-tuning/training on enterprise data with retrieval-augmented generation (RAG) and details what a scalable, permission-aware indexing and ranking system requires.

## What went wrong

- **Fine-tuning on proprietary knowledge backfires.** Fine-tuning is meant to improve task-specific performance, not teach new knowledge; fine-tuning an LLM on unfamiliar knowledge increases hallucinations. It also breaks freshness (data changes hourly), permissions (sensitive conversations, performance reviews, Salesforce access), explainability (users must verify the source document exists and is current), and risks catastrophic forgetting because proprietary data is orders of magnitude smaller than pretraining data.
- **Federated search does not scale.** Querying each app's search API federatively means per-app nuances, requirements, and rate limiting; ranking is suboptimal because each app's search is underinvested and sees only its own data.
- **Vector search alone is not enough.** Embedding quality is usually a bigger bottleneck than the vector database; traditional keyword methods are far from obviated; and textually relevant documents may not answer the user (e.g., hundreds of PRs/messages about a topic, none giving the latest design-spec location).
- **Permission staleness.** Permissions can change at any time, so the system must handle revocation and identity changes, not just initial access.

## How to respond

- **Centralized, permission-aware index over federated search.** Glean crawls and indexes all sources (100+ pre-built connectors: Google Drive, Slack, Jira, Salesforce, and more) into a single platform, building a cross-app knowledge graph of contents, people, and activity with document-linkage and user-interaction edges. The architecture is described as years of work at scale: billions of documents, hundreds of terabytes, a unified document model for varied sources.
- **Hybrid retrieval with reranking.** Combine classical information retrieval with neural semantic embedders, tuned across dozens of ranking signals (semantic similarity, keyword match, freshness, personalization), plus fine-tuned embedding encoders on company-specific data.
- **Query-time RAG for freshness, permissions, and verifiability.** The regularly updated search index is inserted into the LLM at query time, so knowledge is as recent as possible, the LLM never accesses data the user cannot, and users can inspect the subset of documents fed in and verify grounding. No catastrophic forgetting, because knowledge is retrieved rather than retained in model weights.
- **LLMs enhancing search itself.** LLMs do query planning (translating a natural-language command into multiple search queries, e.g., GitHub PRs plus a Slack channel) and bootstrap domain-specific encoders by augmenting sparse real-world data with machine-generated examples (Promptagator/InPars patterns), with each customer's data used exclusively to train its own encoders.

## Playbook steps

1. Do not fine-tune a foundation model to memorize company knowledge; use RAG with a maintained index.
2. Build (or buy) a centralized, permission-aware index with connectors; avoid federated search APIs for the primary path.
3. Treat retrieval as a search problem: hybrid retrieval + reranking + domain-tuned embeddings, not vector search alone.
4. Model the knowledge graph (contents, people, activity) so results are personalized by team, authorship, and interaction history.
5. Surface citations/source documents so users can verify grounding; freshness and permission checks are part of the product, not compliance extras.

## Key takeaways

- Fine-tuning is better suited to teaching specialized tasks or styles, and less reliable for factual recall (citing OpenAI's cookbook).
- A larger context window does not eliminate the need for search relevance: wrong and outdated documents in context produce wrong answers.
- Building an in-house permission-aware indexing platform at enterprise scale is a multi-year investment; most companies should buy that layer and focus on higher-level workflows.

## Evidence

**T4** — Glean’s founding team explains its design. A permissions test still needs the customer’s actual sharing rules.

## Source

[Chau Tran, Mrinal Mohit, and Arvind Jain](https://www.glean.com/blog/lessons-and-learnings-from-building-an-enterprise-ready-ai-assistant) · Glean · 2023-07-09
