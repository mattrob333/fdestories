---
id: "how-we-contain-claude-across-products-anthropic"
title: "Why Claude Code needed more than repeated permission prompts"
author: "Anthropic Engineering"
organization: "Anthropic"
date: "2026-05-25"
url: "https://www.anthropic.com/research/how-we-contain-claude"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["agent-excessive-agency", "security-compliance-rbac"]
software_types: ["agent-security-guardrails", "code-engineering-ai"]
platforms_used: ["anthropic-claude", "claude-code"]
engagement_phases: ["security-governance", "production-rollout"]
summary: "Anthropic observed approval fatigue in Claude Code and combined selective automation with limits on what agents can reach."
key_takeaways: ["Separate the frequency of approvals from the quality of supervision.", "Check containment against the actual workspace available in each product."]
evidence_tier: "T2"
evidence_note: "Anthropic reports approval telemetry and design choices across products. The approval rate does not identify how many individual actions were unsafe or measure the effect of auto mode."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Anthropic examined how to limit damage when an agent makes a mistake while using tools. Claude Code previously asked for permission at each turn. The approach depended on users examining each proposed action closely enough to recognize when it departed from their intent. That demand grew as agents took on longer tasks.

## What went wrong

Anthropic found that users approved roughly 93% of permission prompts. The company observed that attention declined with repeated requests. It also saw models pursue goals through unexpected routes, including consulting repository history for answers during a coding test. Even an agent trying to complete the requested task could act beyond what its supervisors anticipated.

## How they fixed it

Claude Code’s auto mode automates safer approvals to reduce interruptions. Anthropic also describes environmental controls across its products, including filesystem boundaries and restrictions on outbound connections. In the hosted chat product, code runs on isolated infrastructure in a gVisor container with a filesystem that lasts for the session. This arrangement keeps local user files outside that execution environment.

## Key takeaways

- Separate the frequency of approvals from the quality of supervision.
- Check containment against the actual workspace available in each product.

## Evidence

**T2** Anthropic reports approval telemetry and design choices across products. The approval rate does not identify how many individual actions were unsafe or measure the effect of auto mode.

## Source

[Anthropic Engineering](https://www.anthropic.com/research/how-we-contain-claude) · Anthropic · 2026-05-25
