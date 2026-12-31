---
id: "anthropic-multi-agent-research-system"
title: "How Anthropic divides research among agents"
author: "Anthropic Engineering Team"
organization: "Anthropic"
date: "2025-06-13"
url: "https://www.anthropic.com/engineering/multi-agent-research-system"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "latency-cost", "workflow-orchestration", "hallucination-reliability"]
software_types: ["agentic-workflow", "llm-evaluation-harness"]
platforms_used: ["anthropic-claude", "mcp", "slack"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "Anthropic describes how its research system delegates searches to several workers. Workers can repeat the same search or leave a question unanswered when their assignments overlap."
key_takeaways: ["Give each worker a distinct question, a source boundary and a stopping rule.", "Check the combined answer for missing evidence and duplicate work."]
evidence_tier: "T2"
evidence_note: "Anthropic tested its own Claude Research system. Results depend on how easily a question divides into independent searches."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected short lead-agent instructions to guide subagents. Vague instructions caused duplicate searches and missed work, so they required detailed task descriptions."
---

## Context

Anthropic describes the journey of Claude's Research feature from prototype to production: a lead agent plans a research process and spawns parallel subagents that search simultaneously. The post focuses on architecture, tool design and prompt engineering, and on the coordination, evaluation and reliability challenges multi-agent systems introduce. It reports internal evaluations, not public benchmarks, for the headline comparison.

## What went wrong

- **Open-ended, path-dependent work.** Research requires pivoting on intermediate findings; a linear one-shot pipeline cannot handle it, and fixed paths cannot be hardcoded.
- **Single-agent token and context limits.** Sequential searching fails breadth-first queries: asked to identify all board members of Information Technology S&P 500 companies, the single agent failed with slow, sequential searches while the multi-agent system decomposed the task.
- **Token economics.** Agents typically use ~4x more tokens than chat; multi-agent systems ~15x more. The architecture only pays where task value covers the increased performance cost.
- **Poor-fit domains.** Tasks requiring all agents to share the same context or with many inter-agent dependencies fit poorly today; most coding tasks have fewer truly parallelizable tasks than research, and agents are not yet great at real-time coordination and delegation.
- **Vague delegation and SEO source bias.** Short, vague lead-agent instructions (such as "research the semiconductor shortage") caused subagents to duplicate searches and leave gaps. Without source-quality heuristics, agents also favored SEO-optimized content farms over authoritative sources.

## How they fixed it

- **Parallel compression via subagents.** Subagents operate in parallel with their own context windows, exploring different aspects and condensing the most important tokens for the lead agent; distinct tools, prompts and exploration trajectories reduce path dependency.
- **Token-spending architecture.** In BrowseComp analysis, three factors explained 95% of performance variance: token usage alone 80%, then number of tool calls and model choice. Separate context windows add parallel reasoning capacity; upgrading to Claude Sonnet 4 beat doubling the token budget on Claude Sonnet 3.7.
- **Fit criteria:** valuable, breadth-first tasks with multiple independent directions pursued simultaneously.
- **Detailed subagent task specs and effort scaling.** Required the lead agent to specify each subagent's objective, output format, tools, and scope boundaries, and embedded effort-scaling rules in prompts by query complexity.
- **Source-quality heuristics and calibrated evals.** Added source-quality heuristics to prompts after human testers caught selection bias toward content farms. Used a single LLM-as-judge call scoring 0.0–1.0 with pass/fail grading for clear-answer cases, paired with human testing for edge cases and hallucinations.

## Playbook steps

1. Use multi-agent decomposition for breadth-first, parallelizable research tasks; do not force it on shared-context or dependent tasks.
2. Budget tokens explicitly: expect ~15x chat usage and require task value above that cost.
3. Give each subagent its own context window, tools and prompt; have it condense findings for the lead rather than passing raw output.
4. Evaluate on internal, task-realistic evals and report model and token-budget confounds separately.
5. Prefer a stronger model over a larger token budget when the two trade off.

## Key takeaways

- Multi-agent research systems outperformed single-agent Claude Opus 4 by 90.2% on Anthropic's internal research eval (Claude Opus 4 lead, Claude Sonnet 4 subagents).
- Multi-agent systems work mainly because they spend enough tokens to solve the problem.
- The latest models act as efficiency multipliers on token use.

## Evidence

**T2** — Anthropic tested its own Claude Research system. Results depend on how easily a question divides into independent searches.

## Source

[Anthropic Engineering Team](https://www.anthropic.com/engineering/multi-agent-research-system) · Anthropic · 2025-06-13
