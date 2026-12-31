---
id: "how-we-cut-our-coding-agent-costs-by-50-in-production"
title: "Databricks routes coding sessions by cost and task difficulty"
author: "Databricks Engineering"
organization: "Databricks"
date: "2026-12-09"
url: "https://www.databricks.com/blog/how-we-cut-our-coding-agent-costs-50-production-unity-gateway-smart-router"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["model-routing-cost", "evaluation-measurement"]
software_types: ["model-routing", "code-engineering-ai", "llm-evaluation-harness"]
platforms_used: ["anthropic-claude", "openai-codex", "mcp"]
engagement_phases: ["evaluation-hardening"]
summary: "In a vendor product announcement for Unity Gateway Smart Router, Databricks describes routing coding-agent sessions across models by task difficulty and presents self-reported internal replay and crossover results."
key_takeaways: ["Compare routing against fixed-model behavior on the same engineering tasks.", "Measure savings by session length and track developer opt-outs."]
evidence_tier: "T4"
evidence_note: "The vendor announcement reports internal benchmark and crossover results. The largest savings applied to longer sessions."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Databricks introduced Unity Gateway Smart Router to cut the cost of running coding agents on engineering work. The system routes requests over approved models across providers and supports Claude Code and Codex. Databricks evaluated it on internal session replays and in a live crossover study.

## What went wrong

In the company's usage, 82% of sessions ran on a frontier model although Databricks estimated only 12% needed the most capable model. Fast model release cycles also meant that a fixed routing policy could become outdated. Public benchmarks alone offered an incomplete view of internal work involving tools and large codebases.

## How they fixed it

Databricks converted real sessions into replayable tasks that preserved tool and MCP calls. A research agent loop proposed candidate routing strategies, which went through qualification before release. In a two-week crossover study with nearly 800 engineers, participants used routing for one week and worked without it for the other. The company reports that the longest sessions cost nearly half as much and that measured productivity and code quality did not decline.

## Key takeaways

- Compare routing against fixed-model behavior on the same engineering tasks.
- Measure savings by session length and track developer opt-outs.

## Evidence

**T4**. The vendor announcement reports internal benchmark and crossover results. The largest savings applied to longer sessions.

## Source

[Databricks Engineering](https://www.databricks.com/blog/how-we-cut-our-coding-agent-costs-50-production-unity-gateway-smart-router) · Databricks · 2026-12-09
