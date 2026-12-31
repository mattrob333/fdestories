---
id: "why-we-stopped-using-an-automated-sre-agent-neatcontext"
title: "Why NeatContext switched off its autonomous SRE agent"
author: "NeatContext Engineering"
organization: "NeatContext"
date: "2026-07-12"
url: "https://blog.neatcontext.com/operations/2026/07/12/why-we-stopped-using-an-automated-sre-agent/"
source_type: "war-story"
industries: ["horizontal-enterprise"]
problem_types: ["hallucination-reliability", "data-quality-silos"]
software_types: ["sre-incident-investigation", "agentic-workflow"]
platforms_used: []
engagement_phases: ["production-rollout"]
summary: "NeatContext shut down its autonomous triage agent after irrelevant telemetry and stale runbooks contributed to incorrect diagnoses. It switched to engineer-selected, read-only context."
key_takeaways: ["Test whether triage distinguishes current incident signals from unrelated history.", "Give engineers control over the context and any production changes."]
evidence_tier: "T3"
evidence_note: "NeatContext's first-party account describes its failed deployment and subsequent workflow. It reports improved triage without supplying a measured comparison."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

NeatContext connected an automated SRE agent to its monitoring pipelines and gave it read access to logs for incident triage. It also used retrieval over internal documents, deployment timelines, and incident records. The agent gathered logs, metrics, and traces during alerts and attempted to identify a cause.

## What went wrong

Broad telemetry collection made unrelated signals seem relevant. The post describes a database connection blip from twelve hours earlier being linked to a current payment-gateway timeout. It also reports that a recently changed network rule was diagnosed using an outdated runbook. The team considered the risk of adding autonomous production writes and kept the response boundary with engineers.

## How they fixed it

The team switched off the agent and adopted a local context utility that lets engineers assemble service-specific Markdown profiles. These profiles scope the information and read-only tools sent to an existing approved AI client. The client can produce a diagnostic report or suggest a runbook action. The engineer verifies that output and executes any production command.

## Key takeaways

- Test whether triage distinguishes current incident signals from unrelated history.
- Give engineers control over the context and any production changes.

## Evidence

**T3**. NeatContext's first-party account describes its failed deployment and subsequent workflow. It reports improved triage without supplying a measured comparison.

## Source

[NeatContext Engineering](https://blog.neatcontext.com/operations/2026/07/12/why-we-stopped-using-an-automated-sre-agent/) · NeatContext · 2026-07-12
