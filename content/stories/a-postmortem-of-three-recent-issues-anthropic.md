---
id: "a-postmortem-of-three-recent-issues-anthropic"
title: "Three serving bugs degraded Claude responses"
author: "Anthropic Engineering"
organization: "Anthropic"
date: "2025-09-17"
url: "https://www.anthropic.com/research/a-postmortem-of-three-recent-issues"
source_type: "postmortem"
industries: ["horizontal-enterprise"]
problem_types: ["production-monitoring-drift", "hallucination-reliability"]
software_types: ["copilot-assistant"]
platforms_used: ["anthropic-claude", "aws-bedrock", "vertex-ai", "claude-code"]
engagement_phases: ["evaluation-hardening", "production-rollout"]
summary: "Anthropic traced inconsistent Claude responses to incorrect routing, a runtime optimization and a compiler problem during token selection."
key_takeaways: ["Check follow-up requests when routing persists across a conversation.", "Separate output checks by hardware and model when reports conflict."]
evidence_tier: "T2"
evidence_note: "Anthropic confirmed the compiler issue on Haiku 3.5. It could not reproduce that issue on Sonnet 4 and rolled back the change there as a precaution."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Early reports in August looked much like ordinary variation in feedback. Some users continued to get normal responses while others repeatedly saw problems. Anthropic operates several hardware configurations and expects equivalent quality across them.

## What went wrong

Short Sonnet 4 requests sometimes reached servers configured for a million tokens. A load balancing change increased exposure to 16% of requests in the worst hour. Sticky routing could send the same user's follow-ups back to the wrong pool.

Overlapping infrastructure changes altered output quality for different subsets of traffic, making the initial reports hard to distinguish from normal variation.

## How they fixed it

A separate runtime optimization sometimes favored unlikely tokens, producing unexpected characters or broken code. A change to token selection also exposed a TPU compiler bug. Anthropic rolled back affected changes and added deployment checks for unexpected characters.

Engineers corrected the mapping between context lengths and server pools and deployed exact top-k selection with higher precision.

## Key takeaways

- Check follow-up requests when routing persists across a conversation.
- Separate output checks by hardware and model when reports conflict.

## Evidence

**T2** Anthropic confirmed the compiler issue on Haiku 3.5. It could not reproduce that issue on Sonnet 4 and rolled back the change there as a precaution.

## Source

[Anthropic Engineering](https://www.anthropic.com/research/a-postmortem-of-three-recent-issues) · Anthropic · 2025-09-17
