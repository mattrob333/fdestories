---
id: "ai-agent-observability-detecting-silent-ai-failures"
title: "Salesforce traced missing agent replies across fragmented session logs"
author: "Archana Kumari, Yushu Yao and Priya Lal"
organization: "Salesforce"
date: "2026-09-22"
url: "https://engineering.salesforce.com/ai-agent-observability-making-silent-production-failures-visible-and-actionable/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["production-monitoring-drift", "evaluation-measurement"]
software_types: ["agentic-workflow"]
platforms_used: ["salesforce-agentforce"]
engagement_phases: ["evaluation-hardening", "production-rollout"]
summary: "Salesforce combined session signals to detect unanswered requests and reduced the time from a threshold breach to an alert from about 20 minutes to several minutes."
key_takeaways: ["Measure alert delay from the triggering event to administrator receipt.", "Track investigation time separately from notification time."]
evidence_tier: "T2"
evidence_note: "Salesforce reports several minutes of notification latency. Its separate target of under 120 seconds covers navigation from an alert to a relevant session."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

An agent can appear healthy when an upstream connection fails before a request reaches it. A gateway outage can also prevent a user from receiving a response. Administrators need to know which sessions were affected and where each stopped.

## What went wrong

Interactions, tool calls, errors and escalations appeared in roughly five or six locations. A single event rarely explained the entire failure. Even after engineers linked the events, ingestion and evaluation delayed notification while more requests could fail.

Component health failed to capture whether the person who initiated a request received an answer.

## How they fixed it

Agentforce Health Monitoring added an availability metric and automatic alerts. The team switched Data 360 ingestion to streaming and simplified queries so it could evaluate thresholds more often. Administrators can follow an alert to the affected sessions and examine individual steps.

The team joined events across the user journey and linked alerts to session details for investigation.

## Key takeaways

- Measure alert delay from the triggering event to administrator receipt.
- Track investigation time separately from notification time.

## Evidence

**T2** Salesforce reports several minutes of notification latency. Its separate target of under 120 seconds covers navigation from an alert to a relevant session.

## Source

[Archana Kumari, Yushu Yao and Priya Lal](https://engineering.salesforce.com/ai-agent-observability-making-silent-production-failures-visible-and-actionable/) · Salesforce · 2026-09-22
