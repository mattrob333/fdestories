---
id: "ai-agent-cost-0-90-per-run-reduced-to-0-12-with-model"
title: "AI Agent Cost $0.90 Per Run Reduced to $0.12 With Model Tiering and Budgets"
author: "Randhir Jassal"
organization: "prepstack.co.in"
date: "2026-11-29"
url: "https://prepstack.co.in/blog/ai-production-scenario-2-agent-cost-explosion"
source_type: "war-story"
industries: ["horizontal-enterprise"]
problem_types: ["runaway-cost-loops", "latency-cost", "evaluation-measurement"]
software_types: ["agentic-workflow", "model-routing", "llm-caching", "llm-evaluation-harness"]
platforms_used: ["anthropic-claude", "mcp"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "The Mattrx Insights agent cost $0.90 per run in pilot. The team found unbounded loops, growing context, and premium model use on every step. The team added model tiering, context compaction, caching, and budgets. Cost fell to $0.12 per run."
key_takeaways: ["Agent cost equals price times tokens times iterations. Manage all three.", "Provider switching alone did not fix the architecture cost.", "Model tiering held eval score near 0.92 while cutting cost.", "Budgets convert runaway loops into partial answers, not open-ended spend."]
evidence_tier: "T4"
evidence_note: "Named author on vendor blog describing a first-hand incident at Mattrx Insights."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected provider price to drive cost. The architecture drove cost instead. Switching providers alone still left cost near $0.55 per run."
---

## Context

The Mattrx Insights agent cost $0.90 per run in pilot. The team found unbounded loops, growing context, and premium model use on every step. The team added model tiering, context compaction, caching, and budgets. Cost fell to $0.12 per run.

## What went wrong

- **Unbounded agent loop with no iteration, token, or cost cap. Worst run reached 41 iterations.** — *Root cause:* Agent decided when to stop with no budget pressure.
- **Context snowball resent full history every iteration. Input grew from 4k tokens at iteration 1 to 38k at iteration 8.** — *Root cause:* Every tool output appended to history and resent without compaction or caching.
- **Premium model used for routing, glue, and summary steps.** — *Root cause:* One premium model for every step by default.
- **Tool failures retried by model in loop, re-billing full context.** — *Root cause:* No retry limit or circuit breaker on failing tool calls.
- **Raw tool output of 10-50 KB JSON per result re-billed each iteration.** — *Root cause:* No summarization or reference-based compaction of tool results.

## How to respond

- **Tier models by role: small model for routing, mid model for worker, premium only on escalation for about 9% of runs.** — Eval score moved from 0.93 to 0.92, inside noise. Trade-off: Requires escalation classification and eval gate to protect quality.
- **Compact context and cache stable system and tool prefix. Remove volatile bytes such as timestamps from prefix.** — Digests carried signal with no measurable eval change. Trade-off: Compaction needs reference escape hatch; 2% expansion rate observed.
- **Add iteration, token, and cost budgets with budgeted partial answers.** — Stopped runaway loops that previously exceeded 10 iterations in 12% of runs. Trade-off: 3% of runs end with partial answer and file a gap ticket.

## Measured outcomes and stack

- **Average cost per run**: $0.90 → $0.12 *(vendor-claimed)*
- **Daily cost at 400 runs**: $360 a day → n/a *(vendor-claimed)*
- **Worst single run**: $7+ → n/a *(vendor-claimed)*
- **Input tokens iteration 1 to 8**: 4k → 38k *(vendor-claimed)*
- **Eval score after tiering**: 0.93 → 0.92 *(vendor-claimed)*
- **Runs exceeding 10 iterations**: 12% → n/a *(vendor-claimed)*
- **Stack:** models=claude-haiku-5-5, claude-sonnet-5-5, premium model for planning escalation | orchestration/RAG=MCP layer, governed analytics APIs, prompt caching, context compaction | enterprise=analytics APIs

## Playbook steps

- Log input tokens per iteration and plot the curve.
- Build an iteration histogram and inspect p95 and worst runs.
- Tier models by role and escalate to premium only when classified complex.
- Compact tool outputs and cache a byte-stable prefix.
- Set iteration, token, and cost budgets with partial-answer fallback.
- Gate every cost change through an eval set with a hard floor.
- **Trap / anti-pattern:** Use premium model for every step by default.
- **Trap / anti-pattern:** Resend full history and raw tool JSON every iteration.
- **Trap / anti-pattern:** Let agent loop until it stops with no cap.
- **Trap / anti-pattern:** Cap max_tokens globally; output tokens were under 8% of spend.
- **Trap / anti-pattern:** Put timestamps or UUIDs in cached prefix and cause cache misses.
- **Ask on scoping call:** What is cost per run at pilot volume and at full rollout?
- **Ask on scoping call:** What share of spend is input tokens from resent history?
- **Ask on scoping call:** What is p95 iteration count and what causes long runs?
- **Ask on scoping call:** Which steps truly need the premium model?

## Key takeaways

- Agent cost equals price times tokens times iterations. Manage all three.

- Provider switching alone did not fix the architecture cost.

- Model tiering held eval score near 0.92 while cutting cost.

- Budgets convert runaway loops into partial answers, not open-ended spend.

## Evidence

**T4** — Named author on vendor blog describing a first-hand incident at Mattrx Insights.

## Source

[Randhir Jassal](https://prepstack.co.in/blog/ai-production-scenario-2-agent-cost-explosion) · prepstack.co.in · 2026-11-29
