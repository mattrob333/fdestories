---
id: "fin-ai-agent-degraded-eu-hosting-status"
title: "Fin lost response availability after a model dependency changed"
author: "Fin Engineering"
organization: "Fin.ai"
date: "unknown"
url: "https://statuspage.incident.io/fin-regions/eu-hosting/incidents/01KPQVXJ31TJH3VH7AK9ZZ4HZ2/write-up"
source_type: "postmortem"
industries: ["horizontal-enterprise"]
problem_types: ["production-monitoring-drift", "workflow-orchestration"]
software_types: ["customer-support-automation"]
platforms_used: []
engagement_phases: ["production-rollout", "handoff-maintenance"]
summary: "Fin could not reliably respond to new conversations after a backend change required model files that production had yet to load."
key_takeaways: ["Verify required files in each region before activating dependent code.", "Track the delay between technical detection and opening an incident."]
evidence_tier: "T2"
evidence_note: "Fin reports recovery after rollback and no lost conversations. The write-up does not confirm completion of the proposed deployment checks."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

On April 21, 2026, customers experienced unreliable replies between 09:57 and 10:24 UTC. The incident affected the response stage of conversation handling. Fin reports that the service retained the conversations and that customer data remained unaffected.

## What went wrong

The updated backend tried to use model files while processing incoming conversations. The files were missing from production infrastructure, so requests could fail as soon as they reached the new dependency.

The release depended on model assets arriving before the code that consumed them. The production environment and the new response pipeline were out of step.

## How they fixed it

Engineers identified the problem soon after deployment. A separate monitoring gap delayed creation of the internal incident and slowed customer communication. The write-up lists regional asset checks, fallback behavior for missing dependencies and monitoring improvements as next steps.

Engineers reverted the code change. They introduced the fix at 10:21 UTC and reported full recovery by 10:24 UTC.

## Key takeaways

- Verify required files in each region before activating dependent code.
- Track the delay between technical detection and opening an incident.

## Evidence

**T2** Fin reports recovery after rollback and no lost conversations. The write-up does not confirm completion of the proposed deployment checks.

## Source

[Fin Engineering](https://statuspage.incident.io/fin-regions/eu-hosting/incidents/01KPQVXJ31TJH3VH7AK9ZZ4HZ2/write-up) · Fin.ai · unknown
