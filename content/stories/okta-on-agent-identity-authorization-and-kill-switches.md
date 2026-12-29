---
id: "okta-on-agent-identity-authorization-and-kill-switches"
title: "Okta on Agent Identity, Authorization, and Kill Switches"
author: "Harish Peri"
organization: "exa.ai"
date: "2026-06-25"
url: "https://exa.ai/library/podcast/f7khnql8yb1/episode/qk9jn879v2r"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["agent-excessive-agency", "prompt-injection-exfiltration", "security-compliance-rbac", "production-monitoring-drift"]
software_types: ["agentic-workflow", "agent-security-guardrails"]
platforms_used: ["mcp", "openai-codex", "anthropic-claude", "salesforce"]
engagement_phases: ["discovery-scoping", "security-governance", "production-rollout"]
summary: "Harish Peri states agents differ from deterministic software because a large language model can be manipulated or hallucinate. He frames agent access as an authorization problem at the application layer. He argues controls must verify each agent action on behalf of a user at that moment."
key_takeaways: ["Agent security is primarily an identity and authorization problem.", "Verify each agent action, not only the initial login.", "Reserve human approval for high-risk, regulated actions.", "Cross-organization agent identity standards remain incomplete."]
evidence_tier: "T3"
evidence_note: "Named Okta AI security lead interviewed as podcast guest."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams may treat agents like deterministic software or add human approval everywhere. Peri states agents need action-level authorization, and approval everywhere removes agency and benefits."
---

## Context

Harish Peri states agents differ from deterministic software because a large language model can be manipulated or hallucinate. He frames agent access as an authorization problem at the application layer. He argues controls must verify each agent action on behalf of a user at that moment.



- **Other tools mentioned:** Okta

## What went wrong

- **Shadow agents deployed without full visibility or control** — *Root cause:* Enterprises race to deploy agents before identity and authorization controls keep up
- **Prompt injection through agent chat interfaces** — *Root cause:* Chat interface opens a new attack vector into the organization
- **Agents act outside guardrails or with excessive agency** — *Root cause:* Authorization is not checked per action, user, and moment in time
- **No settled standard for cross-organization agent identity** — *Root cause:* Identity issued by a single provider does not cross trust boundaries

## How to respond

- **Apply coarse and fine grain authorization at the application layer** — Peri states authorization must decide if an agent may execute an action or access data on behalf of a user Trade-off: Requires signals from other cybersecurity stack components
- **Use human-in-the-loop only for a limited subset of high-risk situations** — Examples include moving money, updating a SOX control database, and changing an address Trade-off: Designer must identify risky actions up front
- **Use cryptographically provable, user-bound identity such as DPoP across trust boundaries** — Proves the agent acts on behalf of a specific user when crossing boundaries Trade-off: Standards such as SPIFFE, INSPIRE, and NTLS need wider adoption

## Measured outcomes and stack

- **Stack:** models=n/a | orchestration/RAG=MCP access hooks | enterprise=Finance systems, HR systems, SaaS vendor agents

## Playbook steps

- Inventory agents, including shadow agents and sub-agents.
- Map each agent access hook, including MCP and other resource access.
- Define per-action authorization by user, action, data, and time.
- Select a small set of high-risk actions for human approval.
- Plan kill switch and revocation controls for agent access.
- Use user-bound proof of possession for cross-trust-boundary agent calls.
- **Trap / anti-pattern:** Treating agents as deterministic if-then software.
- **Trap / anti-pattern:** Adding human approval to every action.
- **Trap / anti-pattern:** Securing only the network or endpoint layer and ignoring application-layer authorization.
- **Trap / anti-pattern:** Assuming a single identity provider identity works across organizations.
- **Ask on scoping call:** Which agents exist, who deployed them, and what systems can they access?
- **Ask on scoping call:** Which actions move money, change regulated records, or change addresses?
- **Ask on scoping call:** What signals prove an agent acts on behalf of a specific user?
- **Ask on scoping call:** How do you revoke or stop an agent quickly?

## Key takeaways

- Agent security is primarily an identity and authorization problem.

- Verify each agent action, not only the initial login.

- Reserve human approval for high-risk, regulated actions.

- Cross-organization agent identity standards remain incomplete.

## Evidence

**T3** — Named Okta AI security lead interviewed as podcast guest.

## Source

[Harish Peri](https://exa.ai/library/podcast/f7khnql8yb1/episode/qk9jn879v2r) · exa.ai · 2026-06-25
