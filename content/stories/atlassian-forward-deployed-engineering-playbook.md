---
id: "atlassian-forward-deployed-engineering-playbook"
title: "Atlassian Forward Deployed Engineering Playbook: Enterprise AI Production Lessons"
author: "Atlassian Engineering"
organization: "Atlassian"
date: "unknown"
url: "https://atlassianblog.wpengine.com/wp-content/uploads/2026/10/the-atlassian-forward-deployed-engineering-playbook.pdf"
source_type: "playbook"
industries: ["telecom", "financial-services", "manufacturing"]
problem_types: ["security-compliance-rbac", "workflow-orchestration", "user-adoption-change-mgmt", "latency-cost", "evaluation-measurement"]
software_types: ["itsm-case-resolution", "agentic-workflow", "rag-enterprise-search"]
platforms_used: ["atlassian-rovo", "jira", "mcp", "slack", "confluence", "github"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "Atlassian reports lessons from 100+ enterprise customers and 80+ production AI agents. The playbook argues teams should pick frequent, painful, measurable problems. It also argues governance, workflow embedding, and system economics must be designed from day one."
key_takeaways: ["Governance must be part of the architecture, not a later add-on.", "Permission-aware context improves triage accuracy over generic assistants.", "Sustained adoption depends on embedding AI in existing collaboration workflows.", "Production value requires system-level economics, not model performance alone."]
evidence_tier: "T4"
evidence_note: "Vendor playbook with unnamed customer claims and vendor-reported results."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected pilots to scale after technical success. In practice, pilots stalled when permissions, security, and audit controls were added after the build."
---

## Context

Atlassian reports lessons from 100+ enterprise customers and 80+ production AI agents. The playbook argues teams should pick frequent, painful, measurable problems. It also argues governance, workflow embedding, and system economics must be designed from day one.

- **Other tools mentioned:** Teamwork Graph, Forge, Jira Service Management, Rovo agents

## What went wrong

- **Technically successful pilots stalled before production.** — *Root cause:* Governance questions about data access, permissions, and actions were addressed after the build.
- **Off-the-shelf agents failed in enterprise environments.** — *Root cause:* Agents lacked necessary context, integrations, and guardrails.
- **AI assistant produced frequent incorrect routing of technical service tickets.** — *Root cause:* The previous solution lacked grounding in JSM and Teamwork Graph context.

## How to respond

- **Use a Read, Draft, Act progression. Start with search and summarization, then human-approved drafts, then bounded automation.** — Guardrails could expand as the organization gained confidence in controls. Trade-off: Slower initial autonomy in exchange for trust and control.
- **Build permission-aware agents that validate permissions at every step.** — Agents could not access or infer restricted information across connected systems. Trade-off: Requires centralized controls for agents, connectors, data sources, and actions.
- **Ground triage agents in JSM and Teamwork Graph context.** — The customer found results more accurate and replaced its previous solution. Trade-off: Requires integration with existing service and organizational data.

## Measured outcomes and stack

- **Mean time to resolution for tier-1 and tier-2 issues**: 18 days → 10 minutes *(vendor-claimed)*
- **Direct support cost savings**: $20M+ saved *(vendor-claimed)*
- **Triage effort reduction**: ~50% less *(vendor-claimed)*
- **Hours saved per year across 20+ teams**: 6,700+ hours *(vendor-claimed)*
- **Pages archived by Rovo agent**: ~600,000 pages *(vendor-claimed)*
- **Custom development cost savings for telecom planning agent**: $1M saved *(vendor-claimed)*
- **Stack:** models=n/a | orchestration/RAG=Teamwork Graph, Rovo, Forge | enterprise=Jira, Jira Service Management, 100+ connectors

## Playbook steps

- Pick frequent, painful, measurable problems. Work backward to the AI solution.
- Build permissions, security, and auditability into the architecture from day one.
- Start with Read tasks. Move to Draft with human approval. Then automate bounded Act tasks.
- Embed AI in existing tools and workflows where people already collaborate.
- Reuse context and match compute to the task. Measure AI against the work it replaces.
- Deliver a working agent in a secure sandbox for evaluation before scaling.
- **Trap / anti-pattern:** Adding governance after the build instead of before it.
- **Trap / anti-pattern:** Dropping off-the-shelf agents into enterprise environments without context or guardrails.
- **Trap / anti-pattern:** Prioritizing novel use cases over high-frequency, measurable friction.
- **Trap / anti-pattern:** Optimizing only the model instead of the full system and its economics.
- **Ask on scoping call:** Which workflow is frequent, painful, and measurable?
- **Ask on scoping call:** What data can the agent see, and which permissions does it inherit?
- **Ask on scoping call:** What actions can the agent take, and who approves them?
- **Ask on scoping call:** Which existing tools and workflows should the agent embed in?
- **Ask on scoping call:** What work does the AI replace, and how will savings be measured?

## Key takeaways

- Governance must be part of the architecture, not a later add-on.

- Permission-aware context improves triage accuracy over generic assistants.

- Sustained adoption depends on embedding AI in existing collaboration workflows.

- Production value requires system-level economics, not model performance alone.

## Evidence

**T4** — Vendor playbook with unnamed customer claims and vendor-reported results.

## Source

[Atlassian Engineering](https://atlassianblog.wpengine.com/wp-content/uploads/2026/10/the-atlassian-forward-deployed-engineering-playbook.pdf) · Atlassian · unknown
