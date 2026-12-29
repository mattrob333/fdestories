---
id: "stripe-kai-internal-ai-agent-with-projects-skills"
title: "Stripe Kai: Internal AI Agent With Projects, Skills, and Tool Policies"
author: "Sharadh Krishnamurthy"
organization: "How I AI"
date: "unknown"
url: "https://www.youtube.com/watch?v=AbZODZ_4VaM"
source_type: "interview-podcast"
industries: ["financial-services"]
problem_types: ["agent-excessive-agency", "security-compliance-rbac", "latency-cost", "data-quality-silos", "user-adoption-change-mgmt"]
software_types: ["agentic-workflow", "copilot-assistant", "text-to-sql-analytics"]
platforms_used: ["salesforce", "slack", "google-gemini", "stripe", "notion-ai"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "security-governance"]
summary: "Stripe built Kai as an internal company agent. Kai uses projects to set context, default models, and safety controls. Kai uses skills and tool policies to limit agent actions. A human-in-the-loop flow confirms sensitive tool actions."
key_takeaways: ["Projects set context and controls before the agent runs.", "Tool policies stop rogue actions without blocking all tools.", "Data triage reduces brute-force queries.", "Skill governance lets teams share automations safely."]
evidence_tier: "T3"
evidence_note: "Named Stripe engineering manager interviewed as podcast guest about Kai."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected agents to work with broad tool access. Agents instead acted creatively and sometimes went rogue. The team added restrictions to prevent harm to core systems."
---

## Context

Stripe built Kai as an internal company agent. Kai uses projects to set context, default models, and safety controls. Kai uses skills and tool policies to limit agent actions. A human-in-the-loop flow confirms sensitive tool actions.



- **Other tools mentioned:** Kai

## What went wrong

- **Agents went rogue and nearly took down core systems.** — *Root cause:* Agents amplified failure modes and used tools creatively without limits.
- **Sensitive HR data could be placed in a public Google document.** — *Root cause:* Tool access was not scoped to workload sensitivity.
- **Agents brute-forced data queries when uncertain.** — *Root cause:* Data warehouse needed to handle high-volume agent queries.
- **Users needed expensive models for jobs that did not need them.** — *Root cause:* Model choice was not set by workload context.

## How they fixed it

- **Created projects to define purpose, default model, and safety controls.** — Few knowledgeable owners set cost, performance, and latency choices once. Trade-off: Requires project owners to set boundaries in advance.
- **Added tool policies and human-in-the-loop confirmation for sensitive tools.** — Sensitive actions require confirmation without blocking all tool use. Trade-off: Adds friction for sensitive actions only.
- **Built a three-layer data triage: existing reports, analytics layer, then data catalog.** — Agents first use blessed metrics and standard queries before writing new queries. Trade-off: Requires curated analytics layer and catalog tiering.
- **Built a skill-building platform for teams to share automations and workflows.** — Teams share tested skills instead of rebuilding each workflow. Trade-off: Requires skill quality and governance investment.

## Measured outcomes and stack

- **Stack:** models=n/a | orchestration/RAG=skills, skill routing, projects | enterprise=data warehouse, data catalog, analytics layer, dashboards

## Playbook steps

- Define a project for each work context.
- Set the default model and block unneeded expensive models.
- List sensitive tools and require human confirmation.
- Publish a blessed analytics layer for key metrics.
- Route data requests through reports, then analytics, then catalog.
- Share approved skills across teams through a skill platform.
- **Trap / anti-pattern:** Give agents broad tool access without workload-specific policies.
- **Trap / anti-pattern:** Apply one permission set to every session regardless of context.
- **Trap / anti-pattern:** Let agents write direct queries before checking existing reports.
- **Trap / anti-pattern:** Require every user to choose model and safety settings daily.
- **Ask on scoping call:** Which workloads handle sensitive data?
- **Ask on scoping call:** Which tools require human confirmation?
- **Ask on scoping call:** Which metrics belong in the blessed analytics layer?
- **Ask on scoping call:** Which default model fits each project?
- **Ask on scoping call:** Who owns safety and cost settings for each project?

## Key takeaways

- Projects set context and controls before the agent runs.

- Tool policies stop rogue actions without blocking all tools.

- Data triage reduces brute-force queries.

- Skill governance lets teams share automations safely.

## Evidence

**T3** — Named Stripe engineering manager interviewed as podcast guest about Kai.

## Source

[Sharadh Krishnamurthy](https://www.youtube.com/watch?v=AbZODZ_4VaM) · How I AI · unknown
