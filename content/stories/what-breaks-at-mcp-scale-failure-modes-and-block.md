---
id: "what-breaks-at-mcp-scale-failure-modes-and-block"
title: "What Breaks at MCP Scale: Failure Modes and Block Deployment Lessons"
author: "Michael Rishi Forrester"
organization: "Michael Rishi Forrester"
date: "unknown"
url: "https://mcp.michaelrishiforrester.com/resources/research/mcp-operations-at-scale-2026-09/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise", "financial-services"]
problem_types: ["latency-cost", "security-compliance-rbac", "user-adoption-change-mgmt", "production-monitoring-drift", "evaluation-measurement"]
software_types: ["agentic-workflow", "rag-enterprise-search"]
platforms_used: ["mcp", "github", "slack", "jira", "snowflake", "linear", "anthropic-claude"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "The research lists 20 MCP failure modes at scale. Tool definitions, schema changes, retries, caching, and session handling cause most production breaks. Block deployed 60+ internal servers for 12,000 employees and found adoption depended on friction removal."
key_takeaways: ["Context tax and tool-selection degradation grow with server count.", "Defensive evolution is required even with dynamic discovery.", "Retry safety must be built into tools after redelivery removal.", "Adoption depends on removing install and configuration friction.", "Security failures include shadow servers and unauthenticated exposure."]
evidence_tier: "T2"
evidence_note: "Compiles named first-hand accounts and spec changelogs with sourcing labels."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected dynamic discovery to prevent hardcoded caller breakage. A single parameter rename broke 2 to 5% of requests until both names were supported."
---

## Context

The research lists 20 MCP failure modes at scale. Tool definitions, schema changes, retries, caching, and session handling cause most production breaks. Block deployed 60+ internal servers for 12,000 employees and found adoption depended on friction removal.

- **Other tools mentioned:** Goose, Sentry, Grafana, Splunk, Google Drive, Knostic, TrueFoundry, WorkOS

## What went wrong

- **Tool definitions consume context before first user message** — *Root cause:* Connected servers return full definitions in context
- **Schema rename breaks hardcoded callers** — *Root cause:* Callers hardcode parameter names despite dynamic discovery
- **Retry after lost stream duplicates side effects** — *Root cause:* Spec removed Last-Event-ID redelivery; idempotency became application-level
- **Non-technical staff cannot install servers or manage keys** — *Root cause:* Installation and API key friction
- **Publicly exposed servers list tools without credentials** — *Root cause:* No authentication on exposed servers

## How to respond

- **Support both old and new parameter names during a deprecation window** — Requests stopped breaking after dual support Trade-off: Maintains backward compatibility longer
- **Pre-install Goose, bundle MCPs, and auto-configure models** — Adoption accelerated when start friction fell Trade-off: Requires standardized client setup
- **Design three tools only: search, fetch, and code sample search** — Tools matched agent workflow instead of internal APIs Trade-off: Hides internal API complexity from agents
- **Use OAuth token distribution with native system keychains** — Reduced manual API key management Trade-off: Depends on platform keychain support

## Measured outcomes and stack

- **Context tokens for five server definitions**: ~55,000 tokens *(first-hand)*
- **Requests broken by parameter rename question to query**: 2 to 5% broke *(first-hand)*
- **Publicly exposed MCP servers found in scan**: 1,862 *(unverified)*
- **Sampled exposed servers listing tools without credentials**: 119 of 119 sampled *(unverified)*
- **Block internal MCP servers**: 60+ to 100+ *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=mcp | enterprise=github, slack, jira, snowflake, Google Drive

## Playbook steps

- Inventory all MCP servers before rollout.
- Keep tool count low and design tools for agent workflow.
- Support old and new parameter names during deprecation.
- Make idempotency application-level for side-effect tools.
- Pre-install client, bundle servers, and auto-configure models.
- Use OAuth and native keychains for token storage.
- **Trap / anti-pattern:** Mirror internal APIs directly as tools.
- **Trap / anti-pattern:** Assume dynamic discovery prevents hardcoded callers.
- **Trap / anti-pattern:** Retry lost requests without idempotency checks.
- **Trap / anti-pattern:** Change tool definitions mid-conversation without cache cost check.
- **Trap / anti-pattern:** Expose servers publicly without authentication.
- **Ask on scoping call:** How many MCP servers run now, and who owns each one?
- **Ask on scoping call:** Which tools cause side effects such as charges or provisioning?
- **Ask on scoping call:** What is the deprecation plan for parameter and schema changes?
- **Ask on scoping call:** How will non-technical staff install servers and manage keys?
- **Ask on scoping call:** Which cacheScope applies to each tenant result?

## Key takeaways

- Context tax and tool-selection degradation grow with server count.

- Defensive evolution is required even with dynamic discovery.

- Retry safety must be built into tools after redelivery removal.

- Adoption depends on removing install and configuration friction.

- Security failures include shadow servers and unauthenticated exposure.

## Evidence

**T2** — Compiles named first-hand accounts and spec changelogs with sourcing labels.

## Source

[Michael Rishi Forrester](https://mcp.michaelrishiforrester.com/resources/research/mcp-operations-at-scale-2026-09/) · Michael Rishi Forrester · unknown
