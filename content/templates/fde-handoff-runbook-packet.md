---
id: "fde-handoff-runbook-packet"
title: "FDE Handoff Runbook & Day-2 Ownership Packet"
phase: "rollout-handoff"
phase_label: "Phase 4 · Rollout & handoff"
order: 10
audience: "Internal system owner, on-call eng, ops SME, FDE"
when_to_use: "Begin filling in Week 2; complete before FDE rolls off"
summary: "Transfers real operational ownership with a named roster, CI prompt/model release procedure, drift alerts, a customer-led recovery drill, and 30/60/90-day reviews."
prevents: "Silent accuracy rot after model updates, orphaned tribal knowledge, and dependence on external FDEs for basic fixes."
legal_notice: false
ai_prompt: "Fetch https://fdestories.com/templates/fde-handoff-runbook-packet.md. Turn the system details, repo structure, and alert thresholds I paste below into a clean Day-2 handoff runbook an internal engineer can follow at 2 AM."
download_extras: []
date: "2026-12-28"
---

## The handoff rule

The FDE's job is to become unnecessary. Do not mark an engagement complete until **the customer team runs one real release and one rollback drill while the FDE watches silently**.

> **Why this matters:** Embedded teams create expensive dependency when capability never transfers to the client. See [OpenAI FDE operating values: exist first, then scale; replace yourself](/stories/x-colintjarvis-2098453659478581300) and [OpenAI FDE lesson: make the next customer able to solve it without you](/stories/x-colintjarvis-2113264496512762130).

## 1. Day-2 ownership roster

| Responsibility | Primary owner | Backup owner | Channel / pager | Review cadence |
| --- | --- | --- | --- | --- |
| System & repo owner | `[Name]` | `[Name]` | `[#ops-ai]` | Weekly |
| On-call / incident response | `[Rotation name]` | `[Manager]` | `[Pager]` | Real-time |
| Golden eval & policy SME | `[Name]` | `[Name]` | `[#ops-ai]` | Biweekly |
| Cost & API key owner | `[Name]` | `[FinOps]` | `[Billing alert]` | Monthly |
| Executive sponsor | `[Name]` | `[VP]` | `[Email]` | Quarterly |

## 2. Architecture & asset inventory

| Asset | Location / URL | Secret / config name | Notes |
| --- | --- | --- | --- |
| Application repository | `[Repo URL]` | `[Env group]` | Branch protection enabled |
| Prompts & system instructions | `[Path in repo]` | `[Versioned tag]` | Never edit live outside git |
| Golden eval dataset + CI job | `[Path / workflow URL]` | `[CI runner]` | Runs on every PR & model bump |
| Retrieval index / ingestion job | `[Pipeline / scheduler URL]` | `[Service acct]` | Effective-date filter enforced |
| Dashboards & spend alerts | `[Dashboard URL]` | `[Alert rule IDs]` | Tracks cost, latency, overrides |
| Kill switch / rollback flag | `[Flag console URL]` | `[Flag key]` | Disables L3/writes in `< 2 min` |

## 3. Release procedure (prompts, rules & model upgrades)

Every prompt change, model version bump, chunking tweak, or tool-schema update follows the same five steps:

1. Open a PR changing **one** variable at a time (prompt, retrieval, or model—never all three at once).
2. Run the automated golden eval suite (`>= 30` real cases across all 6 trap buckets) in CI.
3. Have `[Ops SME]` inspect every newly failing case and confirm no regression on ACL, policy, or tool-call assertions.
4. Roll out behind a feature flag (`10%` → `50%` → `100%`) while watching override rate and latency p95.
5. Tag the release commit so rollback takes one command.

## 4. Drift & silent-failure monitoring

Never rely on HTTP 200 uptime alone—AI systems fail quietly while appearing "green."

| Signal | Normal baseline | Alert threshold | First check |
| --- | --- | --- | --- |
| Operator override / edit rate | `[e.g., 10%]` | `[> 18% over 48h]` | Sample 10 overridden cases |
| Exception / escalation rate | `[e.g., 12%]` | `[+50% vs. 30d avg]` | Check upstream policy / doc changes |
| Index / source freshness age | `[< 4h]` | `[> 24h stale]` | Inspect ingestion cron & auth token |
| Daily LLM spend | `[$__/day]` | `[> 1.5× rolling 7d]` | Check loop count / prompt length |
| Eval pass rate (nightly/weekly) | `[>= 92%]` | `[< 88% or 1 critical fail]` | Diff model version & retrieved docs |

> **Why this matters:** Real-world validation frequently diverges from launch benchmarks as workflows and populations shift—and sanity checks must be audited to make sure they can actually catch failures. See [Michigan Medicine found gaps in Epic's sepsis predictions](/stories/epic-sepsis-model-falls-validation), [When evals saturate, inspect traces and add new evals](/stories/x-eugeneyan-1964103249230774682), and [Controller's month-end close skills: teach AI what wrong looks like](/stories/x-booksandbotsai-2109816158727619040).

## 5. Live customer-led recovery drill (sign-off required)

Record date and participant for each drill **executed by the internal team**:

- `[ ]` **Drill A — Kill switch:** Toggle system to manual fallback and verify traffic drains (`Date: ______ · By: ______ · Time: ____ sec`).
- `[ ]` **Drill B — Prompt / model rollback:** Revert one intentional test commit via CI and verify green eval run (`Date: ______ · By: ______`).
- `[ ]` **Drill C — Rotate API key / revoke access:** Rotate a non-prod credential without downtime (`Date: ______ · By: ______`).
- `[ ]` **Drill D — Add a new golden case:** Convert one real error report into a regression test in CI (`Date: ______ · By: ______`).

## 6. 30 / 60 / 90-day review cadence

- **Day 30:** Audit override reasons, spend vs. budget, and top 3 missing policy/edge cases; add 10 new real cases to the golden set.
- **Day 60:** Check upstream model deprecation dates, test cheaper/faster model routing on routine cases, prune unused tools/prompts.
- **Day 90:** Re-measure against the original Pilot Charter baseline (time, errors, cost/case) and decide: expand, stabilize, or retire.

## 7. Handoff acceptance

- **Internal owner accepts Day-2 responsibility:** `[Name]` · `[Date]`
- **Outgoing FDE sign-off:** `[Name]` · `[Date]`
