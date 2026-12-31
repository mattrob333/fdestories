---
id: "agent-platform-part-1-how-we-help-grab-build-and-run-ai"
title: "Why Grab pulled shared infrastructure out of its support bot"
author: "Kendrick Tan, Jeffery Lean and Yi Sheng Tay"
organization: "Grab"
date: "2026-07-24"
url: "https://engineering.grab.com/how-grab-builds-and-runs-ai-agents-at-scale"
source_type: "engineering-blog"
industries: ["logistics-supply-chain"]
problem_types: ["handoff-maintainability", "evaluation-measurement"]
software_types: ["agentic-workflow", "itsm-case-resolution"]
platforms_used: ["glean", "slack", "langgraph", "mcp"]
engagement_phases: ["prototype-poc", "production-rollout"]
summary: "Grab engineers had to search three systems to explain a wrong support answer. They turned recurring service setup work into LLM-Kit."
key_takeaways: ["Follow a support question through retrieval and model calls when diagnosing a wrong answer.", "Account for deployment work when estimating the effort to launch another bot."]
evidence_tier: "T2"
evidence_note: "Grab reports more than 500 services on the framework. The account gives no measured reduction in support tickets attributable to the template."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

The Tech Infra bot searched documentation, runbooks and past conversations before paging an engineer. Its Go service passed tool results back to a reasoning loop. Each channel could specify prompts, available tools and filters for the documents the bot searched.

## What went wrong

A bad answer sent engineers looking through workflow logs, tool calls and model requests without a common trace. Building the loop took an afternoon. Authentication, secrets, configuration, tracing, probes and other production work took two weeks.

Teams shipped channel configurations without a formal evaluation of whether the bot reduced support work.

## How they fixed it

Grab extracted common integrations from the bot. Engineers enter application details in a form and receive a GitLab repository containing a FastAPI service. The framework adopted OpenTelemetry and supports tools exposed through remote MCP servers.

LLM-Kit packages service setup and observability with reusable agent templates while leaving workflow choices to application developers.

## Key takeaways

- Follow a support question through retrieval and model calls when diagnosing a wrong answer.
- Account for deployment work when estimating the effort to launch another bot.

## Evidence

**T2** Grab reports more than 500 services on the framework. The account gives no measured reduction in support tickets attributable to the template.

## Source

[Kendrick Tan, Jeffery Lean and Yi Sheng Tay](https://engineering.grab.com/how-grab-builds-and-runs-ai-agents-at-scale) · Grab · 2026-07-24
