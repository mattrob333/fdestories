---
id: "microsoft-noaa-framework-for-autonomous-telco-networks"
title: "Microsoft NOAA framework for autonomous telco networks"
author: "Rick Lievano"
organization: "ex a.ai / Telco in 20"
date: "2026-01-20"
url: "https://exa.ai/library/podcast/77x3b4r1lcs/episode/zs42rxrp9qk"
source_type: "interview-podcast"
industries: ["telecom"]
problem_types: ["security-compliance-rbac", "data-quality-silos", "semantic-business-logic", "hallucination-reliability", "agent-excessive-agency"]
software_types: ["agentic-workflow", "sre-incident-investigation", "agent-security-guardrails"]
platforms_used: ["azure", "palantir-foundry", "anthropic-claude", "microsoft-copilot-studio", "aws-bedrock"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "Microsoft guest Rick Lievano described a network operations agent framework for telcos. Agents use curated, engineer-vetted prompts, read-only defaults, and tight RBAC. He cited T-Mobile self-healing network work and AT&T operating over 400 agents."
key_takeaways: ["Governance blocks agent scale more than model capability.", "Curated prompts and RBAC make agent actions deterministic and auditable.", "An ontology prevents semantic drift across many agents.", "Self-healing actions must be pre-approved before an outage."]
evidence_tier: "T3"
evidence_note: "Named Microsoft CTO guest on a podcast; claims are first-hand vendor statements, not independent verification."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected to deploy many agents quickly. In practice, weak governance and fragmented data stopped deployments until controls and shared definitions were in place."
---

## Context

Microsoft guest Rick Lievano described a network operations agent framework for telcos. Agents use curated, engineer-vetted prompts, read-only defaults, and tight RBAC. He cited T-Mobile self-healing network work and AT&T operating over 400 agents.



- **Other tools mentioned:** NOAA framework, NetAI

## What went wrong

- **IT executives stopped deploying AI agents until governance was under control.** — *Root cause:* Weak AI governance and low organizational readiness for hundreds of agents.
- **AT&T had 400 agents with little visibility into actions and access.** — *Root cause:* Agents lacked a shared operating model and canonical business definitions.
- **Telcos struggled with fragmented, siloed data.** — *Root cause:* Data was spread across systems without a common state.

## How to respond

- **Constrain each agent to approved actions with read-only defaults and pre-approved repair actions.** — Tight RBAC limited agent access to intended systems and actions. Trade-off: Less autonomous flexibility for faster, safer control.
- **Use engineer-vetted, curated prompts to make agent actions deterministic.** — Deterministic prompts reduced unpredictable agent behavior. Trade-off: More upfront engineering review per prompt.
- **Use an ontology as a semantic foundation with one canonical definition per business term.** — All agents used the same definition instead of guessing locally. Trade-off: Requires agreement on definitions across teams and systems.
- **Build a self-healing network where surviving towers retilt antennas and adjust power after a site goes dark.** — The network acted without waiting for an engineer to arrive. Trade-off: Requires pre-approved autonomous repair actions.

## Measured outcomes and stack

- **Incidents handled vs humans**: 40% more incidents *(vendor-claimed)*
- **Root cause analysis speed**: 80% faster *(vendor-claimed)*
- **Time to repair**: 25% reduction *(vendor-claimed)*
- **Agents deployed at AT&T**: over 400 agents *(vendor-claimed)*
- **Stack:** models=n/a | orchestration/RAG=NOAA framework, curated prompts | enterprise=Azure, network operations systems

## Playbook steps

- Define one canonical ontology before scaling agents.
- Use curated, engineer-vetted prompts for agent actions.
- Set read-only defaults and pre-approved repair actions.
- Apply tight RBAC for every agent and system.
- Package controls into a reusable network operations agent framework.
- Test self-healing actions on surviving network sites.
- **Trap / anti-pattern:** Deploying hundreds of agents without governance or visibility.
- **Trap / anti-pattern:** Letting each agent guess business terms like subscriber or churn risk.
- **Trap / anti-pattern:** Allowing agents broad write access by default.
- **Trap / anti-pattern:** Scaling AI before fixing fragmented data state.
- **Ask on scoping call:** How many agents exist and what can each one access?
- **Ask on scoping call:** Which actions are read-only and which are pre-approved repairs?
- **Ask on scoping call:** What canonical definitions will all agents share?
- **Ask on scoping call:** Where does network and subscriber data reside and who can access it?

## Key takeaways

- Governance blocks agent scale more than model capability.

- Curated prompts and RBAC make agent actions deterministic and auditable.

- An ontology prevents semantic drift across many agents.

- Self-healing actions must be pre-approved before an outage.

## Evidence

**T3** — Named Microsoft CTO guest on a podcast; claims are first-hand vendor statements, not independent verification.

## Source

[Rick Lievano](https://exa.ai/library/podcast/77x3b4r1lcs/episode/zs42rxrp9qk) · ex a.ai / Telco in 20 · 2026-01-20
