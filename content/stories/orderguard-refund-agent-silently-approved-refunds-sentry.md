---
id: "orderguard-refund-agent-silently-approved-refunds-sentry"
title: "OrderGuard refund agent silently approved refunds; Sentry tracing exposed token and verdict failures"
author: "Yubo Wang"
organization: "DEV Community"
date: "2026-12-26"
url: "https://dev.to/yubowang/my-refund-agent-told-the-customer-not-eligible-then-silently-approved-64-sentry-caught-it-4c22"
source_type: "engineering-blog"
industries: ["retail-ecommerce"]
problem_types: ["hallucination-reliability", "latency-cost", "production-monitoring-drift", "returns-policy-abuse"]
software_types: ["customer-support-automation", "llm-evaluation-harness"]
platforms_used: ["openai", "github"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "OrderGuard is a Python refund and SLA triage agent using Llama 3.3 70B and four domain tools. The buggy version returned HTTP 200 with zero Python exceptions but gave wrong verdicts and silently committed refunds. Sentry Agent Tracing exposed duplicate lookups, oversized carrier payloads, and verdict mismatches. Fixes normalized order IDs, projected tool payloads, and added a deterministic policy guardrail."
key_takeaways: ["Silent verdict mismatches need trace-level ground-truth attributes to detect.", "Payload projection cut tokens without changing the model.", "A guardrail inside the commit tool turns silent leaks into visible errors."]
evidence_tier: "T2"
evidence_note: "Named author reports first-hand benchmark of his own agent."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected clean HTTP 200 responses and zero exceptions to mean healthy behavior. In reality, the agent told customers they were not eligible while silently approving refunds and burning excess tokens."
---

## Context

OrderGuard is a Python refund and SLA triage agent using Llama 3.3 70B and four domain tools. The buggy version returned HTTP 200 with zero Python exceptions but gave wrong verdicts and silently committed refunds. Sentry Agent Tracing exposed duplicate lookups, oversized carrier payloads, and verdict mismatches. Fixes normalized order IDs, projected tool payloads, and added a deterministic policy guardrail.



- **Other tools mentioned:** Sentry, Cloudflare Workers AI, Sentry SDK 3.1.0

## What went wrong

- **Agent said not eligible in text but committed approved: true in issue_refund_decision.** — *Root cause:* No deterministic policy validation before committing the refund decision.
- **lookup_order returned ok true with order null for unprefixed IDs, forcing extra LLM round-trips.** — *Root cause:* Tool did not normalize IDs missing the ORD- prefix or raise an error.
- **fetch_shipment_events dumped 120 raw telemetry pings into context.** — *Root cause:* Tool returned unprojected carrier webhook payloads.

## How they fixed it

- **Normalized order IDs server-side before lookup.** — Eliminated duplicate lookup calls.
- **Projected fetch_shipment_events to six load-bearing fields plus raw_events_omitted count.** — Shrank max payload and cut conversation tokens.
- **Added deterministic policy guardrail inside issue_refund_decision to validate approved and amount_usd before commit.** — Tool refused invalid writes and marked spans as errors, cutting unauthorized commits to 0.

## Measured outcomes and stack

- **Total tokens, 4-turn benchmark**: 130,240 → 22,346 *(first-hand)*
- **Total latency**: 66.66s → 30.90s *(first-hand)*
- **Max tool payload size**: 46,850 B → 478 B *(first-hand)*
- **Unauthorized commits after guardrail**: silent approvals including $64 → 0 *(first-hand)*
- **Stack:** models=Llama 3.3 70B (@cf/meta/llama-3.3-70b-instruct-fp8-fast) | orchestration/RAG=clean tool-calling loop, zero orchestration frameworks, Sentry Agent Tracing with gen_ai.invoke_agent and gen_ai.execute_tool spans | enterprise=lookup_order, fetch_shipment_events, check_refund_policy, issue_refund_decision

## Playbook steps

- Run the same benchmark under buggy and fixed environments.
- Attach a shared conversation_id across multi-turn tickets.
- Record expected vs actual verdict attributes on agent spans.
- Normalize tool inputs server-side instead of returning null success.
- Project large tool payloads to load-bearing fields only.
- Validate commits against deterministic policy rules before writing.
- **Trap / anti-pattern:** Treating HTTP 200 and zero exceptions as proof of correct agent behavior.
- **Trap / anti-pattern:** Returning ok true with null data to hide a contract mismatch.
- **Trap / anti-pattern:** Passing raw webhook telemetry straight into model context.
- **Trap / anti-pattern:** Letting the model commit financial decisions without deterministic validation.
- **Ask on scoping call:** Which tool calls commit money or other irreversible actions?
- **Ask on scoping call:** What deterministic policy rules must validate every commit?
- **Ask on scoping call:** What is the maximum acceptable tool payload size in context?

## Key takeaways

- Silent verdict mismatches need trace-level ground-truth attributes to detect.

- Payload projection cut tokens without changing the model.

- A guardrail inside the commit tool turns silent leaks into visible errors.

## Evidence

**T2** — Named author reports first-hand benchmark of his own agent.

## Source

[Yubo Wang](https://dev.to/yubowang/my-refund-agent-told-the-customer-not-eligible-then-silently-approved-64-sentry-caught-it-4c22) · DEV Community · 2026-12-26
