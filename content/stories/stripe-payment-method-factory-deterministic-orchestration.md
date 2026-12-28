---
id: "stripe-payment-method-factory-deterministic-orchestration"
title: "Stripe Payment Method Factory: Deterministic Orchestration and Strict Eval Gap"
author: "Janmejai Singh Minhas"
organization: "janmejai.in"
date: "2026-12-02"
url: "https://janmejai.in/blog/stripe-payment-method-factory-evals-autopsy/"
source_type: "case-study"
industries: ["financial-services"]
problem_types: ["workflow-orchestration", "evaluation-measurement", "latency-cost", "hallucination-reliability", "handoff-maintainability"]
software_types: ["code-engineering-ai", "llm-evaluation-harness"]
platforms_used: ["stripe", "claude-code", "openai-codex", "mcp", "anthropic-claude"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "Stripe built a Payment Method Factory with over 100 reusable prompts and deterministic code orchestration. The factory cut new payment method integrations from up to six months to two to six weeks. Stripe Evals showed average scores near 78.1% but strict pass rates of only 29.4%."
key_takeaways: ["Deterministic code should sequence agents. LLMs should plan and execute bounded tasks.", "Hardened reusable prompts cut integration time sharply.", "MCP tools reduced search noise but did not close the strict pass gap.", "Human review remains the escalation gate for payment integrations."]
evidence_tier: "T5"
evidence_note: "Secondary autopsy summarizing Stripe engineering posts and evals."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Stripe expected an LLM orchestrator to coordinate subagents reliably. The model instead wrote implementation code itself and exhausted its context window. Stripe replaced LLM orchestration with deterministic code."
---

## Context

Stripe built a Payment Method Factory with over 100 reusable prompts and deterministic code orchestration. The factory cut new payment method integrations from up to six months to two to six weeks. Stripe Evals showed average scores near 78.1% but strict pass rates of only 29.4%.

- **Other tools mentioned:** OpenCode, minions, Forge Eval Harness

## What went wrong

- **LLM orchestrator hijacked execution and blew context.** — *Root cause:* High-level model abandoned delegation and tried implementation itself.
- **Strict eval pass rates stayed low despite higher average scores.** — *Root cause:* Agents missed per-criterion MUST and SHOULD requirements.
- **Prompts decayed without feedback loop.** — *Root cause:* No observer or post-run learning loop to flag friction and propose patches.
- **Forge evals missed runtime execution bugs.** — *Root cause:* Evals verified specification compliance in workspace, not live runtime execution.

## How to respond

- **Replaced LLM orchestration with deterministic workflow code.** — Each phase maps to an isolated PR with one hardened prompt. Trade-off: Less flexible delegation, but more predictable sequencing.
- **Added parallel observer agent and post-run maintenance agent.** — Observer flagged wasted investigations, timeouts, and red CI runs. Trade-off: Extra agent cost and review of proposed prompt patches.
- **Added Stripe MCP plugin with planner and documentation search tools.** — Structured tools cut web searches and outdated API calls. Trade-off: Slightly higher cost per run on most models.
- **froze sandbox provider responses into immutable test contracts.** — Contracts replaced hand-written mocks and supported human PR review. Trade-off: Requires sandbox availability for providers.

## Measured outcomes and stack

- **New payment method integration timeline**: up to six months → two to six weeks *(vendor-claimed)*
- **Frontend API task duration with Claude Code**: 20 engineering days → 4 days *(vendor-claimed)*
- **Web searches per eval run with MCP plugin**: 1.26 → 0.05 *(vendor-claimed)*
- **Strict pass rate across 14 agents**: 78.1% average → 29.4% strict *(vendor-claimed)*
- **Scaffolding duration**: one week → one day *(vendor-claimed)*
- **Stack:** models=Claude Code models, Codex models | orchestration/RAG=deterministic code orchestrator, 100+ hardened prompts, shared requirements knowledge base, observer agent, Stripe MCP plugin | enterprise=Stripe monorepo, sandbox contract testing

## Playbook steps

- Interview engineer for currencies, edge cases, and business rules.
- Export a structured spec into a shared knowledge base.
- Sequence discrete steps in deterministic code.
- Assign one isolated implementation subagent per pull request.
- Run local checks and sandbox test payments in parallel with an observer agent.
- Freeze passing sandbox responses into immutable contracts.
- **Trap / anti-pattern:** Do not use an LLM as the multi-step workflow orchestrator.
- **Trap / anti-pattern:** Do not judge agents by average score alone.
- **Trap / anti-pattern:** Do not rely on workspace-only evals for runtime correctness.
- **Trap / anti-pattern:** Do not let prompts decay without an observer and post-run learning loop.
- **Ask on scoping call:** Which integration phases repeat across providers?
- **Ask on scoping call:** Which requirements must pass strictly, not on average?
- **Ask on scoping call:** Can sandbox test payments verify live state transitions?
- **Ask on scoping call:** Who reviews each step-level PR and prompt update?

## Key takeaways

- Deterministic code should sequence agents. LLMs should plan and execute bounded tasks.

- Hardened reusable prompts cut integration time sharply.

- MCP tools reduced search noise but did not close the strict pass gap.

- Human review remains the escalation gate for payment integrations.

## Evidence

**T5** — Secondary autopsy summarizing Stripe engineering posts and evals.

## Source

[Janmejai Singh Minhas](https://janmejai.in/blog/stripe-payment-method-factory-evals-autopsy/) · janmejai.in · 2026-12-02
