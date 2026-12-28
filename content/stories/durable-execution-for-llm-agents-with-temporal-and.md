---
id: "durable-execution-for-llm-agents-with-temporal-and"
title: "Durable Execution for LLM Agents with Temporal and LangGraph"
author: "Satyam Kumar"
organization: "appscale.blog"
date: "2026-06-06"
url: "https://appscale.blog/en/blog/durable-execution-llm-agents-temporal-langgraph-checkpointing-2026"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["workflow-orchestration", "latency-cost", "runaway-cost-loops"]
software_types: ["agentic-workflow"]
platforms_used: ["langgraph", "postgres", "stripe", "slack", "github", "twilio", "salesforce", "aws-bedrock", "anthropic-claude", "kafka"]
engagement_phases: ["prototype-poc", "data-integration", "evaluation-hardening", "production-rollout"]
summary: "The article states that long-running LLM agents need step-level persistence, not whole-request retries. It describes Temporal and LangGraph checkpointers as production runtimes for resumable workflows. It also describes idempotency keys and resumable SSE streams to prevent duplicate tool calls."
key_takeaways: ["Persist steps, not just final results, for long-running agents.", "Idempotency keys must be stable across retries.", "Resumable streams need server-side event replay, not only backend recovery."]
evidence_tier: "T4"
evidence_note: "Named author on a vendor blog with no independent verification."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected retrying the whole request to recover failed agents. The article states that non-idempotent tool calls and stochastic LLM decisions require persisting each step before success."
---

## Context

The article states that long-running LLM agents need step-level persistence, not whole-request retries. It describes Temporal and LangGraph checkpointers as production runtimes for resumable workflows. It also describes idempotency keys and resumable SSE streams to prevent duplicate tool calls.

- **Other tools mentioned:** Temporal, AWS Step Functions, Restate, DBOS, Inngest, PostgresSaver, RedisSaver, DynamoDBSaver, SqliteSaver, AWS AgentCore Runtime

## What went wrong

- **Whole-request retry can repeat non-idempotent tool calls.** — *Root cause:* Intermediate agent state was not persisted at step level.
- **Runtime retries can create duplicate external side effects.** — *Root cause:* Activities lacked stable idempotency keys derived from workflow and step IDs.
- **User streams break on proxy, network, or pod failures.** — *Root cause:* SSE connections had no server-side replay buffer or resume token.

## How to respond

- **Persist every agent step before declaring success and replay deterministically on recovery.** — Execution resumes from the last persisted step instead of restarting. Trade-off: Checkpoint storage adds cost and latency.
- **Derive idempotency keys from workflow_id and step_id for LLM and tool activities.** — Upstream systems can deduplicate retries of the same logical call. Trade-off: Internal APIs may need a request_id table and duplicate-result handling.
- **Use EventSource Last-Event-ID with a server-side replay buffer for SSE.** — Clients resume from the last received sequence number after reconnect. Trade-off: The server must retain recent events for replay.
- **Use LangGraph interrupt() to pause for human approval and resume with Command(resume=value).** — The graph can resume hours later on a different pod without in-memory state. Trade-off: Approval state must persist in the checkpointer.

## Measured outcomes and stack

- **Durable execution cost overhead**: 5-20% *(vendor-claimed)*
- **Stack:** models=n/a | orchestration/RAG=LangGraph, Temporal, AWS Step Functions, Restate, DBOS, Inngest | enterprise=Stripe, Slack, GitHub, Twilio, Salesforce

## Playbook steps

- Choose a durable runtime such as Temporal or a LangGraph checkpointer.
- Make workflow code deterministic and isolate side effects in activities.
- Derive stable idempotency keys from workflow_id and step_id.
- Persist checkpoints before declaring each step successful.
- Add Last-Event-ID and a replay buffer to SSE endpoints.
- Use interrupt() for human approval gates that may pause for hours or days.
- **Trap / anti-pattern:** Retrying the whole agent run after a failure.
- **Trap / anti-pattern:** Generating a new uuid4() idempotency key inside each activity retry.
- **Trap / anti-pattern:** Treating LLM calls and tool calls as one side effect.
- **Trap / anti-pattern:** Skipping idempotency on internal tool endpoints.
- **Ask on scoping call:** Which tool calls are non-idempotent and can duplicate charges or messages?
- **Ask on scoping call:** How long can workflows run before a host, GPU node, or proxy failure?
- **Ask on scoping call:** Which steps require human approval before an irreversible action?
- **Ask on scoping call:** Can each external API accept a stable idempotency key?

## Key takeaways

- Persist steps, not just final results, for long-running agents.

- Idempotency keys must be stable across retries.

- Resumable streams need server-side event replay, not only backend recovery.

## Evidence

**T4** — Named author on a vendor blog with no independent verification.

## Source

[Satyam Kumar](https://appscale.blog/en/blog/durable-execution-llm-agents-temporal-langgraph-checkpointing-2026) · appscale.blog · 2026-06-06
