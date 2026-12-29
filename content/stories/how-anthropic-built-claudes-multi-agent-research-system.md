---
id: "how-anthropic-built-claudes-multi-agent-research-system"
title: "How Anthropic built Claude's multi-agent research system"
author: "@AnthropicAI"
organization: "Anthropic"
date: "unknown"
url: "https://github.com/sususuyan/anthropic-engineering/blob/main/%E5%A4%9A%E6%99%BA%E8%83%BD%E4%BD%93%E7%A0%94%E7%A9%B6%E7%B3%BB%E7%BB%9F/url-to-markdown/anthropic.com/we-built-our-multi-agent-research-20260406-171446/we-built-our-multi-agent-research-20260406-171446.md"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["workflow-orchestration", "evaluation-measurement", "latency-cost", "hallucination-reliability"]
software_types: ["agentic-workflow", "llm-evaluation-harness"]
platforms_used: ["anthropic-claude", "mcp", "slack"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "Anthropic built Claude Research with a lead agent that plans work and spawns parallel subagents. Each subagent searches with its own context window and returns condensed findings. The team found token use, tool calls, and model choice drove most performance variance."
key_takeaways: ["Parallel subagents compress findings and reduce path dependency.", "Token use explains most performance variance in browsing evals.", "Detailed task descriptions prevent duplicate and missing work."]
evidence_tier: "T2"
evidence_note: "First-hand Anthropic engineering post, mirrored via GitHub capture."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected short lead-agent instructions to guide subagents. Vague instructions caused duplicate searches and missed work, so they required detailed task descriptions."
---

## Context

Anthropic built Claude Research with a lead agent that plans work and spawns parallel subagents. Each subagent searches with its own context window and returns condensed findings. The team found token use, tool calls, and model choice drove most performance variance.

## What went wrong

- **Subagents duplicated work and left gaps.** — *Root cause:* Lead agent gave vague, short instructions.
- **Agents chose SEO-optimized content farms over authoritative sources.** — *Root cause:* No source quality heuristics in prompts.
- **Agents used excessive tokens.** — *Root cause:* Multi-agent parallelism increased token consumption.

## How they fixed it

- **Required detailed subagent instructions with objective, output format, tools, and boundaries.** — Subagents received a clear division of labor. Trade-off: Lead agent must spend more effort writing task descriptions.
- **Embedded effort scaling rules in prompts by query complexity.** — Lead agent allocated agents and tool calls more efficiently. Trade-off: Rules must be tuned for simple, comparison, and complex tasks.
- **Added source quality heuristics to prompts.** — Human testers flagged the bias and prompts corrected source selection. Trade-off: Heuristics may need updates as source patterns change.
- **Used a single LLM judge call scoring 0.0-1.0 with pass-fail grade.** — Method was most consistent and aligned with human judgements. Trade-off: Judge works best when test cases have clear answers.

## Measured outcomes and stack

- **Multi-agent vs single-agent performance on internal research eval**: Single-agent Claude Opus 4 → 90.2% higher *(first-hand)*
- **Token usage share of BrowseComp performance variance**: 80% *(first-hand)*
- **Agent token use vs chat**: Chat interactions → About 4x more tokens *(first-hand)*
- **Multi-agent token use vs chat**: Chats → About 15x more tokens *(first-hand)*
- **Stack:** models=Claude Opus 4, Claude Sonnet 4, Claude Sonnet 3.7 | orchestration/RAG=Lead agent spawns parallel subagents, Separate context windows per subagent | enterprise=Web search, Google Workspace, Integrations

## Playbook steps

- Use a lead agent to plan and spawn parallel subagents for independent research directions.
- Give each subagent a detailed objective, output format, tool list, and scope boundary.
- Scale agent count and tool calls to query complexity in the prompt.
- Evaluate with a single LLM judge for clear-answer cases and add human testing for edge cases.
- Add source quality heuristics after human testers find selection bias.
- **Trap / anti-pattern:** Do not give subagents short, vague instructions like 'research the semiconductor shortage.'
- **Trap / anti-pattern:** Do not use multi-agent systems for tasks needing shared context or heavy dependencies.
- **Trap / anti-pattern:** Do not rely only on automated evals; human testers find hallucination and source bias.
- **Ask on scoping call:** Does the task split into independent, parallelizable directions?
- **Ask on scoping call:** Is task value high enough to pay for about 15x chat token use?
- **Ask on scoping call:** Can each subagent work in its own context window?

## Key takeaways

- Parallel subagents compress findings and reduce path dependency.

- Token use explains most performance variance in browsing evals.

- Detailed task descriptions prevent duplicate and missing work.

## Evidence

**T2** — First-hand Anthropic engineering post, mirrored via GitHub capture.

## Source

[@AnthropicAI](https://github.com/sususuyan/anthropic-engineering/blob/main/%E5%A4%9A%E6%99%BA%E8%83%BD%E4%BD%93%E7%A0%94%E7%A9%B6%E7%B3%BB%E7%BB%9F/url-to-markdown/anthropic.com/we-built-our-multi-agent-research-20260406-171446/we-built-our-multi-agent-research-20260406-171446.md) · Anthropic · unknown
