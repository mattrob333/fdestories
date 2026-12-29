---
id: "orchestrating-agents-apis-and-mcp-servers-with-epam-dial"
title: "Orchestrating agents, APIs, and MCP servers with EPAM DIAL"
author: "Pavel Veller"
organization: "Practical AI / EPAM Systems"
date: "2025-04-14"
url: "https://exa.ai/library/podcast/2zj0rlsk1df/episode/rxwdqs40xfz"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["workflow-orchestration", "evaluation-measurement", "handoff-maintainability", "latency-cost"]
software_types: ["agentic-workflow", "text-to-sql-analytics"]
platforms_used: ["mcp", "cursor", "anthropic-claude", "openai-gpt-4", "google-gemini", "github"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "Pavel Veller describes EPAM's DIAL platform for orchestrating agents, APIs, and MCP servers. He argues routing and orchestration matter more than the base model alone. He also reports that human review becomes the bottleneck when agents generate code quickly."
key_takeaways: ["Orchestration and routing quality can change results even when the LLM stays the same.", "Human review, not generation, can become the bottleneck for coding agents.", "Tool exposure must be curated. Large flat tool sets overwhelm selection."]
evidence_tier: "T3"
evidence_note: "Named podcast guest, chief technologist at EPAM Systems, speaking first-hand."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected agent speed to remove the coding bottleneck. In practice, the developer became the bottleneck because reviewing agent output required reverse-engineering how the agent arrived at its result."
---

## Context

Pavel Veller describes EPAM's DIAL platform for orchestrating agents, APIs, and MCP servers. He argues routing and orchestration matter more than the base model alone. He also reports that human review becomes the bottleneck when agents generate code quickly.



- **Other tools mentioned:** DIAL, SWE-Bench

## What went wrong

- **Routing becomes harder as the number of assistants or functions grows toward 1,000 or 10,000.** — *Root cause:* A human or model cannot reliably choose among very large tool sets.
- **Agent-generated code is hard to review because the developer does not know how the agent arrived at the result.** — *Root cause:* Agents produce output in single-digit minutes across multiple files without a visible reasoning timeline.
- **Agents using the same LLM score differently on SWE-Bench.** — *Root cause:* Orchestration of prompts, tools, and iterations differs between agents.

## How to respond

- **Build a pyramid of choices for the LLM instead of giving it 1,000 tools at once.** — Veller states a human loses track with 100 options, so large flat tool sets fail in practice. Trade-off: Requires deliberate scoping of which tools each agent sees.
- **Use a higher-effort mode such as Cursor Max, which does more iterations and spends more tokens.** — More iterations and more complex prompt and tool orchestration likely give better results. Trade-off: Pay-per-use cost is higher than a normal monthly plan.
- **Put a semantic layer between prompting and data warehouses or data lakes.** — It enables chat with data that returns analytical reports, graphs, and tables. Trade-off: Requires building query conversion and connectors.

## Measured outcomes and stack

- **Stack:** models=Claude Sonnet 3.5, Claude Sonnet 3.7, GPT-4o, Gemini 2.0 | orchestration/RAG=DIAL, MCP servers, Semantic layer with query conversion and connectors | enterprise=Data warehouses, Data lakes

## Playbook steps

- Limit the tool set each agent sees. Do not expose 1,000 tools at once.
- Design routing as a hierarchy of choices, not a flat list.
- Test agents on the same base model to isolate orchestration effects.
- Budget extra human review time for agent-generated code across multiple files.
- Use a semantic layer before connecting chat interfaces to warehouses and lakes.
- **Trap / anti-pattern:** Assuming the same LLM means the same agent quality.
- **Trap / anti-pattern:** Giving an agent a very large flat tool list.
- **Trap / anti-pattern:** Treating agent generation speed as total delivery speed when review is slower.
- **Ask on scoping call:** How many assistants or functions must the system route among?
- **Ask on scoping call:** Which tools should each agent see, and which should it never see?
- **Ask on scoping call:** Who reviews agent-generated code, and how long does review take?
- **Ask on scoping call:** What token and iteration budget is acceptable for higher-quality runs?

## Key takeaways

- Orchestration and routing quality can change results even when the LLM stays the same.

- Human review, not generation, can become the bottleneck for coding agents.

- Tool exposure must be curated. Large flat tool sets overwhelm selection.

## Evidence

**T3** — Named podcast guest, chief technologist at EPAM Systems, speaking first-hand.

## Source

[Pavel Veller](https://exa.ai/library/podcast/2zj0rlsk1df/episode/rxwdqs40xfz) · Practical AI / EPAM Systems · 2025-04-14
