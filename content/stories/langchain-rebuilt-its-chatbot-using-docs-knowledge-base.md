---
id: "langchain-rebuilt-its-chatbot-using-docs-knowledge-base"
title: "LangChain Rebuilt Its Chatbot Using Docs, Knowledge Base, and Codebase Subagents"
author: "Liam Bush"
organization: "langchain.com"
date: "2025-11-05"
url: "https://www.langchain.com/blog/rebuilding-chat-langchain"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["enterprise-search-permissions", "evaluation-measurement", "latency-cost", "production-monitoring-drift"]
software_types: ["rag-enterprise-search", "agentic-workflow", "copilot-assistant", "llm-evaluation-harness"]
platforms_used: ["langchain", "langgraph", "langsmith", "anthropic-claude", "openai", "claude-code", "google-gemini", "notion-ai"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "LangChain rebuilt chat.langchain.com after support engineers did not use the original prototype. Engineers used a manual three-step workflow: docs, knowledge base, then codebase search in Claude Code. The team automated that workflow with specialized subagents and split the public product into a fast createAgent mode and a Deep Agent mode for code questions."
key_takeaways: ["The internal workflow became the design for the public product.", "Subagents prevent context bloat by filtering results before synthesis.", "Model choice and tool-call discipline drive documentation Q&A speed."]
evidence_tier: "T4"
evidence_note: "Vendor blog by LangChain team describing its own product rebuild."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected the prototype chatbot to serve support engineers and users. Engineers instead used docs, support articles, and direct code search because docs alone did not answer production questions."
---

## Context

LangChain rebuilt chat.langchain.com after support engineers did not use the original prototype. Engineers used a manual three-step workflow: docs, knowledge base, then codebase search in Claude Code. The team automated that workflow with specialized subagents and split the public product into a fast createAgent mode and a Deep Agent mode for code questions.



- **Other tools mentioned:** Deep Agent, createAgent, Claude Haiku 4.5, GPT-4o Mini, GPT-4o-nano, Gemini Nano

## What went wrong

- **Support engineers did not actively use the original chatbot.** — *Root cause:* Docs-only answers lacked thoroughness for production issues.
- **Original public tool chunked documents, generated embeddings, and stored them in a vector database.** — *Root cause:* Docs required constant reindexing and citations and context were fragmented.
- **Simple and code-heavy questions needed different architectures.** — *Root cause:* Most questions used docs and knowledge base, while the remainder required codebase analysis.

## How to respond

- **Built an internal Deep Agent with separate docs, knowledge base, and codebase subagents feeding a main orchestrator.** — Engineers loved it and it saved hours every week on complex debugging. Trade-off: More orchestration overhead than a single agent.
- **Used createAgent as default mode for simple docs questions.** — Most documentation questions handled with 3-6 tool calls in seconds. Trade-off: No planning phase or orchestration overhead.
- **Used LangSmith traces to find unnecessary tool calls and A/B test prompts.** — Team measured improvements in speed and accuracy.
- **Added middleware for guardrails, retry, model fallback, and Anthropic caching.** — Infrastructure handled failures while the agent focused on reasoning.

## Measured outcomes and stack

- **Response time for most queries with createAgent and Haiku 4.5**: sub-15-second responses *(vendor-claimed)*
- **Tool calls for most documentation questions**: 3-6 tool calls *(vendor-claimed)*
- **Stack:** models=Claude Haiku 4.5, GPT-4o Mini, GPT-4o-nano, Gemini Nano | orchestration/RAG=LangChain createAgent, LangGraph Deep Agent with subgraphs, LangSmith tracing and evaluation | enterprise=docs.langchain.com, support.langchain.com, LangChain codebase

## Playbook steps

- Copy the manual workflow engineers already trust before building automation.
- Split docs, knowledge base, and codebase search into separate subagents.
- Return only filtered insights and citations to the main orchestrator.
- Use a fast single-agent mode for simple questions and a Deep Agent for code questions.
- Trace every conversation and A/B test prompts for speed and accuracy.
- Add guardrails, retry, fallback, and caching middleware for production.
- **Trap / anti-pattern:** Do not rely on docs alone for production debugging questions.
- **Trap / anti-pattern:** Do not send raw search results to the main agent.
- **Trap / anti-pattern:** Do not use one architecture for both simple docs questions and codebase analysis.
- **Ask on scoping call:** Which sources do engineers trust for ground truth?
- **Ask on scoping call:** What share of questions need code inspection versus docs?
- **Ask on scoping call:** What response time do documentation users require?

## Key takeaways

- The internal workflow became the design for the public product.

- Subagents prevent context bloat by filtering results before synthesis.

- Model choice and tool-call discipline drive documentation Q&A speed.

## Evidence

**T4** — Vendor blog by LangChain team describing its own product rebuild.

## Source

[Liam Bush](https://www.langchain.com/blog/rebuilding-chat-langchain) · langchain.com · 2025-11-05
