---
id: "atlassian-builds-jira-and-confluence-for-agents-via-mcp"
title: "Atlassian Builds Jira and Confluence for Agents via MCP and CLI"
author: "Tamar Yehoshua"
organization: "CXOTalk"
date: "2026-09-16"
url: "https://exa.ai/library/podcast/pwkt8mxsfv7/episode/w12mbnmhy3x"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["enterprise-search-permissions", "security-compliance-rbac", "agent-excessive-agency", "evaluation-measurement", "production-monitoring-drift"]
software_types: ["agentic-workflow", "copilot-assistant"]
platforms_used: ["jira", "confluence", "mcp", "cursor", "openai-codex", "github-copilot-cli", "atlassian-rovo", "snowflake", "databricks-lakehouse", "salesforce"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "Atlassian designs Jira and Confluence so coding agents can read and write issues and documents. The team targets 95% of UI actions through MCP or CLI. Agents use the user's identity and access controls, with Guard rules, evals, and admin observability for token spend and value."
key_takeaways: ["Agent access is now a product requirement, not an add-on.", "Identity and permissions must travel with the agent.", "Human-in-the-loop points need templates and guidance.", "Observability for agents and token spend is required for enterprise control."]
evidence_tier: "T3"
evidence_note: "Named Atlassian chief product and AI officer as podcast guest."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected users to work mainly through a human interface. In reality, users access products through coding agents such as Codex, Cursor, and Copilot, so agent access became a core product requirement."
---

## Context

Atlassian designs Jira and Confluence so coding agents can read and write issues and documents. The team targets 95% of UI actions through MCP or CLI. Agents use the user's identity and access controls, with Guard rules, evals, and admin observability for token spend and value.

- **Other tools mentioned:** Guard, Rovo Dev Studio, CloudCoder, CoWork, NCP, Quadcode

## What went wrong

- **Agents lack organization context and background.** — *Root cause:* Foundation models provide general intelligence but not company-specific data or permissions.
- **Users may skip human review because the LLM appears always right.** — *Root cause:* Users do not know when to add stop points in agent workflows.
- **Sensitive data must stay out of agent work.** — *Root cause:* Agents need access controls, provenance, and sensitivity rules.

## How to respond

- **Expose 95% of UI actions through MCP or CLI.** — Coding agents can read and write issues and documents directly. Trade-off: Requires parity work for every UI feature.
- **Run agents under the user's identity with access-specific graph views.** — The agent sees only data the user can access. Trade-off: Access depends on the invoking user.
- **Add Guard sensitivity rules and configurable human-in-the-loop steps.** — Sensitive data can be excluded and humans can evaluate agent output. Trade-off: Workflow authors must choose review points.
- **Provide templates, in-studio eval data, and admin observability.** — Teams can test agents and control who builds them. Trade-off: Admins must monitor agents and token spend.

## Measured outcomes and stack

- **UI actions available via MCP or CLI**: 95% *(first-hand)*
- **Entities in Atlassian graph**: over 200 billion *(first-hand)*
- **Automations run monthly**: millions *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=mcp, cli, agent studio, automation workflows | enterprise=jira, jira service management, confluence

## Playbook steps

- Map every UI action to an MCP or CLI equivalent.
- Run agents under the user's identity and permissions.
- Add sensitivity rules before agents access data.
- Insert human review steps for sensitive decisions.
- Provide templates and eval data in the agent builder.
- Monitor agents, token spend, and accrued value from admin controls.
- **Trap / anti-pattern:** Letting agents access data without user identity and permission checks.
- **Trap / anti-pattern:** Pressing auto-run because the LLM appears always right.
- **Trap / anti-pattern:** Treating data provenance as an afterthought.
- **Trap / anti-pattern:** Allowing anyone to build agents without training or admin visibility.
- **Ask on scoping call:** Which UI actions must agents perform in Jira and Confluence?
- **Ask on scoping call:** Which data types require exclusion or human review?
- **Ask on scoping call:** Who is allowed to build and publish agents?
- **Ask on scoping call:** What eval data proves an agent does the right thing?
- **Ask on scoping call:** What token spend and value thresholds trigger admin action?

## Key takeaways

- Agent access is now a product requirement, not an add-on.

- Identity and permissions must travel with the agent.

- Human-in-the-loop points need templates and guidance.

- Observability for agents and token spend is required for enterprise control.

## Evidence

**T3** — Named Atlassian chief product and AI officer as podcast guest.

## Source

[Tamar Yehoshua](https://exa.ai/library/podcast/pwkt8mxsfv7/episode/w12mbnmhy3x) · CXOTalk · 2026-09-16 · Transcript via Exa Podcast Library
