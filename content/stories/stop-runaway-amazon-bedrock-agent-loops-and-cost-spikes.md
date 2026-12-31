---
id: "stop-runaway-amazon-bedrock-agent-loops-and-cost-spikes"
title: "Stop Runaway Amazon Bedrock Agent Loops and Cost Spikes"
author: "Binod Prasad Joshi"
organization: "AWS"
date: "2026-06-26"
url: "https://builder.aws.com/content/3FemiD2KFjeKbKBfOuXWze0ILIF/woke-up-to-a-dollar10000-aws-bill-how-to-stop-runaway-amazon-bedrock-agent-loops-before-they-drain-your-wallet"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["runaway-cost-loops", "production-monitoring-drift", "latency-cost"]
software_types: ["agentic-workflow", "agent-security-guardrails"]
platforms_used: ["aws-bedrock-agentcore", "aws-bedrock", "anthropic-claude", "slack"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "security-governance", "production-rollout"]
summary: "An AWS community engineering guide with illustrative scenarios showing how autonomous Bedrock agents retry failed tool calls and keep running after users disconnect, adding external turn limits, token budgets, timeouts, alarms, and human approval."
key_takeaways: ["Failed tool calls can become self-sustaining reasoning loops.", "Context inflation compounds token cost on every retry.", "Guardrails must sit outside the LLM execution layer.", "Monitoring must track invocations, tokens, repeats, and session length."]
evidence_tier: "T4"
evidence_note: "AWS community builder engineering guide with illustrative scenarios rather than a verified production incident."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected a failed tool call to stop execution like a normal application error. Instead, the agent reasoned about the failure and retried, creating a costly multi-turn loop."
---

## Context

Autonomous Bedrock agents can retry failed tool calls and keep running after users disconnect. Each retry adds history and token cost. The guide adds external turn limits, token budgets, timeouts, alarms, and human approval.



- **Other tools mentioned:** Amazon CloudWatch, AWS Budgets, AWS Cost Explorer, Python

## What went wrong

- **Agent retried malformed tool responses instead of stopping.** — *Root cause:* The LLM treated a failed tool call as a reasoning problem and reformulated the request.
- **Context window grew with every failed iteration.** — *Root cause:* Previous steps, outputs, and errors were carried forward into short-term memory.
- **Sessions continued after the user closed the browser.** — *Root cause:* Background planning continued until a platform timeout.

## How they fixed it

- **Wrap agent invocation in a runtime monitor with max turns and max session budget in USD.** — The supervisor terminates execution outside the LLM when a threshold is crossed. Trade-off: Hard caps can stop legitimate long tasks.
- **Set tool timeouts, retry limits, and low idle session timeouts.** — Each external call and session gets a bounded execution window. Trade-off: Tight limits may require task redesign.
- **Add CloudWatch alarms, AWS Budgets alerts, and cost anomaly detection.** — Spikes in invocations, tokens, and repeated calls surface before the bill grows. Trade-off: Requires metric and tag setup before rollout.
- **Require human approval before expensive or irreversible actions.** — Prevents repeated costly execution without oversight. Trade-off: Adds manual delay to high-cost workflows.

## Measured outcomes and stack

- **Stack:** models=n/a | orchestration/RAG=Amazon Bedrock AgentCore, GuardedAgentRuntime supervisor wrapper | enterprise=External ERP API, Legacy vendor PDF processing

## Playbook steps

- Set a hard maximum turn count per user prompt.
- Set a hard token and USD budget per session.
- Enforce tool timeouts and strict retry limits.
- Configure a low idle runtime session timeout.
- Alert on Bedrock invocation spikes and repeated tool calls.
- Enable AWS Budgets alerts by project tag.
- **Trap / anti-pattern:** Trusting an autonomous agent to monitor its own loops.
- **Trap / anti-pattern:** Enforcing budget limits inside the LLM execution layer.
- **Trap / anti-pattern:** Using fixed retry logic as the only control for reasoning agents.
- **Trap / anti-pattern:** Leaving sessions open after the user disconnects.
- **Ask on scoping call:** What is the maximum safe turn count and token budget per prompt?
- **Ask on scoping call:** Which tool calls are expensive or irreversible?
- **Ask on scoping call:** What idle timeout should end a session?
- **Ask on scoping call:** Which CloudWatch metrics and budget thresholds trigger alerts?

## Key takeaways

- Failed tool calls can become self-sustaining reasoning loops.

- Context inflation compounds token cost on every retry.

- Guardrails must sit outside the LLM execution layer.

- Monitoring must track invocations, tokens, repeats, and session length.

## Evidence

**T4** — AWS community builder engineering guide with illustrative scenarios rather than a verified production incident.

## Source

[Binod Prasad Joshi](https://builder.aws.com/content/3FemiD2KFjeKbKBfOuXWze0ILIF/woke-up-to-a-dollar10000-aws-bill-how-to-stop-runaway-amazon-bedrock-agent-loops-before-they-drain-your-wallet) · AWS · 2026-06-26
