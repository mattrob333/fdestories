---
id: "durable-execution-for-ai-agents-in-150-lines-with-sqlite"
title: "Durable Execution for AI Agents in 150 Lines with SQLite Event Log"
author: "Nosa Iyamu"
organization: "exa.ai"
date: "2026-07-10"
url: "https://exa.ai/library/podcast/lh8wx2dzpns/episode/k88ccdxy6b6"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["production-monitoring-drift", "latency-cost", "workflow-orchestration"]
software_types: ["agentic-workflow"]
platforms_used: ["postgres", "langgraph", "openai", "stripe"]
engagement_phases: ["prototype-poc", "production-rollout", "handoff-maintenance"]
summary: "A weekly B2B outreach agent crashed at lead 1244 of 2030 and restarted from lead 1. The restart rebilled finished LLM calls and double-sent outreach emails. The author fixed the pipeline with an event log, a step wrapper, and SQLite in about 150 lines."
key_takeaways: ["Long agent runs fail as an expected outcome, not an edge case.", "A step wrapper plus event log covers most resume needs without a server.", "The log is simple; the contract between log and surrounding systems is the hard part.", "Exactly-once requires idempotency on the receiving side."]
evidence_tier: "T3"
evidence_note: "Named podcast guest recounts first-hand B2B outreach agent crash and fix."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The author expected a durable execution platform was required on day one. A 150-line SQLite event log and step wrapper covered most needs and exposed the remaining contract failures."
---

## Context

A weekly B2B outreach agent crashed at lead 1244 of 2030 and restarted from lead 1. The restart rebilled finished LLM calls and double-sent outreach emails. The author fixed the pipeline with an event log, a step wrapper, and SQLite in about 150 lines.



- **Other tools mentioned:** SQLite, better-sqlite3, Node, PM2, systemd, Temporal

## What went wrong

- **Crash restarted run from lead 1 and rebilled finished LLM calls.** — *Root cause:* Run had no durable execution, no checkpoint, and no recorded progress outside the process.
- **96 outreach drafts were pushed to a queue that had already accepted them.** — *Root cause:* Restart re-did side effects that already happened, with no idempotency protection.
- **Resume glued one company's cached profile onto another company's scoring step.** — *Root cause:* Step keys used loop index and lead list was rebuilt from a live query; 31 new leads shifted index 400.
- **Crash between side effect and log entry caused a step to run again on resume.** — *Root cause:* Client-side event log can only guarantee at-least-once delivery.
- **Old crashed runs replayed against new code and repaid for completed work.** — *Root cause:* A validation step was added between enrich and score while runs were waiting to resume; key sequences no longer lined up.

## How to respond

- **Wrap each unit of work in a step function that checks the log before work and records only after success.** — Resume returned completed steps from SQLite in microseconds and picked up at the in-flight step. Trade-off: Log entry written after the await leaves a small crash window between side effect and log entry.
- **Snapshot the lead list as step 0 and build every key from a stable ID that cannot shift.** — Keys stayed aligned with the same lead across restarts. Trade-off: Requires pinning inputs at run start instead of querying live on each start.
- **Add an idempotency key so the receiving queue rejects a second draft with the same key.** — Later crashes produced zero duplicate sends. Trade-off: Exactly-once must come from the receiving side, not the client-side log.
- **Embed a pipeline version in the run ID and drain in-flight runs before a deploy swaps the worker.** — Old runs no longer replayed against mismatched code. Trade-off: Manual drain discipline replaces worker versioning used by Temporal.
- **Branch only on logged values, not wall clock, random, or live queries.** — Resumed run followed the same path as the original run. Trade-off: Code must follow the same determinism rule Temporal enforces.

## Measured outcomes and stack

- **LLM calls rebilled after first crash**: $19 *(first-hand)*
- **Duplicate outreach emails after first crash**: 6 prospects got the same email twice *(first-hand)*
- **Total cost of two later crashes**: roughly four cents *(first-hand)*
- **Duplicate sends in two later crashes**: zero duplicate sends *(first-hand)*
- **Implementation size**: about 150 lines total *(first-hand)*
- **Weekly batch scale**: about 4,700 LLM and API calls over three hours *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=SQLite event log, step wrapper | enterprise=CRM, outreach queue

## Playbook steps

- Record step results in an event log outside the process.
- Check the log before each step and record only after success.
- Snapshot inputs as step 0 and key steps by stable IDs.
- Branch only on logged values during replay.
- Add idempotency keys at receiving systems for side effects.
- Embed pipeline version in run ID and drain in-flight runs before deploy.
- **Trap / anti-pattern:** Writing the log entry before the work completes.
- **Trap / anti-pattern:** Keying steps by loop index or rebuilding inputs from a live query on resume.
- **Trap / anti-pattern:** Branching on wall clock, random values, or live queries.
- **Trap / anti-pattern:** Assuming a client-side log gives exactly-once side effects.
- **Trap / anti-pattern:** Deploying a step-sequence change while crashed runs wait to resume.
- **Ask on scoping call:** How many LLM and API calls does one run make, and what does a restart cost?
- **Ask on scoping call:** Which steps have side effects that cannot be blindly retried?
- **Ask on scoping call:** Do receiving systems accept idempotency keys or unique constraints?
- **Ask on scoping call:** Will human approval gates be added later?
- **Ask on scoping call:** Can in-flight runs drain before each deploy?

## Key takeaways

- Long agent runs fail as an expected outcome, not an edge case.

- A step wrapper plus event log covers most resume needs without a server.

- The log is simple; the contract between log and surrounding systems is the hard part.

- Exactly-once requires idempotency on the receiving side.

## Evidence

**T3** — Named podcast guest recounts first-hand B2B outreach agent crash and fix.

## Source

[Nosa Iyamu](https://exa.ai/library/podcast/lh8wx2dzpns/episode/k88ccdxy6b6) · exa.ai · 2026-07-10
