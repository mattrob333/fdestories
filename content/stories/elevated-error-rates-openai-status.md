---
id: "elevated-error-rates-openai-status"
title: "A configuration update broke OpenAI authentication twice in one morning"
author: "OpenAI Engineering"
organization: "OpenAI"
date: "unknown"
url: "https://statuspage.incident.io/openai-1/incidents/01KYC921K145JTR1JK7DYKGWH1/write-up"
source_type: "postmortem"
industries: ["horizontal-enterprise"]
problem_types: ["production-monitoring-drift", "workflow-orchestration"]
software_types: ["copilot-assistant", "code-engineering-ai"]
platforms_used: ["openai", "openai-codex"]
engagement_phases: ["production-rollout", "handoff-maintenance"]
summary: "On July 25, 2026, an incompatible configuration update caused elevated errors in ChatGPT, the API Platform and Codex. A rollback restored service, then a deployment system bug allowed the same configuration to be reapplied. Services recovered by 4:58 a.m. PDT."
key_takeaways: ["Check configuration changes against the service versions that must support them.", "Verify that a deployment block actually applies after a rollback.", "Watch rollouts long enough to detect failure before full exposure."]
evidence_tier: "T2"
evidence_note: "Official OpenAI write-up on its status page. It gives the timeline and cause without error rates or affected user counts."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

OpenAI reported elevated errors for some users of ChatGPT, the API Platform and Codex on July 25, 2026. Impact ran in two windows, from about 1:59 to 2:50 a.m. PDT and from about 4:24 to 4:58 a.m. PDT. An internal service supporting authentication and other critical functions was disrupted.

## What went wrong

A production configuration update introduced routing changes that were incompatible with the version of the internal service already running. The service could not retrieve essential user data, so authentication and dependent requests failed, including conversations and image generation. After the first rollback restored service, a separate undetected bug in the deployment system meant the configuration was not properly blocked. An automated deployment reapplied it and caused the second disruption.

## How they fixed it

Engineers rolled back the configuration, mitigating the first window by about 2:50 a.m. When it was redeployed automatically, they rolled it back again and applied the correct deployment block. The incompatible configuration was removed and the deployment blocking bug was later fixed. OpenAI also lists improvements it has implemented or is working on: validating configuration against supporting service versions, longer testing and monitoring before a change reaches all users, stronger deployment blocks and required health checks in staging. The write-up does not say which of these are complete.

## Key takeaways

- Check configuration changes against the service versions that must support them.
- Verify that a deployment block actually applies after a rollback.
- Watch rollouts long enough to detect failure before full exposure.

## Evidence

**T2** — Official OpenAI write-up on its status page. It gives the timeline and cause without error rates or affected user counts.

## Source

[OpenAI Engineering](https://statuspage.incident.io/openai-1/incidents/01KYC921K145JTR1JK7DYKGWH1/write-up) · OpenAI · unknown
