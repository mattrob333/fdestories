---
id: "treat-ai-agents-like-employees-identity-secrets-and-blast"
title: "Treat AI Agents Like Employees: Identity, Secrets, and Blast Radius"
author: "Stephen Forte"
organization: "YPO Technology Network AI Brief"
date: "2026-05-09"
url: "https://exa.ai/library/podcast/8pjd49gvm1w/episode/l6wjq6kdn69"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["security-compliance-rbac", "agent-excessive-agency"]
software_types: ["agentic-workflow", "agent-security-guardrails"]
platforms_used: ["openai", "anthropic-claude", "microsoft-sharepoint", "slack", "confluence", "notion-ai", "github", "postgres", "mcp", "google-gemini"]
engagement_phases: ["discovery-scoping", "prototype-poc", "security-governance", "production-rollout"]
summary: "The host argues teams should treat agents like employees, not scripts. Give each agent its own identity, minimum access, and an audit trail. Use a vault, short-lived credentials, and automated secret scanning to limit blast radius."
key_takeaways: ["Treat agents like employees, not scripts.", "Blast radius grows when demos use personal admin credentials.", "Vaults, rotation, and OAuth 2 reduce long-lived secret risk.", "Automated scanning and access rosters beat vigilance."]
evidence_tier: "T3"
evidence_note: "Named host shares first-hand Build Club and client patterns on a podcast."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected a demo with broad personal admin credentials to be safe enough to ship. In reality, that access made one compromised credential able to reach the whole company."
---

## Context

The host argues teams should treat agents like employees, not scripts. Give each agent its own identity, minimum access, and an audit trail. Use a vault, short-lived credentials, and automated secret scanning to limit blast radius.



- **Other tools mentioned:** Microsoft Entra ID, Active Directory, Google Workspace, Infisical, GitGuardian, GitHub Actions, OIDC federation, Okta, SQL Server, AWS IAM

## What went wrong

- **Agents shipped with a developer's personal admin token and API keys.** — *Root cause:* Teams used broad access as the fastest path to a working demo.
- **Static secrets leaked in markdown files, code comments, notebooks, Confluence, Notion, and Slack threads.** — *Root cause:* Secrets were stored outside vaults and never scanned automatically.
- **Prototype and trial agents kept broad access after testing ended.** — *Root cause:* No roster tracked agent access, and no review revoked unused grants.

## How to respond

- **Give each production agent its own user identity, email, license, calendar, and SharePoint membership.** — Actions appear under the agent name in audit logs, and decommissioning follows normal off-boarding. Trade-off: Requires IT provisioning and identity governance work.
- **Store secrets in a vault and use one short-lived, narrowly scoped bootstrap credential with OIDC federation.** — A single leak no longer exposes long-lived credentials for the whole system. Trade-off: Setup is more complex than pasting a static admin key.
- **Use automated secret scanning across every repo and run quarterly access reviews against a central roster.** — Scanning finds leaks vigilance misses, and reviews revoke access that is no longer needed. Trade-off: First scans often surface many old secrets that need cleanup.

## Measured outcomes and stack

- **Reissue time vs breach cleanup time**: ninety days → ninety seconds *(vendor-claimed)*
- **Stack:** models=OpenAI, Anthropic | orchestration/RAG=n/a | enterprise=Microsoft Entra ID, Google Workspace, SharePoint, Slack, CRM, Postgres

## Playbook steps

- Give the agent its own identity before production rollout.
- Grant only the minimum access the agent needs.
- Record every credential, OAuth grant, share, and login in a roster.
- Store secrets in a vault and rotate them with overlap.
- Prefer OAuth 2 over static API keys where available.
- Turn on automated secret scanning across all repos.
- **Trap / anti-pattern:** Running an agent with a developer's personal admin token.
- **Trap / anti-pattern:** Sharing one API key across three repos.
- **Trap / anti-pattern:** Leaving test access open for months.
- **Trap / anti-pattern:** Keeping prototype agents undecommissioned.
- **Trap / anti-pattern:** Storing API keys in markdown, comments, notebooks, or chat threads.
- **Ask on scoping call:** Does this agent need its own identity in Entra ID or Google Workspace?
- **Ask on scoping call:** What is the minimum access this agent needs, by system?
- **Ask on scoping call:** Where is every credential for this agent recorded?
- **Ask on scoping call:** Who reviews and revokes access when the agent is retired?

## Key takeaways

- Treat agents like employees, not scripts.

- Blast radius grows when demos use personal admin credentials.

- Vaults, rotation, and OAuth 2 reduce long-lived secret risk.

- Automated scanning and access rosters beat vigilance.

## Evidence

**T3** — Named host shares first-hand Build Club and client patterns on a podcast.

## Source

[Stephen Forte](https://exa.ai/library/podcast/8pjd49gvm1w/episode/l6wjq6kdn69) · YPO Technology Network AI Brief · 2026-05-09
