---
id: "temporal-durable-execution-for-long-running-ai-agents"
title: "Temporal Durable Execution for Long-Running AI Agents"
author: "Maxim Fateev"
organization: "Software Engineering Daily"
date: "2026-11-26"
url: "https://exa.ai/library/podcast/07kcpqlzvq9/episode/5cqkqt1jtnt"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["workflow-orchestration", "agent-excessive-agency", "security-compliance-rbac"]
software_types: ["agentic-workflow", "agent-security-guardrails"]
platforms_used: ["mcp", "openai", "openai-codex", "langchain", "deepgram", "github", "postgres", "kafka", "notion-ai"]
engagement_phases: ["discovery-scoping", "prototype-poc", "production-rollout"]
summary: "Temporal preserves full execution state so workflows survive crashes and resume at the same step. Developers write normal sequential code instead of custom retries, timeouts, and checkpointing. The model fits long-running agent loops and tools that take real action."
key_takeaways: ["Durable execution abstracts retries, timeouts, and checkpointing for long-running workflows.", "Agents that act on the world need session durability, not just read-only responses.", "Execution-layer guardrails are needed because generated code bypasses harness controls."]
evidence_tier: "T3"
evidence_note: "Named podcast guest, Temporal co-founder, speaking first-hand."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected durable execution to be a simple replay feature they could build in a day. In practice, production use required a high-scale distributed backend with high availability."
---

## Context

Temporal preserves full execution state so workflows survive crashes and resume at the same step. Developers write normal sequential code instead of custom retries, timeouts, and checkpointing. The model fits long-running agent loops and tools that take real action.



- **Other tools mentioned:** Temporal

## What went wrong

- **Long-running processes crash, stall, or drop connections across distributed systems.** — *Root cause:* Custom retries, timeouts, and checkpointing are brittle and hard to maintain at scale.
- **Agents that take real action can lose session state mid-execution.** — *Root cause:* Agent loops and long-running tools need durability beyond a single process run.
- **Agent-generated code bypasses normal guardrails.** — *Root cause:* Generated code does not use MCP gateways or harness-specific controls.

## How to respond

- **Write workflows as straightforward sequences and let Temporal preserve state underneath.** — Code resumes in exactly the same state after a crash, including waiting on the same API call. Trade-off: Requires adopting a durable execution platform instead of custom plumbing.
- **Use Temporal execution model to apply guardrails to agent-generated code.** — Execution is controlled centrally rather than relying only on sandboxing or static validation. Trade-off: Guardrail design is still being explored for company-wide use.

## Measured outcomes and stack

- **Stack:** models=n/a | orchestration/RAG=Temporal durable execution | enterprise=n/a

## Playbook steps

- Write agent workflows as normal sequential functions.
- Let the platform preserve state across crashes and long waits.
- Remove custom retry, timeout, and checkpoint code where the platform handles it.
- Add guardrails at the execution layer for agent-generated code.
- Test resume behavior after process crashes and delayed API replies.
- **Trap / anti-pattern:** Building a demo replay feature and assuming it handles production scale and availability.
- **Trap / anti-pattern:** Relying only on sandboxing or static validation for agent-generated code.
- **Trap / anti-pattern:** Assuming MCP gateways cover all generated code paths.
- **Ask on scoping call:** Which agent steps take real action and cannot be safely repeated?
- **Ask on scoping call:** How long can tools or API calls block before state must survive?
- **Ask on scoping call:** Where will guardrails run for agent-generated code?

## Key takeaways

- Durable execution abstracts retries, timeouts, and checkpointing for long-running workflows.

- Agents that act on the world need session durability, not just read-only responses.

- Execution-layer guardrails are needed because generated code bypasses harness controls.

## Evidence

**T3** — Named podcast guest, Temporal co-founder, speaking first-hand.

## Source

[Maxim Fateev](https://exa.ai/library/podcast/07kcpqlzvq9/episode/5cqkqt1jtnt) · Software Engineering Daily · 2026-11-26
