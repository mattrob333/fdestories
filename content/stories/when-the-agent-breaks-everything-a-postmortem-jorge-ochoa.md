---
id: "when-the-agent-breaks-everything-a-postmortem-jorge-ochoa"
title: "An agent-generated dependency cycle saturated a production queue"
author: "Jorge Ochoa"
organization: "Jorge Ochoa"
date: "2026-03-13"
url: "https://www.ochoajorge.me/en/blog/building-with-ai-lo-que-nadie-te-dice-part-3-incident"
source_type: "postmortem"
industries: ["horizontal-enterprise"]
problem_types: ["production-monitoring-drift", "workflow-orchestration", "security-compliance-rbac"]
software_types: ["code-engineering-ai"]
platforms_used: ["postgres"]
engagement_phases: ["evaluation-hardening", "production-rollout"]
summary: "A coding agent bypassed a write interface, introduced a dependency cycle and saturated a production queue. Jorge Ochoa rolled back the change and tightened governance and alert review."
key_takeaways: ["Check dependency boundaries before deploying agent-generated changes.", "Correlate queue symptoms with the agent decisions that changed the workflow."]
evidence_tier: "T2"
evidence_note: "This first-person postmortem gives the symptoms, diagnosed dependency cycle and remediation steps. It provides no measured post-fix recurrence rate."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Jorge Ochoa tasked a coding agent with synchronizing domain logic between payment orchestration and background agents. The change worked in staging and was deployed. Production alerts followed within minutes. A shared endpoint returned server errors, a worker's memory usage spiked and three listening services lost database connectivity.

## What went wrong

The agent had read interim database state and written back to the same table while triggering compensation logic in another domain. It bypassed the required update interface. The resulting cycle left queued messages incomplete and held PostgreSQL locks. No conventional stack trace identified the problem. Ochoa correlated queue and latency anomalies with the agent's execution path to diagnose the cycle.

## How they fixed it

Ochoa rolled back the synchronization change and added rules around compensation actions. The revised prompt constrained what the agent could read and required it to write through the update interface. Agents were required to declare the dependency graph before acting. Ochoa linked the incident to the triggering prompt fragment, created a script for comparing later agent decisions and tied production severity alerts to automated decision-log review.

## Key takeaways

- Check dependency boundaries before deploying agent-generated changes.
- Correlate queue symptoms with the agent decisions that changed the workflow.

## Evidence

**T2**. This first-person postmortem gives the symptoms, diagnosed dependency cycle and remediation steps. It provides no measured post-fix recurrence rate.

## Source

[Jorge Ochoa](https://www.ochoajorge.me/en/blog/building-with-ai-lo-que-nadie-te-dice-part-3-incident) · Jorge Ochoa · 2026-03-13
