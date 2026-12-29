---
id: "omio-agentic-systems-mcp-orchestration-and-llm-cost"
title: "Omio Agentic Systems: MCP, Orchestration, and LLM Cost Tradeoffs"
author: "Vilva Athiban"
organization: "exa.ai"
date: "2026-09-13"
url: "https://exa.ai/library/podcast/s7g1thqlzzr/episode/qy54nmd25ss"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["workflow-orchestration", "latency-cost"]
software_types: ["agentic-workflow"]
platforms_used: ["mcp", "langchain", "langgraph", "openai", "anthropic-claude", "google-gemini"]
engagement_phases: ["prototype-poc", "data-integration", "production-rollout"]
summary: "Vilva Athiban built agentic systems at Omio, a European travel platform. The team moved a production app away from LangChain and LangGraph to MCP as the only driver. He also tested supervisor and orchestration agent patterns for routing."
key_takeaways: ["MCP replaced framework-based orchestration in the current Omio app.", "Orchestration loops improved routing accuracy over a single supervisor.", "Larger models with medium thinking were cheaper than mini models in practice."]
evidence_tier: "T3"
evidence_note: "Named podcast guest, lead AI engineer at Omio, speaking first-hand."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected mini models to cost less than larger models. In practice, mini models generated far more tokens, so larger models with medium thinking cost less."
---

## Context

Vilva Athiban built agentic systems at Omio, a European travel platform. The team moved a production app away from LangChain and LangGraph to MCP as the only driver. He also tested supervisor and orchestration agent patterns for routing.



- **Other tools mentioned:** Omio AI, HomeAI

## What went wrong

- **Supervisor agent routed requests to the wrong agent.** — *Root cause:* Single supervisor decision could misclassify intent.
- **Latency and cost grew with token usage.** — *Root cause:* More orchestration steps increased latency and token usage.
- **Mini models generated excessive tokens.** — *Root cause:* Lower per-token price offset by much higher token volume.

## How to respond

- **Used orchestration agent to send a query to multiple agents and loop until correct.** — Orchestration was most of the time accurate in tests described. Trade-off: More steps increase latency and token usage.
- **Rebuilt current application backend completely on MCP, with no LangChain or LangGraph.** — MCP became the standard for connecting agents to company systems. Trade-off: Removed framework abstractions and relied on MCP tools and data.
- **Built an MCP meta-app inside Omio AI to connect external MCP apps.** — Users could directly access MCP tools plus data and UI.

## Measured outcomes and stack

- **Loop engineering cost vs normal work**: 10x or 20x more expensive *(first-hand)*
- **Stack:** models=OpenAI models | orchestration/RAG=MCP, LangChain, LangGraph, supervisor agent, orchestration agent | enterprise=Omio internal systems

## Playbook steps

- Test supervisor routing before production use.
- Use orchestration with a loop when single-agent routing fails.
- Measure total tokens, not only per-token price, when choosing model size.
- Expose internal systems as MCP servers with a single URL.
- Build a meta-app layer so external MCP apps can plug into Omio AI.
- **Trap / anti-pattern:** Assume mini models are cheaper without measuring generated tokens.
- **Trap / anti-pattern:** Add orchestration steps without counting latency and token cost.
- **Trap / anti-pattern:** Use loop engineering for production without developer control.
- **Ask on scoping call:** Which internal systems must agents access first?
- **Ask on scoping call:** Can each system be exposed as an MCP server?
- **Ask on scoping call:** What total token budget applies per request?
- **Ask on scoping call:** Does routing need one supervisor or multi-agent orchestration?

## Key takeaways

- MCP replaced framework-based orchestration in the current Omio app.

- Orchestration loops improved routing accuracy over a single supervisor.

- Larger models with medium thinking were cheaper than mini models in practice.

## Evidence

**T3** — Named podcast guest, lead AI engineer at Omio, speaking first-hand.

## Source

[Vilva Athiban](https://exa.ai/library/podcast/s7g1thqlzzr/episode/qy54nmd25ss) · exa.ai · 2026-09-13
