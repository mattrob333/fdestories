---
id: "cisco-outshift-agent-costs"
title: "Why cheaper tokens can still mean a larger bill"
author: "Giovanna Carofiglio, Karen Jaworski and Kevin Payumo"
organization: "Outshift by Cisco"
date: "2026-12-10"
url: "https://outshift.cisco.com/blog/ai-ml/ai-agent-costs-root-cause-attribution"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["runaway-cost-loops", "latency-cost", "evaluation-measurement", "production-monitoring-drift"]
software_types: ["agentic-workflow"]
platforms_used: []
engagement_phases: ["evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "Cisco’s Outshift team examined the cost of agents that take multiple steps. A low price per token can mask repeated searches and abandoned tasks."
key_takeaways: ["Group model calls by completed task and inspect the most expensive traces.", "Set a limit on retries and count tasks that hit it."]
evidence_tier: "T4"
evidence_note: "Outshift mixes laboratory findings and spending data. The evidence does not isolate the effect of price changes on demand."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Outshift's Internet of Cognition team studied multi-agent systems over the past year (open-source systems, controlled lab experiments, benchmarks from software repair to financial analysis). Their core finding is a class of 'cognitive failures' — agents misreading each other, agreeing for the wrong reasons, approving work they never examined — that never raises an error. In the lab, loosening the requirement that agents explain how evidence supports their next step made the system appear to perform better (faster, fewer tokens, no errors, no alerts) but agents stopped completing required evidence checks.

## What went wrong

- **Metering answers 'how much and who', not 'why'.** Cost per model/agent/team with budgets and alerts cannot say how much spend bought failed, redundant or unverified work.
- **Skipped work looks like a saving.** Cognitive failures often move token/latency/error signals down, not up — cheaper runs can be skipped checks. Removing 41-46% of agents' reasoning largely preserved task performance in one cited study.
- **Failures compound and are structural.** A system can absorb one failure; a few together degrade performance and raise cost per useful result. UC Berkeley researchers measured failure rates of 41% to 86.7% across seven open-source multi-agent frameworks, mostly from system design and inter-agent misalignment.
- **Failure is expensive downstream.** In one software-repair benchmark, an unresolved attempt consumed on average more than 4 times the resources of a successful one.

## How to respond

- **Root-cause cost attribution.** Three pieces metering lacks: a shared vocabulary for failures, causal lineage in the trace (connect spending to the decisions/events that drove it), and the cost outside the meter (wrong remediation, engineer time, customer-facing mistakes).
- **Coordination controls placed where traces show failures starting.** In early Outshift tests, small coordination controls raised task success from 50% to 63% on matched reruns — about 21% less per successful task at the same spend — with uneven gains (shared-state/consequential tasks improved most).
- **Cost per verified outcome, not per completed task.** The headline metrics should be cost per verified outcome and share of spend by root cause.

## Playbook steps

1. Report cost per verified outcome, not cost per completed task; a completed task with unverified work is not good spend.
2. Attribute spend by root cause and failure type, not only by model/agent/team — and include downstream costs (reruns, human repair, customer mistakes) in the meter.
3. When spending drops, ask why before celebrating: a cheaper run may be a skipped evidence check. Keep evidence requirements as controls, not optional verbosity.
4. Place coordination controls where traces show failures starting; measure each control's cost vs saved cost per task type before rolling out.

## Key takeaways

- Token prices fall roughly tenfold a year, yet in a 2026 survey of 1,636 enterprises 46.9% reported excess AI spend and only 5.6% came under budget; Anthropic reports agents use ~4x the tokens of chat and multi-agent systems ~15x.
- In Outshift's five-agent debate study, runs with one detected cognitive-failure type answered correctly 98% of the time vs 16% with three types, at the same cost per run — failures compound while cost signals stay flat.
- Loosening the evidence-explanation requirement made runs faster and used fewer tokens with no errors or alerts — 'the most efficient configuration we tested' and 'the least trustworthy': agents acted without completing required evidence checks.
- UC Berkeley measured multi-agent failure rates of 41% to 86.7% across seven open-source frameworks, mostly system design and misalignment; an unresolved software-repair attempt consumed on average >4x the resources of a successful one.

## Evidence

**T4** — Outshift mixes laboratory findings and spending data. The evidence does not isolate the effect of price changes on demand.

## Source

[Giovanna Carofiglio, Karen Jaworski and Kevin Payumo](https://outshift.cisco.com/blog/ai-ml/ai-agent-costs-root-cause-attribution) · Outshift by Cisco · 2026-12-10
