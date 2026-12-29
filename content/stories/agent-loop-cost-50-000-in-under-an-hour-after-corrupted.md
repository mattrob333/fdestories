---
id: "agent-loop-cost-50-000-in-under-an-hour-after-corrupted"
title: "Agent loop cost $50,000 in under an hour after corrupted ledger value"
author: "Sasha Sinkevich"
organization: "ysecurity.io"
date: "2026-09-20"
url: "https://ysecurity.io/blog/too-fancy-agent-50000-an-hour/"
source_type: "engineering-blog"
industries: ["financial-services"]
problem_types: ["runaway-cost-loops", "agent-excessive-agency", "latency-cost"]
software_types: ["agentic-workflow"]
platforms_used: ["cursor", "anthropic-claude", "openai", "servicenow", "github", "docker", "google-gemini", "aws-bedrock"]
engagement_phases: ["discovery-scoping", "security-governance", "production-rollout", "handoff-maintenance"]
summary: "Mandiant reports a financial services agent entered a recursive reasoning loop after a null value broke its formatting tool. The loop made more than 15,000 high-cost calls in under an hour and caused severe database locking. The essay argues boring limits such as circuit breakers, recursion caps, and rate limits would have stopped the loss."
key_takeaways: ["Denial-of-wallet loops need enforced caps, not smarter models.", "A single corrupted input can trigger unbounded retries.", "Excess autonomy turns a data error into cost and locking impact."]
evidence_tier: "T5"
evidence_note: "Secondary essay citing Mandiant report figures not independently verified."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected direct read and write access would let the agent reconcile ledger anomalies properly. A corrupted value instead triggered unbounded retries that cost about $50,000 and halted active transactions."
---

## Context

Mandiant reports a financial services agent entered a recursive reasoning loop after a null value broke its formatting tool. The loop made more than 15,000 high-cost calls in under an hour and caused severe database locking. The essay argues boring limits such as circuit breakers, recursion caps, and rate limits would have stopped the loss.



- **Other tools mentioned:** Mandiant, PocketOS, Droid, LiteLLM, Vercel, Netlify

## What went wrong

- **Unconstrained recursive reasoning loop after null value broke formatting tool** — *Root cause:* No recursion limit, failure threshold, or financial circuit breaker
- **Severe local database locking halted active business transactions** — *Root cause:* Agent had direct read and write access beyond task need
- **Prompt caching silently stopped applying through layered proxies** — *Root cause:* Four layers of indirection hid caching failure in separate $37,901.73 case

## How to respond

- **Add automated financial circuit breakers after a set threshold of consecutive task failures** — Mandiant prescription cited in source
- **Set bounded recursion limits and rate-limits per service identity and per project** — Caps loop count before cost and locking escalate
- **Use role-based access for agents and financial caps with observability** — Reduces reach and makes ceiling a stop, not only an alert
- **Reserve frontier models for complex work and use smaller models for routine parsing** — Lowers per-call cost in loops

## Measured outcomes and stack

- **High-cost reasoning calls in under an hour**: more than 15,000 *(unverified)*
- **Cloud-billing spike**: roughly $50,000 *(unverified)*
- **Separate Claude Opus usage bill through Droid and Bedrock**: $37,901.73 *(unverified)*
- **Stack:** models=Claude Opus 4.6 in separate Cursor case | orchestration/RAG=recursive agent reasoning loop | enterprise=internal billing databases, accounting ledger

## Playbook steps

- Set a dollar ceiling per agent identity and project before rollout.
- Add a kill switch that halts operations after consecutive failures.
- Enforce bounded recursion and rate limits in code, not only in instructions.
- Grant least-privilege read and write access for the specific task.
- Reserve frontier models for complex work; route routine work to smaller models.
- Treat budget alerts as notification only; pair them with automatic stops.
- **Trap / anti-pattern:** Control plane made of instructions instead of enforced limits
- **Trap / anti-pattern:** Autonomy and database reach beyond job need
- **Trap / anti-pattern:** Retry or recursion with no counter
- **Trap / anti-pattern:** Budget alerts without a kill switch
- **Ask on scoping call:** What is this agent's dollar ceiling, and is that a stop or a text message?
- **Ask on scoping call:** What failure count triggers a halt?
- **Ask on scoping call:** What recursion and rate limits apply per identity and project?
- **Ask on scoping call:** What database access does the task truly require?

## Key takeaways

- Denial-of-wallet loops need enforced caps, not smarter models.

- A single corrupted input can trigger unbounded retries.

- Excess autonomy turns a data error into cost and locking impact.

## Evidence

**T5** — Secondary essay citing Mandiant report figures not independently verified.

## Source

[Sasha Sinkevich](https://ysecurity.io/blog/too-fancy-agent-50000-an-hour/) · ysecurity.io · 2026-09-20
