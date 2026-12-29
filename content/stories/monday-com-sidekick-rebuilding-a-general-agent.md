---
id: "monday-com-sidekick-rebuilding-a-general-agent"
title: "monday.com Sidekick: Rebuilding a General Agent with Subagents and Sandboxes"
author: "Omri Bruchim"
organization: "langchain.com"
date: "2026-08-11"
url: "https://www.langchain.com/blog/building-monday-com-sidekick-why-capable-agents-need-more-than-just-tools"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["workflow-orchestration", "latency-cost", "evaluation-measurement", "security-compliance-rbac", "agent-excessive-agency"]
software_types: ["agentic-workflow", "copilot-assistant"]
platforms_used: ["langchain", "mcp", "langgraph", "langsmith"]
engagement_phases: ["prototype-poc", "data-integration", "evaluation-hardening", "production-rollout"]
summary: "monday.com built Sidekick as one general-purpose agent with a growing tool list. Production use showed tool selection, context use, latency, cost, and debugging worsened as tools grew. The team rebuilt Sidekick with an orchestration agent, permission-aware retrieval, specialized subagents, bounded tools, and sandboxes."
key_takeaways: ["More tools can reduce practical capability in a flat agent.", "Bounded responsibilities improve isolation, ownership, and evaluation.", "Sandboxes complement MCP and tools for open-ended work.", "Permission-aware retrieval is a core requirement, not an added filter."]
evidence_tier: "T2"
evidence_note: "Named monday.com AI Engineering Group Lead guest post on LangChain blog."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected more tools to make Sidekick more capable. In production, more tools made selection worse, consumed context, and increased cost and fragility."
---

## Context

monday.com built Sidekick as one general-purpose agent with a growing tool list. Production use showed tool selection, context use, latency, cost, and debugging worsened as tools grew. The team rebuilt Sidekick with an orchestration agent, permission-aware retrieval, specialized subagents, bounded tools, and sandboxes.



- **Other tools mentioned:** monday.com, LangChain Deep Agents

## What went wrong

- **Tool selection got worse as similar tools with overlapping descriptions were added.** — *Root cause:* One agent received a growing flat list of tools.
- **Tool definitions consumed context needed for the user request and work data.** — *Root cause:* Many schemas and instructions were supplied on every turn.
- **Long workflows were fragile and observability was difficult.** — *Root cause:* One reasoning loop handled planning, tool choice, execution, and response.
- **Latency and cost grew with complexity.** — *Root cause:* The agent explored unnecessary tools or repeated calls without structure.

## How to respond

- **Split work into orchestration, permission-aware retrieval, specialized subagents, bounded tools, and sandboxes.** — Boundaries separated planning, domain reasoning, tool use, and execution. Trade-off: More components to design and coordinate.
- **Used a 3-tier tool classification with tiled tool discovery. The agent explicitly activates tools to unlock full schema.** — Reduced upfront schema load and narrowed available tools per task. Trade-off: Adds an activation step before tool use.
- **Used sandboxes for work that cannot fit in one or a few tool calls.** — Agent could store files, run code, inspect outputs, and recover from errors without pushing every step through model context. Trade-off: Requires isolated execution environment management.
- **Added tracing and combined offline evaluations with production signals.** — Team could inspect model calls, tool calls, delegation, sandbox activity, latency, token usage, and failures. Trade-off: Requires evaluation criteria beyond successful execution.

## Measured outcomes and stack

- **Stack:** models=n/a | orchestration/RAG=LangChain Deep Agents, permission-aware context retrieval, specialized subagents, sandboxed execution | enterprise=monday.com

## Playbook steps

- Start with one agent to learn user needs, then split responsibilities before scaling tools.
- Resolve relevant context and user permissions before exposing data to the agent.
- Delegate narrow tasks to subagents with smaller toolsets.
- Classify tools and require explicit activation to unlock full schemas.
- Use sandboxes for multi-step work needing files, code, iteration, and recovery.
- Trace planning, tool choice, delegation, sandbox activity, latency, and token use.
- **Trap / anti-pattern:** Adding tools to one general agent without boundaries.
- **Trap / anti-pattern:** Supplying all tool schemas on every turn.
- **Trap / anti-pattern:** Treating simple lookups and long artifact-producing workflows as the same agent problem.
- **Trap / anti-pattern:** Equating successful execution with a useful result.
- **Ask on scoping call:** Which tasks are bounded tool calls and which need sandbox execution?
- **Ask on scoping call:** What context and permissions must be resolved before retrieval?
- **Ask on scoping call:** Which subagents need which small toolsets?
- **Ask on scoping call:** How will failures be attributed to planning, retrieval, tool choice, or execution?

## Key takeaways

- More tools can reduce practical capability in a flat agent.

- Bounded responsibilities improve isolation, ownership, and evaluation.

- Sandboxes complement MCP and tools for open-ended work.

- Permission-aware retrieval is a core requirement, not an added filter.

## Evidence

**T2** — Named monday.com AI Engineering Group Lead guest post on LangChain blog.

## Source

[Omri Bruchim](https://www.langchain.com/blog/building-monday-com-sidekick-why-capable-agents-need-more-than-just-tools) · langchain.com · 2026-08-11
