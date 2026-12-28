---
id: "routing-and-guardrails-after-a-705-day-of-llm-spend"
title: "Routing and Guardrails After a $705 Day of LLM Spend"
author: "ThakiCloud Engineering"
organization: "ThakiCloud"
date: "2026-06-21"
url: "https://thakicloud.com/tech-blog/en/llmops/llm-cost-routing-guardrails/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["runaway-cost-loops", "latency-cost", "model-routing-cost", "evaluation-measurement"]
software_types: ["model-routing", "llm-evaluation-harness"]
platforms_used: ["anthropic-claude", "claude-code", "slack", "github", "kubernetes"]
engagement_phases: ["discovery-scoping", "evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "A $705 single-day Anthropic bill triggered a one-month cost audit. The audit found 90.3% of $4,691 monthly cost came from Opus main-session turns. The team added explicit model routing, retro-based escalation, cron offloading, and context hygiene."
key_takeaways: ["Frequency drives cost more than unit price alone.", "Main-session model choice was the largest leak, not subagents.", "Cron offloading removes cost for non-judgment monitoring.", "Retro-based escalation has no automatic demotion and needs manual review."]
evidence_tier: "T4"
evidence_note: "Vendor tech blog with first-hand audit claims but no independent verification."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected many subagents to drive cost. Reality showed subagents already used Sonnet at 96.4% compliance, while the main session defaulted to Opus."
---

## Context

A $705 single-day Anthropic bill triggered a one-month cost audit. The audit found 90.3% of $4,691 monthly cost came from Opus main-session turns. The team added explicit model routing, retro-based escalation, cron offloading, and context hygiene.

- **Other tools mentioned:** cost_audit.py, router_audit.py, ThakiCloud Paxis, AI Platform

## What went wrong

- **Monitoring session consumed $381 in 9.4 hours and 1,145 turns.** — *Root cause:* Repeated ScheduleWakeup cycles accumulated context and ran on Opus.
- **Main session defaulted to Opus for file searches and simple Q&A.** — *Root cause:* Model parameter was omitted in Agent calls, inheriting session default.
- **cache_read was 42% of the June 1 bill.** — *Root cause:* Mega-sessions grew context, so cache_read grew linearly per turn.

## How to respond

- **Route exploration, grep, and lookups to Haiku; analysis and code to Sonnet; architecture decisions to Opus.** — Sub routing compliance reached 96.4%. Trade-off: Requires explicit model choice per task.
- **Delegate tool output over 2K tokens to a Haiku subagent that returns only a summary.** — Prevents raw content from swelling main context. Trade-off: Adds a subagent call for large outputs.
- **Move recurring monitoring to cron and invoke Claude only on anomaly or threshold.** — Monitoring cost drops to $0 when no event fires. Trade-off: Shell scripts must handle state polling.
- **Start fresh with /clear after 50 turns or 40% context use.** — Limits linear cache_read growth in mega-sessions. Trade-off: Loses prior conversation context.

## Measured outcomes and stack

- **Single-day Anthropic charges**: $705 *(vendor-claimed)*
- **Monitoring session share of day cost**: 54% *(vendor-claimed)*
- **Monthly cost from Opus main session turns**: 90.3% of $4,691 *(vendor-claimed)*
- **Sub LLM routing compliance rate**: 96.4% *(vendor-claimed)*
- **Counterfactual saving from main to Sonnet**: $3,388 headroom *(vendor-claimed)*
- **Total counterfactual reduction**: $4,691 → 80.4% reduction *(vendor-claimed)*
- **Stack:** models=Haiku, Sonnet, Opus | orchestration/RAG=Agent tool model parameter, plist EnvironmentVariables policy, cron scripts | enterprise=Slack

## Playbook steps

- Audit one month of billing by session type and model.
- Set session default to Sonnet; use Opus only for architecture decisions.
- Require explicit model parameter on every Agent call.
- Delegate outputs over 2K tokens to Haiku subagents for summary only.
- Offload recurring state checks to cron; wake Claude only on anomaly.
- Clear session after 50 turns or 40% context use.
- **Trap / anti-pattern:** Omitting the model parameter and inheriting Opus default.
- **Trap / anti-pattern:** Running monitoring loops on Opus with ScheduleWakeup.
- **Trap / anti-pattern:** Dumping raw large tool output into main context.
- **Trap / anti-pattern:** Escalating model before adding a verification step.
- **Trap / anti-pattern:** Setting quality gates too strictly from the start.
- **Ask on scoping call:** What is the current session default model and cost per turn?
- **Ask on scoping call:** Which tasks exceed 2K tokens in tool output?
- **Ask on scoping call:** Which recurring checks need model judgment versus shell polling?
- **Ask on scoping call:** What historical pass rate should set quality gate thresholds?

## Key takeaways

- Frequency drives cost more than unit price alone.

- Main-session model choice was the largest leak, not subagents.

- Cron offloading removes cost for non-judgment monitoring.

- Retro-based escalation has no automatic demotion and needs manual review.

## Evidence

**T4** — Vendor tech blog with first-hand audit claims but no independent verification.

## Source

[ThakiCloud Engineering](https://thakicloud.com/tech-blog/en/llmops/llm-cost-routing-guardrails/) · ThakiCloud · 2026-06-21
