---
id: "dropbox-dash-production-ai-search-with-knowledge-graphs"
title: "Dropbox Dash: Production AI Search with Knowledge Graphs, MCP, and DSPy"
author: "Josh Clemm"
organization: "zenml.io"
date: "unknown"
url: "https://www.zenml.io/llmops-database/building-production-scale-ai-search-with-knowledge-graphs-mcp-and-dspy"
source_type: "case-study"
industries: ["horizontal-enterprise"]
problem_types: ["data-quality-silos", "enterprise-search-permissions", "evaluation-measurement", "latency-cost", "workflow-orchestration"]
software_types: ["rag-enterprise-search", "llm-evaluation-harness"]
platforms_used: ["mcp", "dspy", "jira", "bm25", "openai"]
engagement_phases: ["discovery-scoping", "data-integration", "evaluation-hardening", "production-rollout"]
summary: "Dropbox built Dash to search work content across 50+ SaaS applications. The system uses custom connectors, content enrichment, hybrid BM25 and vector retrieval, and knowledge bundles for cross-app context. Dropbox chose index-based retrieval over federated MCP retrieval for speed and company-wide access. It uses LLM-as-a-judge for relevancy evaluation and DSPy for prompt optimization."
key_takeaways: ["Index-based retrieval gave Dropbox fast, ACL-compliant, company-wide search.", "BM25 alone was very effective and served as an amazing workhorse for indexes.", "Canonical people IDs improved relevance and query understanding.", "Knowledge bundles captured graph context without a separate graph database.", "MCP scalability and token cost required pragmatic workarounds."]
evidence_tier: "T3"
evidence_note: "Named Dropbox VP of Engineering presented case in January 2026; summarized by ZenML."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected MCP to remove the need for custom APIs and enable simple agent access. In production, MCP raised scalability, token cost, and post-processing problems, so Dropbox built index-based retrieval and super tools instead."
---

## Context

Dropbox built Dash to search work content across 50+ SaaS applications. The system uses custom connectors, content enrichment, hybrid BM25 and vector retrieval, and knowledge bundles for cross-app context. Dropbox chose index-based retrieval over federated MCP retrieval for speed and company-wide access. It uses LLM-as-a-judge for relevancy evaluation and DSPy for prompt optimization.



- **Other tools mentioned:** CLIP

## What went wrong

- **Work content was fragmented across 50+ SaaS applications and browser tabs.** — *Root cause:* Proprietary LLMs could not access content inside organizational walled gardens.
- **Federated MCP retrieval was limited to individual user data and required substantial post-processing and re-ranking.** — *Root cause:* Chatbot reasoning over large retrieved sets escalated token counts.
- **Graph databases caused latency and hybrid retrieval problems.** — *Root cause:* Query patterns did not fit a traditional graph database design.
- **Each connected app defined people differently.** — *Root cause:* No canonical person ID existed across apps.

## How to respond

- **Built a context engine with custom connectors that handle each app's API quirks, rate limits, and ACL systems.** — It brought content into one accessible place with permission enforcement. Trade-off: Requires tremendous custom engineering work.
- **Chose index-based retrieval with company-wide connectors and enriched datasets.** — Query performance was very fast and offline ranking experiments improved recall. Trade-off: Freshness, storage cost, and storage architecture decisions remain complex.
- **Replaced a traditional graph database with asynchronous knowledge bundles processed through the same index pipeline.** — It avoided separate graph database operations while capturing cross-app relationships. Trade-off: Bundles are summaries or embeddings of graph structures, not traditional graphs.
- **Created a canonical people model and used people-based results in scoring.** — It improved query understanding and NDCG retrieval quality. Trade-off: Requires identity resolution across connected apps.
- **Used super tools to address MCP scalability challenges.** — It provided a pragmatic MCP compromise for production use. Trade-off: Not fully detailed in the excerpt.

## Measured outcomes and stack

- **SaaS applications covered**: 50+ *(first-hand)*
- **Prompts managed with DSPy**: 30+ *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=custom connectors, content normalization to markdown, hybrid BM25 and vector retrieval, knowledge bundles, multiple ranking passes, DSPy prompt optimization | enterprise=Jira, third-party SaaS applications

## Playbook steps

- Build custom connectors first and handle API quirks, rate limits, and ACLs per app.
- Normalize content to markdown and extract titles, metadata, links, and embeddings.
- Use hybrid BM25 and vector retrieval with multiple ranking passes.
- Create canonical person IDs before building cross-app intelligence.
- Use knowledge bundles in the index pipeline instead of a separate graph database when latency blocks hybrid retrieval.
- Evaluate relevancy with LLM-as-a-judge and compare against human evaluators.
- **Trap / anti-pattern:** Assume MCP alone removes the need for custom APIs.
- **Trap / anti-pattern:** Use federated retrieval when company-wide shared content and fast queries are required.
- **Trap / anti-pattern:** Treat each document in isolation and ignore cross-app relationships.
- **Trap / anti-pattern:** Adopt a graph database before testing latency and hybrid retrieval patterns.
- **Trap / anti-pattern:** Skip ACL enforcement in ranking and retrieval.
- **Ask on scoping call:** Which SaaS applications hold the work content users must search?
- **Ask on scoping call:** How do ACL and permission systems differ per application?
- **Ask on scoping call:** Does retrieval need company-wide shared content or only individual user data?
- **Ask on scoping call:** What freshness targets apply under source rate limits?
- **Ask on scoping call:** How will relevancy be judged against human evaluators?

## Key takeaways

- Index-based retrieval gave Dropbox fast, ACL-compliant, company-wide search.

- BM25 alone was very effective and served as an amazing workhorse for indexes.

- Canonical people IDs improved relevance and query understanding.

- Knowledge bundles captured graph context without a separate graph database.

- MCP scalability and token cost required pragmatic workarounds.

## Evidence

**T3** — Named Dropbox VP of Engineering presented case in January 2026; summarized by ZenML.

## Source

[Josh Clemm](https://www.zenml.io/llmops-database/building-production-scale-ai-search-with-knowledge-graphs-mcp-and-dspy) · zenml.io · unknown
