---
id: "dist-exa_web_w2_8003d76e4c54"
title: "Building an Internal Knowledge Agent for Engineering Teams"
author: "Pramod Dutta"
organization: "teachyou.ai"
date: "2026-06-02"
url: "https://teachyou.ai/blog/internal-knowledge-agent-engineering"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["data-quality-silos", "hallucination-reliability", "enterprise-search-permissions", "evaluation-measurement"]
software_types: ["rag-enterprise-search", "agentic-workflow"]
platforms_used: ["git", "confluence", "jira", "linear", "slack", "notion-ai", "bm25", "openai", "anthropic-claude"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "The article describes an internal knowledge agent for engineering teams. It uses retrieval-augmented generation and tool use instead of parametric memory. It covers ingestion, hybrid search, permission filtering, live tools, and evaluation."
key_takeaways: ["Retrieval quality depends more on chunking and indexing than on model choice.", "Permission filtering must happen against the requesting user after retrieval.", "Hybrid search plus re-ranking improves exact-term and semantic matches.", "Live tools extend retrieval from stored text to current operational state."]
evidence_tier: "T4"
evidence_note: "Named author on vendor academy blog; no independent validation or measured results stated."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected generic search or a generic chatbot to answer engineering questions. Both failed: keyword search matched terms not intent, and a chatbot without retrieval hallucinated plausible answers."
---

## Context

The article describes an internal knowledge agent for engineering teams. It uses retrieval-augmented generation and tool use instead of parametric memory. It covers ingestion, hybrid search, permission filtering, live tools, and evaluation.



- **Other tools mentioned:** PagerDuty, Discord

## What went wrong

- **Generic full-text search matched keywords, not intent.** — *Root cause:* Search ranked documents by terms, recency, or click history without explaining why.
- **A generic chatbot without retrieval hallucinated confidently.** — *Root cause:* The model had no access to actual runbooks and pattern-matched to typical procedures.
- **Bad chunking degraded retrieval quality.** — *Root cause:* Fixed token blocks split sections and removed context such as diagrams or option definitions.
- **Ignoring document-level permissions created a data leak risk.** — *Root cause:* A vector index without permission metadata could expose restricted documents through summarization.

## How to respond

- **Use RAG plus tool use so the agent answers from retrieved documents.** — Grounding replaced parametric memory with source documents. Trade-off: Requires ingestion, indexing, and retrieval discipline.
- **Chunk by semantic boundary, such as headings or function boundaries.** — Chunks retained section context needed to interpret answers. Trade-off: Requires source-aware splitting logic.
- **Combine dense vector search with BM25 and re-rank candidates.** — Exact terms such as error codes and ticket IDs matched better than semantic search alone. Trade-off: Adds a re-ranking step before context assembly.
- **Filter retrieved candidates against the requesting user's permission groups.** — Filtering used the actual user's groups, not only UI controls. Trade-off: Requires permission metadata at ingestion and periodic ACL reconciliation.
- **Add live tools such as get_ticket and get_service_owner.** — Live data answered current status questions that indexed snapshots could not. Trade-off: Each tool needs authorization checks and error handling.

## Measured outcomes and stack

- No quantified before/after metrics stated in the source excerpt.
- **Stack:** models=LLM | orchestration/RAG=Retrieval-augmented generation, Agentic retrieval loop, Hybrid dense vector and BM25 search, Cross-encoder re-ranking | enterprise=Git, Confluence, Slack, Jira, Linear, Notion

## Playbook steps

- Inventory knowledge sources across code, issues, docs, chat, and postmortems.
- Build ingestion connectors and normalize content into a common document format.
- Chunk by semantic boundary and keep code chunks whole per function or class.
- Index with hybrid dense and BM25 search, then re-rank before sending context to the LLM.
- Carry permission metadata through ingestion and filter by the requesting user.
- Run periodic ACL reconciliation against source systems.
- **Trap / anti-pattern:** Do not dump top-20 vector hits into the context window without re-ranking.
- **Trap / anti-pattern:** Do not bolt permission checks on only at the UI layer.
- **Trap / anti-pattern:** Do not rely only on on-write hooks for permission changes.
- **Trap / anti-pattern:** Do not let the agent answer from parametric memory without retrieval.
- **Ask on scoping call:** Which sources hold authoritative answers for each question type?
- **Ask on scoping call:** How are document permissions represented and updated in each source?
- **Ask on scoping call:** Which questions need live data instead of indexed snapshots?
- **Ask on scoping call:** What evidence should the agent cite when it answers?

## Key takeaways

- Retrieval quality depends more on chunking and indexing than on model choice.

- Permission filtering must happen against the requesting user after retrieval.

- Hybrid search plus re-ranking improves exact-term and semantic matches.

- Live tools extend retrieval from stored text to current operational state.

## Evidence

**T4** — Named author on vendor academy blog; no independent validation or measured results stated.

## Source

[Pramod Dutta](https://teachyou.ai/blog/internal-knowledge-agent-engineering) · teachyou.ai · 2026-06-02
