---
id: "atlassian-secures-tens-of-millions-of-mcp-tool-calls-a-day"
title: "Atlassian Secures Tens of Millions of MCP Tool Calls a Day"
author: "Jatin Malik"
organization: "Insecure Agents"
date: "2026-11-24"
url: "https://exa.ai/library/podcast/8dyn0tjfchy/episode/3nfqxcxf78b"
source_type: "interview-podcast"
industries: ["horizontal-enterprise", "financial-services", "healthcare", "defense-gov"]
problem_types: ["security-compliance-rbac", "agent-excessive-agency", "enterprise-search-permissions", "user-adoption-change-mgmt"]
software_types: ["agentic-workflow", "agent-security-guardrails"]
platforms_used: ["mcp", "jira", "confluence", "openai", "slack", "bitbucket", "github"]
engagement_phases: ["discovery-scoping", "prototype-poc", "security-governance", "production-rollout"]
summary: "Atlassian built a central gateway for agents to access Jira, Confluence, and other products. The gateway serves close to 2 million monthly active users. It handles 15 to 20 million tool calls per day. Security and granular controls block enterprise adoption more than model capability."
key_takeaways: ["Security controls, not model capability, gate enterprise MCP adoption.", "Intent-based tool surfacing reduces agent overload.", "Identity must differ for agents versus users.", "Soft deletes preserve recoverability for agent actions."]
evidence_tier: "T3"
evidence_note: "Named Atlassian principal engineer as podcast guest."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected to give agents the same identity as users. That proved bad because users have human judgment and agents do not. The team now distinguishes user-only, hybrid, and autonomous agent actions."
---

## Context

Atlassian built a central gateway for agents to access Jira, Confluence, and other products. The gateway serves close to 2 million monthly active users. It handles 15 to 20 million tool calls per day. Security and granular controls block enterprise adoption more than model capability.



- **Other tools mentioned:** Trello, Loom, A2A, MCP apps, A2UI, Agent Baseline

## What went wrong

- **Enterprise security and compliance blocked adoption.** — *Root cause:* Customers in banking, healthcare, defense, and education require specific controls such as HIPAA, SOC 2, ISO, and FedRAMP.
- **Giving agents user identity exposed read, write, and destructive admin tools.** — *Root cause:* Users apply human judgment before actions; agents do not.
- **Exposing 200 to 50 tools overwhelmed agents with tool definitions.** — *Root cause:* Full tool list burdened agent context and selection.

## How to respond

- **Built a central gateway for all agent protocols including MCP, A2A, CLI, MCP apps, and A2UI.** — All Atlassian product access passes through one control point. Trade-off: Must support every surface customers use.
- **Launched MCP server v2 to capture user intent and surface top 3 to 5 tools from telemetry.** — Agent gets relevant tools without loading all definitions. Trade-off: Requires telemetry to rank tools correctly.
- **Did not surface one-way destructive operations; delete operations are mostly soft deletes recoverable by org admin.** — Reduces irreversible agent errors and trust loss. Trade-off: Some actions still require UI.
- **Tested internally across close to 15,000 employees before customer rollout.** — Provided broad user base across functions before launch. Trade-off: Slower initial release.

## Measured outcomes and stack

- **Monthly active users**: close to 2 million *(first-hand)*
- **Tool calls per day**: 15 to 20 million *(first-hand)*
- **Tools available in v2**: 200 to 50 tools *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=MCP server v2, central agentic gateway, intent-based tool selection surfacing top 3 to 5 tools | enterprise=Jira, Confluence, Trello, Loom

## Playbook steps

- Route all agent access through one gateway.
- Test internally with a large employee base before rollout.
- Use telemetry to surface only top 3 to 5 tools per intent.
- Separate user-only, hybrid, and autonomous actions.
- Exclude one-way destructive tools; use soft deletes.
- Require test sites and granular controls for enterprise customers.
- **Trap / anti-pattern:** Give agents the same identity and permissions as users.
- **Trap / anti-pattern:** Expose all tools at once to the agent.
- **Trap / anti-pattern:** Surface irreversible delete operations through MCP.
- **Trap / anti-pattern:** Assume model capability removes security blockers.
- **Ask on scoping call:** Which compliance regimes apply: HIPAA, SOC 2, ISO, FedRAMP?
- **Ask on scoping call:** Which actions are user-only, hybrid, or autonomous?
- **Ask on scoping call:** Which destructive actions must stay in the UI?
- **Ask on scoping call:** How many tools should the agent see per request?

## Key takeaways

- Security controls, not model capability, gate enterprise MCP adoption.

- Intent-based tool surfacing reduces agent overload.

- Identity must differ for agents versus users.

- Soft deletes preserve recoverability for agent actions.

## Evidence

**T3** — Named Atlassian principal engineer as podcast guest.

## Source

[Jatin Malik](https://exa.ai/library/podcast/8dyn0tjfchy/episode/3nfqxcxf78b) · Insecure Agents · 2026-11-24
