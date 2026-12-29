---
id: "production-readiness-checklist"
title: "Production Readiness & Shadow-to-Live Checklist"
phase: "rollout-handoff"
phase_label: "Phase 4 · Rollout & handoff"
order: 9
audience: "Platform lead, SRE, ops lead, FDE"
when_to_use: "48–72 hours before enabling real users"
summary: "Verifies end-to-end user-perceived latency, cost-per-case budgets, degradation fallbacks, duplicate-retry safety, and shadow-mode exception rates."
prevents: "Misleading latency dashboards, surprise inference bills, cascading outages, and low touchless-processing rates."
legal_notice: false
ai_prompt: "Fetch https://fdestories.com/templates/production-readiness-checklist.md. Score my launch plan below against every section and produce a Go / Hold checklist listing the top 5 gaps to close before go-live."
download_extras: []
date: "2026-12-28"
---

## Launch gate overview

- **System:** `[Name]` · **Release SHA / tag:** `[vX.Y / commit]`
- **Target rollout stage:** `[L1 Shadow -> L2 Drafts / L3 Bounded]`
- **Go-live window:** `[YYYY-MM-DD HH:MM TZ]`
- **On-call owner during launch week:** `[Name, contact]`

## 1. Shadow-mode proof

- `[ ]` Ran on at least `[e.g., 200 real requests or 10 business days]` of representative traffic.
- `[ ]` Measured **both** happy-path accuracy and exception/override rate (not just overall average).
- `[ ]` Verified high-severity misses (false negatives) were reviewed by an Ops SME.
- `[ ]` Tested historical/replay cases representing past outages or peak load.

> **Why this matters:** High exception rates silently cap automation gains, and replaying real incidents uncovers weaknesses toy benchmarks miss. See [How Asurion found the invoices that needed a person](/stories/asurion-dynamics-ap-copilot-studio) and [How Datadog replays an outage for an investigation agent](/stories/datadog-bits-ai-eval-platform).

## 2. Latency & cost budget (measured end-to-end)

Measure what the **user actually waits for** (first useful response and full completion), never an isolated internal event timestamp.

| Metric | Target budget | Shadow p50 / p95 | Hard alarm | Action on breach |
| --- | --- | --- | --- | --- |
| User-perceived response latency | `[e.g., <= 1.2s p50, <= 3.0s p95]` | `[Measured]` | `[Alert threshold]` | `[Drop extra router / simplify prompt]` |
| Cost per handled case | `[$__ / case]` | `[Measured]` | `[$__ / case]` | `[Enable caching / model routing]` |
| Daily total LLM spend | `[$__ / day]` | `[Measured]` | `[80% warn / 100% cap]` | `[Throttle to fallback / page on-call]` |
| Tokens per turn (input / output) | `[Limit]` | `[Measured]` | `[Alert threshold]` | `[Trim context window / cap steps]` |

> **Why this matters:** Misplaced timers hide multi-second user waits, and routing every easy query to a frontier model burns budget unnecessarily. See [Voice agent reply gap cut from 2.1s to 900ms](/stories/x-moeidsaleem-2124865561406427476), [RouteLLM tested which requests need a stronger model](/stories/lmsys-routellm-routing), and [Routing and Guardrails After a $705 Day of LLM Spend](/stories/routing-and-guardrails-after-a-705-day-of-llm-spend).

## 3. Failure & degradation drills (run live in staging)

| Drill | Trigger simulated | Expected safe behavior | Verified? |
| --- | --- | --- | :---: |
| LLM API 5xx / timeout | Force 10s delay or 503 | Falls back to queue/human form; zero hang or stack trace | `[ ]` |
| Retrieval index unreachable | Kill DB/search connection | Refuses to answer from memory; shows safe retry message | `[ ]` |
| Duplicate webhook / retry | Replay identical event twice | Idempotency key prevents duplicate write / ticket / email | `[ ]` |
| Spend cap hit | Lower staging cap below 1 run | Returns graceful degradation + fires alert immediately | `[ ]` |
| Bad prompt / regression deploy | Roll back to previous SHA | Reverts in `< 5 min` via CI or feature flag | `[ ]` |

## 4. Telemetry & operator visibility

- `[ ]` Every response stores `request_id`, `model_version`, `prompt_version`, `retrieved_doc_ids`, `latency_ms`, `tokens`, and `cost_usd`.
- `[ ]` Operators have a one-click **thumbs down / flag error / override reason** control wired into triage.
- `[ ]` Citations link directly to the authoritative record version (and page/line where applicable).
- `[ ]` Dashboards track **index freshness age** and **override rate trend**, not just uptime.

## 5. Go / Hold decision

- **Decision:** `[ ] GO — proceed with phased rollout (10% -> 50% -> 100%)` · `[ ] HOLD — resolve listed blockers`
- **Blockers (if Hold):** `[List + owners]`
- **Signed:** `[Platform Lead]` · `[Ops Lead]` · `[FDE]` · `[Date]`
