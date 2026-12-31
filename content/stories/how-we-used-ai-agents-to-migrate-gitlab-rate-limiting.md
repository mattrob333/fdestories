---
id: "how-we-used-ai-agents-to-migrate-gitlab-rate-limiting"
title: "GitLab's agent-assisted rate limiter migration and the misses it exposed"
author: "Sam Wiskow"
organization: "GitLab"
date: "2026-07-08"
url: "https://about.gitlab.com/blog/ai-agents-for-migrating-rate-limiting-system/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["legacy-code-modernization", "production-monitoring-drift", "workflow-orchestration", "legacy-integration"]
software_types: ["code-engineering-ai", "agentic-workflow", "legacy-code-modernization"]
platforms_used: ["anthropic-claude"]
engagement_phases: ["production-rollout", "evaluation-hardening", "handoff-maintenance"]
summary: "A GitLab pod used AI agents to move 121 application rate limit keys onto a shared library. Shadow comparison flagged a dropped identifier that the dashboard did not distinguish, and 17 keys slipped past the planned cohorts. All six cohorts later reached 100%."
key_takeaways: ["Label shadow divergences so structural faults stand out from ordinary disagreement.", "Keep a running count against the full inventory during a migration.", "Force test traffic over the limit before reading agreement as success."]
evidence_tier: "T2"
evidence_note: "First-hand account by a member of the migration pod that names its own misses."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

GitLab had two rate limiting paths in production: an application-level limiter with 121 keys and a separate Rack-level system. A pod of three team members and several AI agents set out to unify them in the labkit-ruby library. Agents drafted specs, implemented bounded changes, wrote tests and pre-reviewed merge requests, while humans owned scope, architecture, rollout and final review.

## What went wrong

When a second cohort moved from observe to enforce, the new adapter dropped an identifier on one unauthenticated code path because three string values were squeezed into two slots. A small portion of users briefly saw a generic failure. Shadow comparison had flagged the divergence, but the labels did not separate a structural collision from normal disagreement. An audit later found 17 of the 121 keys had been missed, including EE-only limits that Claude overlooked. Redis connection headroom also became a real bottleneck during the project.

## How they fixed it

The team turned the enforcement flag off immediately and shipped a fix two days later, leaving a structural cleanup of the calling interface for a later pass. The audit led to a sixth cohort for the missed keys. For Redis, maxclients was raised in stages and halted at 75,000 connections when more would have saturated primary CPU. By mid-June all six cohorts were at 100%, an audit showed the legacy path near zero, and a guardrail was added so new rate limits cannot bypass the framework.

## Key takeaways

- Label shadow divergences so structural faults stand out from ordinary disagreement.
- Keep a running count against the full inventory during a migration.
- Force test traffic over the limit before reading agreement as success.

## Evidence

**T2** — First-hand account by a member of the migration pod that names its own misses.

## Source

[Sam Wiskow](https://about.gitlab.com/blog/ai-agents-for-migrating-rate-limiting-system/) · GitLab · 2026-07-08
