---
id: "why-we-deliberately-sunset-our-first-production-ai-agent"
title: "Jarvis needed a service owner before it could find the on-call engineer"
author: "Camilo Valderruten"
organization: "Camilo Valderruten"
date: "2026-06-14"
url: "https://camilovalderruten.com/blog/retiring-our-first-ai-agent/"
source_type: "postmortem"
industries: ["horizontal-enterprise"]
problem_types: ["workflow-orchestration", "data-quality-silos"]
software_types: ["agentic-workflow", "itsm-case-resolution"]
platforms_used: ["langgraph", "mcp", "slack"]
engagement_phases: ["prototype-poc", "data-integration"]
summary: "Jarvis sent service-based questions straight to PagerDuty. The support agent first needed a team identifier from OpsLevel."
key_takeaways: ["Identify which system owns the service-to-team mapping.", "Test routing with a service name when the roster expects a team."]
evidence_tier: "T2"
evidence_note: "Valderruten describes the routing failure and revised sequence firsthand. The overall resolution estimate covers more than roster questions."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

An infrastructure group deployed Jarvis in its internal Slack support channels in mid-2024. The Python agent used LangGraph and MCP integrations to inspect service metadata, look up on-call schedules and investigate delivery pipelines. Camilo Valderruten estimates that it resolved roughly a quarter of incoming developer support requests on its own.

## What went wrong

The supervisor chose among six specialist agents. A developer asking who was on call for a particular service supplied a service name. The wording often led the supervisor directly to the PagerDuty specialist. That specialist could read a roster but had no mapping from a service to its owner. The mapping belonged to the internal service catalog.

## How they fixed it

The team split the lookup into dependent steps. The catalog specialist resolved the owning team through OpsLevel. Jarvis then passed that team to the PagerDuty specialist to retrieve the active engineer. This let each specialist answer a question using the identifiers its own system understood. The team eventually retired Jarvis in June 2026.

## Key takeaways

- Identify which system owns the service-to-team mapping.
- Test routing with a service name when the roster expects a team.

## Evidence

**T2** Valderruten describes the routing failure and revised sequence firsthand. The overall resolution estimate covers more than roster questions.

## Source

[Camilo Valderruten](https://camilovalderruten.com/blog/retiring-our-first-ai-agent/) · Camilo Valderruten · 2026-06-14
