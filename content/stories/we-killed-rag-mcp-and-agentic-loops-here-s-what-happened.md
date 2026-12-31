---
id: "we-killed-rag-mcp-and-agentic-loops-here-s-what-happened"
title: "ZTRON cut back agentic retrieval after its financial advisor agent became slow"
author: "Paul Iusztin"
organization: "ZTRON"
date: "2025-12-23"
url: "https://www.decodingai.com/p/building-vertical-ai-agents-case-study-1"
source_type: "case-study"
industries: ["financial-services"]
problem_types: ["latency-cost", "workflow-orchestration", "scope-creep", "handoff-maintainability"]
software_types: ["agentic-workflow", "rag-enterprise-search"]
platforms_used: ["postgres", "mcp"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "ZTRON built a financial advisor agent with multi-index RAG, agentic retrieval and an MCP tool registry. Overuse of agentic retrieval made the app slow and unstable. The team reduced that complexity and reached a production pilot with about 100 users."
key_takeaways: ["Reserve agentic retrieval loops for queries that need several steps.", "Add a protocol layer only when it removes work compared with calling the API directly.", "Start from the user problem before choosing retrieval architecture."]
evidence_tier: "T2"
evidence_note: "First-hand account from a founding AI engineer at the company, published with a sponsor segment. The available text ends before the details of the simplified design."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

ZTRON is a startup building a vertical AI agent for financial advisors. Its early design ingested text, PDFs and images through OCR, chunking, summaries and page rendering, then embedded and indexed them in Postgres with the pgvector and pgsearch extensions. A hybrid retrieval system queried and ranked all the indices. The author, a founding AI engineer, describes work that began in early 2025 and went through several pivots.

## What went wrong

To answer compound questions, the team wrote a ReAct agent that searched, reflected and searched again. In practice this produced a zigzag search pattern with repeated round trips to the model and the vector database. A simple query that should take 2 seconds took 10 or 15 seconds, and cost rose. The app was slow and unstable, and the heavy ingestion pipeline made the server hard to scale. MCP added another layer. Most required services had no suitable MCP server, so the team wrote its own around the Gmail and Calendar APIs, wrapping standard APIs in extra abstraction.

## How they fixed it

The team stripped away unnecessary complexity and severely limited its use of RAG, concluding that one-shot LLM calls are often better than agentic loops. It did not remove agentic retrieval entirely. The author says it is still used in production, and that the hard part is deciding when to use it. The post reports that these changes stabilized the product, which was then running in production as a pilot with about 100 users. The author also says the team regrets starting to use MCP.

## Key takeaways

- Reserve agentic retrieval loops for queries that need several steps.
- Add a protocol layer only when it removes work compared with calling the API directly.
- Start from the user problem before choosing retrieval architecture.

## Evidence

**T2** — First-hand account from a founding AI engineer at the company, published with a sponsor segment. The available text ends before the details of the simplified design.

## Source

[Paul Iusztin](https://www.decodingai.com/p/building-vertical-ai-agents-case-study-1) · ZTRON · 2025-12-23
