---
id: "doordash-ask-doordash-ai-shopping-assistant-architecture"
title: "DoorDash Ask DoorDash AI Shopping Assistant Architecture"
author: "Leela Kumili"
organization: "InfoQ"
date: "2026-07-13"
url: "https://www.infoq.com/news/2026/07/doordash-ai-ask-assistant/"
source_type: "engineering-blog"
industries: ["retail-ecommerce"]
problem_types: ["evaluation-measurement", "latency-cost", "workflow-orchestration", "user-adoption-change-mgmt"]
software_types: ["copilot-assistant", "agentic-workflow", "llm-evaluation-harness"]
platforms_used: ["mcp"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "DoorDash built Ask DoorDash as a conversational assistant for restaurant discovery and grocery carts. The system separates orchestration from domain agents. A shared MCP layer exposes catalog search, carts, checkout, order history, and memory. DoorDash added three memory types and an automated evaluation framework for production agents."
key_takeaways: ["Orchestration, memory, tools, and evaluation need separate platform ownership.", "Memory retrieval and ranking matter more than raw data access.", "Automated evaluation enabled faster model migration with quality checks.", "Deterministic actions and confirmations improve latency and reliability."]
evidence_tier: "T5"
evidence_note: "Secondary InfoQ summary of DoorDash engineering posts."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected LLM access to user data to be enough. In practice, agents needed the right context for the right task at the right moment. DoorDash added a separate intelligence layer for memory retrieval and ranking."
---

## Context

DoorDash built Ask DoorDash as a conversational assistant for restaurant discovery and grocery carts. The system separates orchestration from domain agents. A shared MCP layer exposes catalog search, carts, checkout, order history, and memory. DoorDash added three memory types and an automated evaluation framework for production agents.

## What went wrong

- **Agent quality was hard to measure in production.** — *Root cause:* Stateful conversations, orchestration, guardrails, and domain agents interacted in complex ways.
- **Agents lacked timely, task-specific context.** — *Root cause:* User data access alone did not select relevant preferences for each task.
- **Latency and reliability risk from LLM calls for deterministic actions.** — *Root cause:* Business actions embedded in prompts required model invocation.

## How they fixed it

- **Built an automated evaluation framework with LLM-generated users and recorded tool fixtures that mirrors production runtime.** — It independently evaluated orchestration, guardrails, and domain agents.
- **Added long-term, session, and agentic memory. Retrieved relevant memories through semantic vector search and ranked them before prompt use.** — Memory management stayed separate from model inference.
- **Used deterministic actions for versioned artifacts without invoking the language model. Added confirmation workflows for recommendations and generated carts.** — Reduced latency and reliability risk for non-generative steps.
- **Exposed business functions through a shared MCP layer instead of embedding logic in prompts.** — Multiple AI experiences could share integrations while backends evolved independently.

## Measured outcomes and stack

- **Grocery checkout conversion with computed consumer memory**: approximately 24% improvement *(vendor-claimed)*
- **Basket size with computed consumer memory**: 17% increase *(vendor-claimed)*
- **Conversational turns with computed consumer memory**: 7% reduction *(vendor-claimed)*
- **Restaurant discovery conversion on open-ended queries**: 15% higher *(vendor-claimed)*
- **Automated evaluations daily**: more than 2,000 *(vendor-claimed)*
- **Quality scores**: eight points improvement *(vendor-claimed)*
- **Stack:** models=n/a | orchestration/RAG=Assistant Runtime, MCP tool layer, Semantic vector search for memory | enterprise=Catalog search, Recommendations, Carts, Checkout, Order history

## Playbook steps

- Separate orchestration from domain agents.
- Expose business functions through a shared MCP tool layer.
- Build long-term, session, and agentic memory with ranked retrieval.
- Mirror the production runtime in automated evaluation with simulated users and recorded tool fixtures.
- Use deterministic actions for versioned artifacts and confirmation workflows for generated carts.
- **Trap / anti-pattern:** Embedding business logic directly into prompts.
- **Trap / anti-pattern:** Giving agents user data access without task-specific context selection.
- **Trap / anti-pattern:** Invoking the language model for deterministic actions.
- **Trap / anti-pattern:** Measuring agent quality only after production release.
- **Ask on scoping call:** Which business functions must be reusable across multiple AI experiences?
- **Ask on scoping call:** What memory types are needed: long-term preferences, session context, or explicit facts?
- **Ask on scoping call:** How will stateful conversations be simulated for evaluation?
- **Ask on scoping call:** Which actions can run deterministically without a model call?

## Key takeaways

- Orchestration, memory, tools, and evaluation need separate platform ownership.

- Memory retrieval and ranking matter more than raw data access.

- Automated evaluation enabled faster model migration with quality checks.

- Deterministic actions and confirmations improve latency and reliability.

## Evidence

**T5** — Secondary InfoQ summary of DoorDash engineering posts.

## Source

[Leela Kumili](https://www.infoq.com/news/2026/07/doordash-ai-ask-assistant/) · InfoQ · 2026-07-13
