---
id: "insurance-ai-agents-fail-in-production-without-sops"
title: "Insurance AI Agents Fail in Production Without SOPs and Architecture First"
author: "Rafael Broshi"
organization: "Insurtech Leadership Podcast"
date: "2026-09-01"
url: "https://exa.ai/library/podcast/dcmh95c9qqv/episode/64fvj70l74m"
source_type: "interview-podcast"
industries: ["insurance"]
problem_types: ["stakeholder-alignment", "production-monitoring-drift", "unstructured-documents", "workflow-orchestration", "agent-excessive-agency"]
software_types: ["agentic-workflow", "underwriting-assistant", "benefits-claims-processing", "rag-enterprise-search"]
platforms_used: ["palantir-foundry", "salesforce", "palantir-aip", "whatsapp", "notion-ai"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "Notch co-founder Rafael Broshi argues firms get AI return by defining processes and architecture before proof of concept. He says agents break in production when teams skip SOPs and guardrails. He describes a searchable semantic vault of past underwriting submissions and claims to give agents shared context."
key_takeaways: ["Production failure comes from undefined processes, not model choice.", "Shared, searchable context improves agent consistency.", "Early use cases should transfer skills to the internal team."]
evidence_tier: "T3"
evidence_note: "Named podcast guest, co-founder and CEO of Notch, speaking first-hand."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected AI to shortcut process work and model choice. In reality, the hard part was explaining prior decisions and breaking down processes, and agents failed as complexity and scale grew."
---

## Context

Notch co-founder Rafael Broshi argues firms get AI return by defining processes and architecture before proof of concept. He says agents break in production when teams skip SOPs and guardrails. He describes a searchable semantic vault of past underwriting submissions and claims to give agents shared context.



- **Other tools mentioned:** Notch, Hartford Steam Boiler

## What went wrong

- **Agents break in production as complexity grows** — *Root cause:* Poor architecture, undefined processes and SOPs, and unclear impact of added guardrails and guidelines
- **Demos survive but production launches fail** — *Root cause:* Teams treat AI as shortcut and skip painful process breakdown
- **Historical files are hard to query for comparable decisions** — *Root cause:* Large loan and submission files, e.g. 600 pages, are not distilled to relevant criteria
- **Regulators require explanation of prior model decisions** — *Root cause:* EU AI Act high-risk obligations and NAIC model bulletin adoption increased explainability demands

## How to respond

- **Define processes and SOPs and build architecture before scaling agents** — Guest states projects fail in production sooner than expected without this planning Trade-off: Slower start than POC-first approach
- **Distill historical loans, submissions, and claims into searchable deal, loan, and claim cards** — Cards become searchable appendices in a shared semantic graph for all tools
- **Accelerate first two to three use cases, then train internal team and provide tools for scaling** — Transfers ownership to customer team for organization-wide rollout Trade-off: Vendor does not rely on forward-deployed engineers long term

## Measured outcomes and stack

- **Share of digital transformations failed**: 75% *(unverified)*
- **States for original admitted market launch**: 47 states *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=Semantic graph vault of distilled deal, loan, and claim cards | enterprise=n/a

## Playbook steps

- Write down the process and SOPs before building the agent.
- Plan architecture and guardrails before scaling complexity.
- Distill past submissions and claims into searchable cards.
- Run first two to three use cases with vendor acceleration.
- Train internal team and hand over scaling tools.
- **Trap / anti-pattern:** Starting with a POC before defining the process.
- **Trap / anti-pattern:** Treating AI as a shortcut to process breakdown.
- **Trap / anti-pattern:** Letting agents improvise where guardrails are required.
- **Trap / anti-pattern:** Waiting for larger carriers before starting adoption.
- **Ask on scoping call:** What SOPs exist for this underwriting or claims process?
- **Ask on scoping call:** Can the team explain what the prior model or process did?
- **Ask on scoping call:** How are historical submissions stored and searched?
- **Ask on scoping call:** Which guardrails must agents never bypass?

## Key takeaways

- Production failure comes from undefined processes, not model choice.

- Shared, searchable context improves agent consistency.

- Early use cases should transfer skills to the internal team.

## Evidence

**T3** — Named podcast guest, co-founder and CEO of Notch, speaking first-hand.

## Source

[Rafael Broshi](https://exa.ai/library/podcast/dcmh95c9qqv/episode/64fvj70l74m) · Insurtech Leadership Podcast · 2026-09-01
