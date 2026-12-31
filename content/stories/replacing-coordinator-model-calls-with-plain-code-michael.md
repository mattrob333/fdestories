---
id: "replacing-coordinator-model-calls-with-plain-code-michael"
title: "Moving settled card transitions into code cut an agent fleet's coordination spend"
author: "Michael Cabassol"
organization: "UCBY Holdings LLC"
date: "2026-09-13"
url: "https://ucby.io/projects/omnigent/deterministic"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["latency-cost", "runaway-cost-loops", "workflow-orchestration", "model-routing-cost"]
software_types: ["agentic-workflow", "code-engineering-ai", "model-routing"]
platforms_used: ["anthropic-claude", "openai-codex"]
engagement_phases: ["production-rollout", "handoff-maintenance"]
summary: "An orchestrator model consumed 54% of an agent fleet's tokens over seven days, largely on turns that decided nothing. Plain code now advances cards on stored evidence, and coordination fell to 3% of daily notional spend."
key_takeaways: ["Let code own any transition whose evidence is already stored.", "Stop an orchestrator from waking on its own writes.", "A deterministic executor is only as sound as the review and verification records it reads."]
evidence_tier: "T2"
evidence_note: "Single builder's account of their own fleet telemetry. The spend shares are notional API-rate dollars on subscription seats and compare single days."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Michael Cabassol built Omnigent to run a team of AI coding agents. Its orchestrator was one durable model conversation per work card, waking on events and moving the card from specification to shipping.

## What went wrong

On August 29 Cabassol read the fleet's telemetry and found the orchestrator had used 20.9 billion of 38.8 billion tokens over the prior seven days, or 54%, with 63% of its turns deciding nothing. Most wakes were the conversation answering its own writes. The rest were a model reading a stored review verdict and moving a card one column. There were 552 wakes in three days that were 98% no-op. A wake could load a 74 KB brief and a 71 KB message to return about 200 bytes, and a model turn to launch an already implied worker took about 7 minutes at the median.

## How they fixed it

The saga stopped waking on its own writes, gained a composite dispatch call and lean card reads, and holds between events instead of polling. A stage executor moves cards on three kinds of stored evidence and is forbidden from importing the dispatch path. If evidence is missing or contradictory, the card waits for the model. Worker launch became Python with the same admission checks, and routing became a priority rule table that records which rule made each decision. The model still judges admission, disagreements between reviewer and verifier, blocking and triage. Orchestration fell from 22% of daily notional spend on August 29 to 9% on September 11 and 3% on September 12. Batching the ship gate to about three pull requests per run cut its median from 55 to 38 seconds.

One limit remains: a review pass stored against the wrong head can move a card that should not move.

## Key takeaways

- Let code own any transition whose evidence is already stored.
- Stop an orchestrator from waking on its own writes.
- A deterministic executor is only as sound as the review and verification records it reads.

## Evidence

**T2**: Single builder's account of their own fleet telemetry. The spend shares are notional API-rate dollars on subscription seats and compare single days.

## Source

[Michael Cabassol](https://ucby.io/projects/omnigent/deterministic) · UCBY Holdings LLC · 2026-09-13
