---
id: "ai-harness-engineering-context-recovery-and-approval"
title: "AI Harness Engineering: Context, Recovery, and Approval Controls for Reliable Agents"
author: "Jas Kaur"
organization: "TeqTalk with Jas"
date: "2026-09-01"
url: "https://exa.ai/library/podcast/xb1t1gg020r/episode/qkpp3x3hj6c"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["agent-excessive-agency", "runaway-cost-loops", "production-monitoring-drift", "evaluation-measurement", "workflow-orchestration"]
software_types: ["agentic-workflow", "customer-support-automation", "code-engineering-ai", "agent-security-guardrails"]
platforms_used: ["openai", "openai-codex", "anthropic-claude", "langchain", "mcp", "claude-code", "langsmith", "llamaindex", "autogen", "docker"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "security-governance"]
summary: "The episode defines a harness as the system around a model that controls context, tools, memory, and recovery. It uses a refund agent to show how a lost confirmation can cause a duplicate refund. It also reports OpenAI Codex and Anthropic Claude approval data to show approval fatigue."
key_takeaways: ["Model quality does not replace harness controls.", "Context delivery and context management are separate problems.", "Durable state prevents duplicate side effects after failure.", "Plan approval gets more real review than repeated permission prompts."]
evidence_tier: "T5"
evidence_note: "Podcast transcript reporting second-hand OpenAI and Anthropic examples without named guest verification."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected a stronger model to make agents reliable. The episode argues reliability came from context control, durable state, retry rules, and review design around the model."
---

## Context

The episode defines a harness as the system around a model that controls context, tools, memory, and recovery. It uses a refund agent to show how a lost confirmation can cause a duplicate refund. It also reports OpenAI Codex and Anthropic Claude approval data to show approval fatigue.

- **Other tools mentioned:** Temporal, AutoGPT, ReAct

## What went wrong

- **Agent lost context and called the wrong tool during a multi-step task.** — *Root cause:* Context delivery and context management were not separated or controlled.
- **Refund agent retried after a lost confirmation and refunded a customer twice.** — *Root cause:* The system did not record committed actions or make retries idempotent.
- **Batch of 50 refunds crashed at item 37 and a blind restart would repeat prior refunds.** — *Root cause:* No checkpoint showed what already committed and where to resume.
- **Users approved most individual permission prompts without reviewing them.** — *Root cause:* Repeated low-signal approvals caused approval fatigue.

## How to respond

- **Load only the smallest high-signal context needed for the next decision.** — The episode links focused context to less diluted attention and lower cost. Trade-off: Teams must keep other data retrievable without preloading it.
- **Add checkpointing, durable state, and a resume point for long workflows.** — Durable execution can resume after a crash without repeating committed steps. Trade-off: Teams must build boring infrastructure around the model.
- **Classify failures before retrying: transient, credential, or policy violation.** — Timeouts can retry, while credential and policy failures need stop or escalation. Trade-off: Retry logic needs explicit rules instead of one default retry.
- **Present a plan for approval instead of many individual permission prompts.** — Reported plan rejection was higher than individual permission rejection. Trade-off: Plan review adds one decision point before execution.
- **Use a classifier to review actions and escalate only risky or irreversible actions.** — Anthropic shipped Auto Mode in March 2026 for this purpose. Trade-off: The classifier adds a control layer that must be tested.

## Measured outcomes and stack

- **Pull requests opened and merged in OpenAI Codex experiment**: 1,500 *(vendor-claimed)*
- **Code volume after five months**: empty repository → on the order of a million lines *(vendor-claimed)*
- **Prompt acceptance rate**: 93% → 97% *(vendor-claimed)*
- **Plan rejection rate for Claude**: 39% *(vendor-claimed)*
- **Individual permission rejection rate for Claude**: 3% *(vendor-claimed)*
- **Stack:** models=OpenAI frontier model, Anthropic Claude | orchestration/RAG=LangChain, Model Context Protocol, OpenAI Agent SDK, Temporal durable execution | enterprise=Refund and dispute systems, CI and pull request workflow

## Playbook steps

- Define what context the agent loads at start and what it loads later.
- Give the agent the smallest high-signal context for the next decision.
- Record every committed action before the agent retries.
- Checkpoint long workflows and store a resume point.
- Classify failures and set retry, stop, or escalate rules.
- Require plan approval for multi-step work.
- **Trap / anti-pattern:** Restarting a failed batch without checking committed actions.
- **Trap / anti-pattern:** Retrying a refund after a lost confirmation without idempotency.
- **Trap / anti-pattern:** Preloading all dispute history and policy text into context.
- **Trap / anti-pattern:** Asking users to approve every individual tool call.
- **Trap / anti-pattern:** Treating high approval rates as proof of safe review.
- **Ask on scoping call:** Which actions are irreversible and need human approval?
- **Ask on scoping call:** How will the system prove an action already committed?
- **Ask on scoping call:** What is the resume point after a crash?
- **Ask on scoping call:** Which failures are safe to retry?
- **Ask on scoping call:** What context is required for the next decision only?

## Key takeaways

- Model quality does not replace harness controls.

- Context delivery and context management are separate problems.

- Durable state prevents duplicate side effects after failure.

- Plan approval gets more real review than repeated permission prompts.

## Evidence

**T5** — Podcast transcript reporting second-hand OpenAI and Anthropic examples without named guest verification.

## Source

[Jas Kaur](https://exa.ai/library/podcast/xb1t1gg020r/episode/qkpp3x3hj6c) · TeqTalk with Jas · 2026-09-01 · Transcript via Exa Podcast Library
