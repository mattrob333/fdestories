---
id: "how-pagerduty-monitors-production-ai-agents-arize-ai"
title: "PagerDuty ties production agent feedback to traces and on-call alerts"
author: "Arize AI"
organization: "Arize AI"
date: "2026-09-10"
url: "https://arize.com/customers/pagerduty-ai-agent-quality-monitoring/"
source_type: "case-study"
industries: ["horizontal-enterprise"]
problem_types: ["production-monitoring-drift", "evaluation-measurement"]
software_types: ["sre-incident-investigation", "llm-evaluation-harness"]
platforms_used: ["slack", "jira"]
engagement_phases: ["production-rollout"]
summary: "PagerDuty traces production agent decisions and associates Slack feedback with the specific response span for investigation."
key_takeaways: ["Evaluate tool choice and parameters as well as the final reply.", "Link user feedback to the response trace."]
evidence_tier: "T3"
evidence_note: "Arize AI's customer case study cites PagerDuty Principal Engineer Ralph Bird and describes monitoring practices for PagerDuty Advance."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

PagerDuty Advance includes agents that help engineers understand operational performance, find on-call coverage, and decide what to do during an incident. PagerDuty had more than four agents available to customers, according to the case study. The Shift and Insights agents both collect user feedback in Slack.

## What went wrong

The earlier approach to following a simple model chain did not provide the same visibility when agents took branching paths, made several tool calls, or got stuck in loops. A plausible final response did not show which decisions or tool returns were sound. Some tasks also depend on changing data. The correct answer to yesterday's incident count has to be computed again as the evaluation date moves.

## How they fixed it

PagerDuty used Arize AX to trace intermediate steps and evaluate tool selection, arguments, and final relevance. Slack feedback is tied to a span ID so engineers can inspect the exact response path and use the feedback to develop evaluation datasets. The monitoring workflow can turn a quality threshold breach into a PagerDuty incident and Jira ticket for the responsible team. PagerDuty also built a dedicated tool for recurring shift coverage requests. The team also reviewed annotated internal test traces for workflows with deterministic components and multiple agents.

## Key takeaways

- Evaluate tool choice and parameters as well as the final reply.
- Link user feedback to the response trace.

## Evidence

**T3**

Arize AI's customer case study cites PagerDuty Principal Engineer Ralph Bird and describes monitoring practices for PagerDuty Advance.

## Source

[Arize AI](https://arize.com/customers/pagerduty-ai-agent-quality-monitoring/) · Arize AI · 2026-09-10
