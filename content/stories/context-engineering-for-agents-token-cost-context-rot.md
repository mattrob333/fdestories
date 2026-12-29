---
id: "context-engineering-for-agents-token-cost-context-rot"
title: "Context Engineering for Agents: Token Cost, Context Rot, and Retrieval Tradeoffs"
author: "Lance Martin"
organization: "Latent Space: The AI Engineer Podcast"
date: "2025-09-11"
url: "https://exa.ai/library/podcast/fq11nzvyjv4/episode/txmtdcjrc6v"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["latency-cost", "hallucination-reliability", "evaluation-measurement", "workflow-orchestration"]
software_types: ["agentic-workflow", "rag-enterprise-search", "llm-evaluation-harness"]
platforms_used: ["langchain", "langgraph", "claude-code", "anthropic-claude", "openai", "mcp", "github", "google-gemini", "huggingface", "notion-ai"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "Lance Martin defines context engineering as feeding a model just the right context for the next step. He reports that a naive deep-research agent used 500,000 tokens and cost one to two dollars per run. He also warns that longer context causes idiosyncratic failures called context rot."
key_takeaways: ["Context engineering covers all context flowing into an agent, not only prompts.", "Token cost can rise sharply with naive context accumulation.", "Multi-agent success depends on the problem type.", "Retrieval design needs empirical testing, not assumptions."]
evidence_tier: "T3"
evidence_note: "Named podcast guest from LangChain discussing first-hand agent building experience."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected an agent to be simple tool calling in a loop. In reality, managing context from many tool calls drove high token cost and reliability failures."
---

## Context

Lance Martin defines context engineering as feeding a model just the right context for the next step. He reports that a naive deep-research agent used 500,000 tokens and cost one to two dollars per run. He also warns that longer context causes idiosyncratic failures called context rot.



- **Other tools mentioned:** Windsurf, Klein, Manus

## What went wrong

- **Naive tool-calling loop consumed excessive tokens in deep research.** — *Root cause:* Research tool calls are token-heavy and context accumulated at each step.
- **Longer context caused unpredictable failure modes.** — *Root cause:* Context rot as context length increased.
- **Multi-agent coding produced conflicting component decisions.** — *Root cause:* Sub-agents made implicit decisions that conflicted when compiled into one system.

## How to respond

- **Treat prompt engineering as a subset of context engineering for agents.** — Agents receive context from tools, not only from the human message. Trade-off: Requires managing system, user, and tool-call context across the trajectory.
- **Use multi-agents for parallelizable, read-only work such as context gathering.** — Research sub-agents gather context and a single step writes the result. Trade-off: Less suitable for coding tasks where sub-agents create interdependent components.
- **Benchmark retrieval approaches on real coding questions before choosing a pipeline.** — Martin compared three retrieval methods on 20 LangGraph coding questions. Trade-off: Simple grep may work for some needs while complex vector pipelines may be unnecessary.

## Measured outcomes and stack

- **Tokens per naive deep-research run**: 500,000 tokens *(first-hand)*
- **Cost per naive deep-research run**: $1 to $2 per run *(first-hand)*
- **Retrieval benchmark question set**: 20 coding questions *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=LangChain, LangGraph | enterprise=n/a

## Playbook steps

- Define context sources for each agent step, including system, user, and tool outputs.
- Measure tokens and cost per run before adding more tool calls.
- Test for context rot when trajectories grow long.
- Use multi-agents only for parallelizable, read-only tasks.
- Benchmark grep-based search against vector retrieval on real tasks.
- **Trap / anti-pattern:** Plumbing all tool-call context into the model without control.
- **Trap / anti-pattern:** Assuming tool calling in a loop is sufficient for production agents.
- **Trap / anti-pattern:** Applying multi-agents to interdependent coding work.
- **Trap / anti-pattern:** Building a complex RAG pipeline without benchmarking simpler search.
- **Ask on scoping call:** How many tool calls does a typical task require?
- **Ask on scoping call:** How token-heavy are the tool outputs?
- **Ask on scoping call:** Is the task parallelizable and read-only?
- **Ask on scoping call:** Does simple grep meet retrieval needs?

## Key takeaways

- Context engineering covers all context flowing into an agent, not only prompts.

- Token cost can rise sharply with naive context accumulation.

- Multi-agent success depends on the problem type.

- Retrieval design needs empirical testing, not assumptions.

## Evidence

**T3** — Named podcast guest from LangChain discussing first-hand agent building experience.

## Source

[Lance Martin](https://exa.ai/library/podcast/fq11nzvyjv4/episode/txmtdcjrc6v) · Latent Space: The AI Engineer Podcast · 2025-09-11
