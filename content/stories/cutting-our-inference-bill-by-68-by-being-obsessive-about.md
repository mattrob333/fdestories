---
id: "cutting-our-inference-bill-by-68-by-being-obsessive-about"
title: "Cloudflare cuts AI code review cost by fixing cache misses and wasted calls"
author: "Ryan Skidmore"
organization: "Cloudflare"
date: "2026-10-19"
url: "https://blog.cloudflare.com/obsessive-inference-optimization/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["latency-cost", "model-routing-cost", "production-monitoring-drift"]
software_types: ["code-engineering-ai", "agentic-workflow", "llm-caching", "model-routing"]
platforms_used: ["anthropic-claude"]
engagement_phases: ["evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "The average cost of Cloudflare's AI code review roughly doubled by August. Prompt cache fixes, fewer model calls and model and effort changes brought it down 68% to $0.77."
key_takeaways: ["Record cache usage on the first call of each session to find prefixes that never get reused.", "Remove tools a sub-agent cannot use, since rejected calls still cost a round trip.", "Put reference material in the prompt when every session would read it with tool calls anyway."]
evidence_tier: "T2"
evidence_note: "A first-party Cloudflare engineering post by a named author with before and after figures from their own production traffic."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Cloudflare runs an AI code reviewer in which a coordinator hands work to specialist reviewers, with risk tiers setting how intensive a review is. When the company wrote about it in April, an average review cost $1.19. By the end of August the figure was about $2.46 with no significant architectural change. In mid-September the team asked their agents to find where the tokens went.

## What went wrong

Model changes drove most of the increase, including moving every reviewer to Anthropic models at the start of August. Tokens per review more than tripled, from 0.91 million to 2.99 million. The first request of a session found a cached prefix only 14% to 26% of the time, because the old harness put the shared agent prompt, working directory and date in one block with a single cache breakpoint at the end. Sub-reviewers could also see the tool that posts the final comment and tried it in 57% to 76% of sessions, only to be rejected.

## How they fixed it

The team added a marker to each agent prompt and a plugin hook that split the system block so the shared half got its own breakpoint, and removed repository-specific content ahead of it. They moved the standards reviewer's reference index into its prompt, cutting its calls per run from 15.9 to 9.6 and cost from $1.12 to $0.72. They removed unusable tools and had reviewers read shared context and patches in the first response. Code changes gave about 40% of savings and model and effort experiments the rest. Median review time fell from 4m 09s to 1m 32s.

## Key takeaways

- Record cache usage on the first call of each session to find prefixes that never get reused.
- Remove tools a sub-agent cannot use, since rejected calls still cost a round trip.
- Put reference material in the prompt when every session would read it with tool calls anyway.

## Evidence

**T2**: A first-party Cloudflare engineering post by a named author with before and after figures from their own production traffic.

## Source

[Ryan Skidmore](https://blog.cloudflare.com/obsessive-inference-optimization/) · Cloudflare · 2026-10-19
