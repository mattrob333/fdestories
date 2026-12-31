---
id: "we-built-an-llm-auditor-for-our-agents-then-killed-it"
title: "Why Metaview shut down its recruiting-agent auditor"
author: "Keir Lewis"
organization: "Metaview"
date: "unknown"
url: "https://fillmore.ai/blog/auditor"
source_type: "postmortem"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "production-monitoring-drift", "handoff-maintainability"]
software_types: ["audit-agent-assurance", "recruiting-conversational-ai"]
platforms_used: ["git"]
engagement_phases: ["production-rollout", "handoff-maintenance"]
summary: "Metaview removed its daily LLM auditor after it found genuine recruiting errors but generated repeated false alarms, unread reports and synchronized inference load."
key_takeaways: ["Check audit findings against the underlying production records.", "Give findings an owner and cancel pending jobs when retiring self-scheduling automation."]
evidence_tier: "T2"
evidence_note: "Metaview reports a first-hand audit of 470 reports across 30 projects. The figures describe its own recruiting workflows."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Fillmore, Metaview's recruiting agent, handles candidate outreach, replies and screening bookings. The engineering team built a daily auditor called lint for active recruiting projects. It collected project documents, conversations, task history and credentials state, ran multiple model reviews and wrote the findings to a task comment. Each run scheduled the next day's audit.

## What went wrong

A July review checked 470 reports against the production database. The team found true issues such as duplicate outreach after a candidate declined. Some urgent findings sat for 7 to 19 days without follow-up. The auditor also mistook truncated fetches for truncated documents and its limited approvals feed for the complete queue. Repeated findings arose because earlier verdicts were unavailable across projects.

## How they fixed it

The team fixed the fetch and approval tools and built a triager that verified claims against production records, deduplicated reports and proposed ledger verdicts for human approval. A SQL query also identified a category of stuck tasks. The team eventually retired lint because the reports lacked a consumer and simultaneous runs concentrated inference demand. Removing the code required separately canceling the scheduled tasks.

## Key takeaways

- Check audit findings against the underlying production records.
- Give findings an owner and cancel pending jobs when retiring self-scheduling automation.

## Evidence

**T2**. Metaview reports a first-hand audit of 470 reports across 30 projects. The figures describe its own recruiting workflows.

## Source

[Keir Lewis](https://fillmore.ai/blog/auditor) · Metaview · unknown
