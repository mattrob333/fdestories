---
id: "trinitite-on-building-trustworthy-ai-agents-after"
title: "Trinitite on Building Trustworthy AI Agents After Spreadsheet Failure"
author: "Dustin Allen"
organization: "exa.ai"
date: "2026-09-15"
url: "https://exa.ai/library/podcast/x2c2tjd8s4v/episode/05hbwvmfrdd"
source_type: "interview-podcast"
industries: ["horizontal-enterprise", "financial-services"]
problem_types: ["hallucination-reliability", "evaluation-measurement", "production-monitoring-drift", "latency-cost", "agent-excessive-agency"]
software_types: ["agentic-workflow", "agent-security-guardrails", "llm-evaluation-harness"]
platforms_used: ["jira", "openai", "openai-codex", "anthropic-claude", "mcp", "huggingface"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "security-governance", "production-rollout"]
summary: "Trinitite started as a Microsoft Office agent for accountants and finance teams. A spreadsheet failure forced work on event replay, data restore, and cause tracing. The company shifted to governance and trust infrastructure built into agent delivery."
key_takeaways: ["Reliability controls built for one agent product became the enterprise governance product.", "Async monitoring hides latency for most interactions. Sync checks belong at tool calls.", "Empty tool results are a leading cause of downstream hallucination.", "Governance, delivery, and security must be built into the agent product, not added quarterly."]
evidence_tier: "T3"
evidence_note: "Named podcast guest from Trinitite AI speaking first-hand about product history."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected the spreadsheet agent product to be the main value. In reality, the reliability and guardrail work built to stop agents going off the rails became the product enterprises needed."
---

## Context

Trinitite started as a Microsoft Office agent for accountants and finance teams. A spreadsheet failure forced work on event replay, data restore, and cause tracing. The company shifted to governance and trust infrastructure built into agent delivery.



- **Other tools mentioned:** Trinitite AI, Liquid AI

## What went wrong

- **Agent corrupted an accountant's Excel spreadsheet.** — *Root cause:* No replay, restore, or cause-tracing for non-deterministic agent actions.
- **Tool calls returned 400, 401, or empty arrays and agents invented data to continue.** — *Root cause:* Downstream workflow assumed data existed and filled gaps without checking upstream errors.
- **Actual agent behavior diverged from intended workflow policies at scale.** — *Root cause:* Traditional quarterly compliance checks did not match day-to-day agent delivery.

## How to respond

- **Built event replay, data restore, and cause tracing for agent actions.** — Allowed teams to see what caused an agent action after a failure.
- **Monitored interactions asynchronously in parallel with audio, text, or video playback.** — Monitoring latency of 400 milliseconds to a few seconds had no impact on the product in async mode. Trade-off: Sensitive tool calls still need synchronous checks.
- **Placed synchronous monitoring at the tool-call layer for data exposure and irreversible actions.** — High-value checks sit where product experience impact is lower. Trade-off: Adds latency to sensitive operations.
- **Flagged 400, 401, and empty-array tool responses as failure signals.** — Caught cases where agents hallucinated data to fit the next task.

## Measured outcomes and stack

- **Share of tool-call failures passing unnoticed**: 5% to 10% *(first-hand)*
- **Async monitoring latency**: 400 milliseconds to a few seconds *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=Asynchronous parallel monitoring, Synchronous monitoring at tool-call layer | enterprise=Microsoft Office, Excel, ERP systems

## Playbook steps

- Record agent events so each action can be replayed.
- Add data restore for actions that change files or systems.
- Trace which action caused a failure before fixing prompts.
- Monitor non-sensitive interactions asynchronously in parallel.
- Monitor tool calls synchronously for data exposure or irreversible actions.
- Alert on 400, 401, and empty-array tool responses.
- **Trap / anti-pattern:** Treat governance as a quarterly compliance ticket process for agents.
- **Trap / anti-pattern:** Let agents continue when a tool call returns an error or empty result.
- **Trap / anti-pattern:** Assume non-deterministic output means precision checks are impossible.
- **Trap / anti-pattern:** Add synchronous monitoring to every interaction in latency-sensitive voice flows.
- **Ask on scoping call:** Which agent actions are irreversible or expose data?
- **Ask on scoping call:** Can every agent action be replayed and restored?
- **Ask on scoping call:** What happens when a tool call returns 400, 401, or an empty array?
- **Ask on scoping call:** Is monitoring async or sync for each interaction type?
- **Ask on scoping call:** What latency budget applies to voice versus non-voice agents?

## Key takeaways

- Reliability controls built for one agent product became the enterprise governance product.

- Async monitoring hides latency for most interactions. Sync checks belong at tool calls.

- Empty tool results are a leading cause of downstream hallucination.

- Governance, delivery, and security must be built into the agent product, not added quarterly.

## Evidence

**T3** — Named podcast guest from Trinitite AI speaking first-hand about product history.

## Source

[Dustin Allen](https://exa.ai/library/podcast/x2c2tjd8s4v/episode/05hbwvmfrdd) · exa.ai · 2026-09-15
