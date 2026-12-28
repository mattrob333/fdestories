---
id: "langchain-open-deep-research-context-engineering-at-scale"
title: "LangChain Open Deep Research: Context Engineering at Scale"
author: "Lance Martin"
organization: "ZenML"
date: "unknown"
url: "https://www.zenml.io/llmops-database/context-engineering-and-agent-development-at-scale-building-open-deep-research"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["latency-cost", "evaluation-measurement", "workflow-orchestration", "hallucination-reliability", "production-monitoring-drift"]
software_types: ["agentic-workflow", "rag-enterprise-search", "llm-caching"]
platforms_used: ["langchain", "mcp", "openai", "anthropic-claude", "google-gemini", "huggingface", "claude-code", "langgraph", "shopify"]
engagement_phases: ["prototype-poc", "data-integration", "evaluation-hardening", "production-rollout"]
summary: "Lance Martin built Open Deep Research over a year at LangChain. The agent runs dozens to hundreds of tool calls and must manage large flowing context. Early naive history accumulation caused high token use and cost. Martin used offloading, summarization, pruning, and multi-agent isolation to control context."
key_takeaways: ["Context engineering manages flowing tool results, not just the initial prompt.", "Offloading preserves raw data better than irreversible pruning.", "Structure helps early, then blocks model improvements.", "Caching cuts cost and latency but does not fix context rot."]
evidence_tier: "T3"
evidence_note: "Named LangChain practitioner discussed on Latent Space podcast via ZenML summary."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Martin expected a structured, predefined workflow would stay reliable. Improved models made that structure a bottleneck and blocked use of better tool calling and MCP."
---

## Context

Lance Martin built Open Deep Research over a year at LangChain. The agent runs dozens to hundreds of tool calls and must manage large flowing context. Early naive history accumulation caused high token use and cost. Martin used offloading, summarization, pruning, and multi-agent isolation to control context.

- **Other tools mentioned:** Windsurf, Deep Research Bench

## What went wrong

- **Naive accumulation of all tool call feedback in message history caused explosive context growth.** — *Root cause:* Every tool result stayed in agent history across hundreds of interactions.
- **Structured predefined research workflow became a bottleneck as models improved.** — *Root cause:* Hand-coded section decomposition blocked improved tool calling and MCP adoption.
- **Aggressive summarization and pruning risk irreversible information loss.** — *Root cause:* Summaries discard raw tool results needed for recovery.
- **Hallucinations stuck in context can steer agents off track.** — *Root cause:* Failed or mistaken paths remain in context and poison later reasoning.

## How to respond

- **Offload raw tool results outside agent context and preserve them for recovery.** — Raw content stays recoverable without re-running expensive operations. Trade-off: Adds storage and retrieval logic outside the main loop.
- **Summarize at tool call boundaries instead of keeping full history.** — Reduces token load while keeping the trajectory usable. Trade-off: Summarization can lose detail.
- **Use multi-agent isolation for parallelizable work.** — Isolates context per agent when tasks need no coordination. Trade-off: Sub-agents can produce disjoint outputs if coordination is weak.
- **Keep tool call errors in context to help the agent correct course.** — Error messages give the agent direct signal to fix the next call. Trade-off: Failed paths may poison context in some cases.
- **Remove hand-coded structure as models improve and use more general tool-calling agents.** — General approaches capture exponential model improvements. Trade-off: Less structure can reduce reliability with weaker models.

## Measured outcomes and stack

- **Tokens per run in naive implementation**: 500,000 tokens per run *(first-hand)*
- **Cost per execution in naive implementation**: $1-2 per execution *(first-hand)*
- **Stack:** models=OpenAI models, Anthropic Claude, Google Gemini | orchestration/RAG=LangChain, MCP, Multi-agent isolation, Context offloading and summarization | enterprise=n/a

## Playbook steps

- Track token growth across tool calls, not just prompt size.
- Offload raw tool results and keep a recoverable store.
- Summarize at tool call boundaries.
- Isolate parallelizable sub-agents to limit context bleed.
- Keep tool errors visible so the agent can self-correct.
- Re-test structured workflows when models improve and remove bottlenecks.
- **Trap / anti-pattern:** Accumulating every tool result in message history.
- **Trap / anti-pattern:** Aggressive pruning without a raw-content recovery path.
- **Trap / anti-pattern:** Keeping complex hand-coded workflows after models improve.
- **Trap / anti-pattern:** Treating caching as a fix for long-context degradation.
- **Ask on scoping call:** How many tool calls does a typical run make?
- **Ask on scoping call:** Which tool results must stay recoverable after summarization?
- **Ask on scoping call:** Which subtasks are truly parallelizable without coordination?
- **Ask on scoping call:** What model version will the workflow be re-tested against?

## Key takeaways

- Context engineering manages flowing tool results, not just the initial prompt.

- Offloading preserves raw data better than irreversible pruning.

- Structure helps early, then blocks model improvements.

- Caching cuts cost and latency but does not fix context rot.

## Evidence

**T3** — Named LangChain practitioner discussed on Latent Space podcast via ZenML summary.

## Source

[Lance Martin](https://www.zenml.io/llmops-database/context-engineering-and-agent-development-at-scale-building-open-deep-research) · ZenML · unknown
