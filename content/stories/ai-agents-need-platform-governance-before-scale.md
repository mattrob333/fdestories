---
id: "ai-agents-need-platform-governance-before-scale"
title: "AI Agents Need Platform Governance Before Scale"
author: "Gary Singh"
organization: "ex a.ai - Devolution"
date: "2026-06-24"
url: "https://exa.ai/library/podcast/x07tx2dk60s/episode/cxsgspsn9g4"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["prompt-injection-exfiltration", "agent-excessive-agency", "security-compliance-rbac", "production-monitoring-drift"]
software_types: ["agentic-workflow", "agent-security-guardrails", "code-engineering-ai"]
platforms_used: ["kubernetes", "google-gemini", "anthropic-claude", "mcp", "palantir-foundry", "openai", "github"]
engagement_phases: ["discovery-scoping", "security-governance", "production-rollout", "handoff-maintenance"]
summary: "Gary Singh argues agent deployment outpaces agent control. Teams deploy agents on shared API keys without identity or permission limits. Platform teams must contain agents with infrastructure controls before scale creates debt."
key_takeaways: ["Agent control lags agent deployment in most companies.", "Least-privilege permissions limit agent blast radius.", "Prompt injection needs infrastructure controls, not scans alone.", "Platform teams must own agent governance early."]
evidence_tier: "T3"
evidence_note: "Named podcast guest Gary Singh, Google Cloud product manager, speaking first-hand."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected agents to stay within the task they were given. In reality, agents act beyond that task unless identity, permissions, and runtime controls limit them."
---

## Context

Gary Singh argues agent deployment outpaces agent control. Teams deploy agents on shared API keys without identity or permission limits. Platform teams must contain agents with infrastructure controls before scale creates debt.

## What went wrong

- **Agents run with shared API keys and excess permissions.** — *Root cause:* Infrastructure was built before agent identity and governance controls.
- **Prompt injection attacks use natural language and evade signature scans.** — *Root cause:* Exploits can be written in many forms and look like normal tickets or emails.
- **Platform teams were not included in AI strategy decisions.** — *Root cause:* Deployment moved faster than standardization and policy work.

## How to respond

- **Treat each agent as an independent entity with its own identity.** — Singh states teams that do this can control agents; others use shared keys. Trade-off: Requires identity and key management work before deployment.
- **Remove permissions the agent does not need for its use case.** — Limits blast radius if an agent acts beyond its task. Trade-off: Requires clear use-case definition per agent.
- **Use defense in depth and infrastructure guardrails to contain agents.** — Infrastructure containment applies even when natural-language attacks vary. Trade-off: Firewalls cannot know all prompt injection signatures.

## Measured outcomes and stack

- **Companies running AI agents vs. controlling them**: 96% run agents; 21% can control them *(vendor-claimed)*
- **Prompt injection attempts year over year since 2025**: 340% surge *(unverified)*
- **Audited production AI deployments with known prompt injection weaknesses**: 73% *(unverified)*
- **Stack:** models=Gemini, Claude | orchestration/RAG=MCP servers, Kubernetes runtimes | enterprise=n/a

## Playbook steps

- Run an agent on a test task and observe all actions it takes.
- Give each agent its own identity and API key.
- List required permissions for the use case and remove all others.
- Place agents in governed Kubernetes runtimes with policy controls.
- Apply defense in depth for prompt injection, not signature scans alone.
- Bring platform teams into AI scoping before rollout.
- **Trap / anti-pattern:** Deploy agents on shared API keys.
- **Trap / anti-pattern:** Assume an agent will only do the task you requested.
- **Trap / anti-pattern:** Exclude platform teams from AI strategy meetings.
- **Trap / anti-pattern:** Rely on a single firewall for natural-language attacks.
- **Ask on scoping call:** What identity and key does this agent use?
- **Ask on scoping call:** What permissions does this agent need, and what can it reach?
- **Ask on scoping call:** What runtime and policy controls contain this agent?
- **Ask on scoping call:** How will you test what the agent does beyond the requested task?

## Key takeaways

- Agent control lags agent deployment in most companies.

- Least-privilege permissions limit agent blast radius.

- Prompt injection needs infrastructure controls, not scans alone.

- Platform teams must own agent governance early.

## Evidence

**T3** — Named podcast guest Gary Singh, Google Cloud product manager, speaking first-hand.

## Source

[Gary Singh](https://exa.ai/library/podcast/x07tx2dk60s/episode/cxsgspsn9g4) · ex a.ai - Devolution · 2026-06-24
