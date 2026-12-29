---
id: "secure-agentic-enterprise-blueprint-agent-identity"
title: "Secure Agentic Enterprise Blueprint: Agent Identity, Gateway Control, and Response"
author: "Harish Peri"
organization: "Super Data Science: ML & AI Podcast with Jon Krohn"
date: "2026-12-11"
url: "https://exa.ai/library/podcast/ybs80gy6rqg/episode/w6mj4283s9b"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["security-compliance-rbac", "agent-excessive-agency", "prompt-injection-exfiltration", "production-monitoring-drift", "stakeholder-alignment"]
software_types: ["agentic-workflow", "agent-security-guardrails"]
platforms_used: ["mcp", "salesforce", "servicenow", "openai", "anthropic-claude", "databricks-lakehouse", "huggingface"]
engagement_phases: ["discovery-scoping", "security-governance", "evaluation-hardening", "production-rollout"]
summary: "Harish Peri describes a four-question blueprint for securing AI agents. The questions are: where are my agents, what can they do, what are they doing, and how do I respond. He argues agents need their own identity with delegated access. He also argues a central gateway should authorize each tool call and issue short-lived, scoped tokens."
key_takeaways: ["Identity and authorization are the control center for agentic AI.", "A central gateway provides visibility and per-call authorization.", "Short-lived, scoped tokens limit agent access.", "Response should target tool calls and tokens, not only whole agents."]
evidence_tier: "T3"
evidence_note: "Named Okta executive as podcast guest; vendor-partnered episode."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams may assume permission checks alone prevent unintended agent actions. Peri states an agent can stay within every permission given and still do something nobody intended."
---

## Context

Harish Peri describes a four-question blueprint for securing AI agents. The questions are: where are my agents, what can they do, what are they doing, and how do I respond. He argues agents need their own identity with delegated access. He also argues a central gateway should authorize each tool call and issue short-lived, scoped tokens.



- **Other tools mentioned:** Okta, AWS, Google Cloud, Blueprint Alliance

## What went wrong

- **Shadow agents run without central knowledge.** — *Root cause:* Employees spin up agents without telling anyone.
- **Standard ways of giving agents access are broken.** — *Root cause:* Agents lack a distinct identity with delegated access.
- **Agents make thousands of API calls in minutes.** — *Root cause:* Machine-speed tool calls outpace manual visibility and authorization.
- **A misbehaving agent part can affect the whole agent.** — *Root cause:* Response options may disable the entire agent instead of one tool call.

## How to respond

- **Give agents their own identity with delegated access.** — Peri presents this as the case for controlling what agents can do. Trade-off: Requires identity and authorization design before rollout.
- **Centralize authorization in a gateway for each tool call.** — Gateway checks permission and issues a short-lived, scoped token. Trade-off: Adds a central control point that must handle latency.
- **Quarantine specific tool calls instead of disabling the whole agent.** — The rest of the agent can keep working while one tentacle is cut off. Trade-off: Requires finer-grained control and response procedures.
- **Adopt global token revocation as a fail-safe.** — A signal can turn off sessions across connected apps. Trade-off: Requires connected apps to honor revocation signals.

## Measured outcomes and stack

- **Stack:** models=n/a | orchestration/RAG=MCP authorization, central agent gateway | enterprise=Okta, AWS, Google Cloud, Salesforce, ServiceNow

## Playbook steps

- Inventory agents to answer where my agents are.
- Define agent identity and delegated access to answer what can they do.
- Use a central gateway to authorize each tool call and log activity.
- Issue short-lived tokens scoped to the agent and tool call.
- Monitor what agents are doing at machine speed.
- Prepare response actions that quarantine tool calls or revoke tokens.
- **Trap / anti-pattern:** Assume permission compliance prevents unintended actions.
- **Trap / anti-pattern:** Give agents broad or shared access instead of delegated identity.
- **Trap / anti-pattern:** Disable the whole agent when one tool call misbehaves.
- **Trap / anti-pattern:** Wait for regulation before building agent response controls.
- **Ask on scoping call:** Where are all agents, including shadow agents employees created?
- **Ask on scoping call:** What identity and delegated access does each agent have?
- **Ask on scoping call:** Which gateway authorizes each tool call?
- **Ask on scoping call:** How do you quarantine one tool call without stopping the agent?
- **Ask on scoping call:** How do you revoke agent sessions across connected apps?

## Key takeaways

- Identity and authorization are the control center for agentic AI.

- A central gateway provides visibility and per-call authorization.

- Short-lived, scoped tokens limit agent access.

- Response should target tool calls and tokens, not only whole agents.

## Evidence

**T3** — Named Okta executive as podcast guest; vendor-partnered episode.

## Source

[Harish Peri](https://exa.ai/library/podcast/ybs80gy6rqg/episode/w6mj4283s9b) · Super Data Science: ML & AI Podcast with Jon Krohn · 2026-12-11
