---
id: "langchain-ceo-gateway-built-too-late-tools-should-run"
title: "LangChain CEO: Gateway Built Too Late, Tools Should Run Outside Agent Loop"
author: "Harrison Chase"
organization: "exa.ai"
date: "2026-09-15"
url: "https://exa.ai/library/podcast/lrn4gjq823w/episode/gnx04d669y5"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["prompt-injection-exfiltration", "agent-excessive-agency", "workflow-orchestration", "handoff-maintainability"]
software_types: ["agentic-workflow", "rag-enterprise-search", "agent-security-guardrails"]
platforms_used: ["langchain", "langgraph", "anthropic-claude", "claude-code", "langsmith"]
engagement_phases: ["discovery-scoping", "prototype-poc", "production-rollout", "security-governance"]
summary: "Harrison Chase said LangChain built a gateway too late. He said agents should focus on outcomes, not tools. He said tools should run outside the agent harness in a safe, destructible environment."
key_takeaways: ["LangChain built a gateway too late.", "Tools should run outside the agent harness.", "Isolation protects agent logic from tool output and pollution."]
evidence_tier: "T3"
evidence_note: "Named podcast guest Harrison Chase speaking first-hand about LangChain."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected the framework and agent executor pattern to be enough early. In reality, the gateway came too late and tool execution needed isolation from agent logic."
---

## Context

Harrison Chase said LangChain built a gateway too late. He said agents should focus on outcomes, not tools. He said tools should run outside the agent harness in a safe, destructible environment.

## What went wrong

- **Gateway was built too late.** — *Root cause:* Early focus was on the open source framework and agent executor pattern.
- **Prompt injection can return from a tool into the agent.** — *Root cause:* Tool execution inside the agent loop lacks a safety zone around agent logic.
- **Tool reuse across the same sandbox risks pollution from the last tool call.** — *Root cause:* Shared virtualization layer and file systems across tools.

## How to respond

- **Run all tools outside the agent harness in a safe, destructible environment.** — Separates tool execution from agent logic and limits injection and pollution. Trade-off: Adds isolation and one-time-use overhead per tool call.
- **Iterate rapidly without dogmatic commitment to one way of building.** — Allows the product to adapt to new harness patterns for coding and browsing. Trade-off: Requires continuous re-evaluation as agent patterns change.

## Measured outcomes and stack

- **Stack:** models=n/a | orchestration/RAG=LangChain, agent harness, gateway | enterprise=n/a

## Playbook steps

- Build the gateway early, not after the framework gains traction.
- Keep agent logic separate from tool execution.
- Run tools in a destructible, one-time-use environment.
- Do not reuse the same sandbox across tool calls.
- Judge agent work by outcomes, not by tool use.
- **Trap / anti-pattern:** Focusing on tools more than outcomes.
- **Trap / anti-pattern:** Running tools inside the agent loop.
- **Trap / anti-pattern:** Reusing a sandbox across tools.
- **Trap / anti-pattern:** Sticking dogmatically to the agent executor pattern.
- **Ask on scoping call:** Which outcomes must the agent deliver, and which tools are only means to those outcomes?
- **Ask on scoping call:** Where will tools execute relative to agent logic?
- **Ask on scoping call:** How will prompt injection from tool output be contained?
- **Ask on scoping call:** Can a sandbox be destroyed after each tool call?

## Key takeaways

- LangChain built a gateway too late.

- Tools should run outside the agent harness.

- Isolation protects agent logic from tool output and pollution.

## Evidence

**T3** — Named podcast guest Harrison Chase speaking first-hand about LangChain.

## Source

[Harrison Chase](https://exa.ai/library/podcast/lrn4gjq823w/episode/gnx04d669y5) · exa.ai · 2026-09-15
