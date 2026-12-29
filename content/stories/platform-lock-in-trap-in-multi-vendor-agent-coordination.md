---
id: "platform-lock-in-trap-in-multi-vendor-agent-coordination"
title: "Platform Lock-In Trap in Multi-Vendor Agent Coordination"
author: "Michael Fauscette"
organization: "Arion Research LLC"
date: "2026-11-18"
url: "https://www.arionresearch.com/blog/the-platform-lock-in-trap"
source_type: "engineering-blog"
industries: ["insurance"]
problem_types: ["dependency-lock-in", "workflow-orchestration", "security-compliance-rbac", "stakeholder-alignment"]
software_types: ["agentic-workflow"]
platforms_used: ["salesforce-agentforce", "servicenow", "microsoft-copilot-studio", "mcp", "salesforce", "sap-s4hana", "anthropic-claude", "langgraph", "crewai", "azure"]
engagement_phases: ["discovery-scoping", "data-integration", "security-governance", "production-rollout"]
summary: "A global insurer ran agents on Salesforce Agentforce, ServiceNow, SAP, and Microsoft Copilot Studio. Protocols passed messages but did not coordinate governance, identity, or permissions across platforms. The article argues vendors open model and protocol layers while locking in orchestration, identity, and governance."
key_takeaways: ["Protocols solve connectivity, not governance.", "Orchestration, identity, and governance configurations create the deepest lock-in.", "An enterprise-owned coordination layer needs organizational authority, not only technology."]
evidence_tier: "T4"
evidence_note: "Named analyst at a research vendor; insurance example is presented without independent verification."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected a Microsoft orchestration layer to coordinate agents across vendors. In practice, governance policies did not extend into Salesforce, SAP agent identity could not be verified, and ServiceNow created a competing control layer."
---

## Context

A global insurer ran agents on Salesforce Agentforce, ServiceNow, SAP, and Microsoft Copilot Studio. Protocols passed messages but did not coordinate governance, identity, or permissions across platforms. The article argues vendors open model and protocol layers while locking in orchestration, identity, and governance.



- **Other tools mentioned:** Joule Studio, ServiceNow AI Control Tower, Agentforce 360, Headless 360, Entra, A2A protocol

## What went wrong

- **Microsoft governance policies did not extend to actions taken by Salesforce agents inside Salesforce.** — *Root cause:* Protocol connectivity handled message passing but not cross-platform policy enforcement.
- **Orchestration layer could not verify SAP agent permissions against the enterprise identity framework.** — *Root cause:* Bidirectional agent identity model had not reached general availability.
- **ServiceNow AI Control Tower overlapped with and sometimes contradicted the Microsoft coordination layer.** — *Root cause:* Each vendor platform included its own cross-platform governance layer.

## How to respond

- **Use vendor platforms for execution while keeping coordination, governance, and arbitration under enterprise control.** — The article presents this as the pattern that preserves strategic flexibility without rebuilding execution platforms. Trade-off: Enterprise-owned coordination increases operational cost versus a single-vendor estate.
- **Map coordination to five Agent Service Bus functions: identity and trust, message routing, state management, conflict arbitration, and policy enforcement.** — The functions separate coordination duties from vendor execution platforms. Trade-off: Open protocols and gateways alone do not provide registry, policy enforcement, audit integration, or governance authority.

## Measured outcomes and stack

- **Maintenance and compliance share of agent deployment TCO**: 20 to 50% *(vendor-claimed)*
- **Share of AI value from people, process, and behavior change**: 70% *(vendor-claimed)*
- **Organizations successfully scaling multi-agent systems across departments**: 3% *(vendor-claimed)*
- **Organizations capturing meaningful value from AI at scale**: about 6% *(vendor-claimed)*
- **Headless 360 MCP tools exposed by Salesforce**: more than 60 *(vendor-claimed)*
- **Stack:** models=n/a | orchestration/RAG=Microsoft Copilot Studio orchestration layer, MCP, A2A protocol | enterprise=Salesforce Agentforce, ServiceNow, SAP

## Playbook steps

- Inventory which vendor owns execution, identity, orchestration, governance, and audit for each agent.
- Test whether governance policies enforce inside each vendor platform, not only at the orchestration layer.
- Verify agent identity and permissions against the enterprise identity framework before rollout.
- Avoid overlapping vendor control towers that can contradict each other.
- Keep coordination, governance, and arbitration under enterprise control while vendors handle execution.
- Build decision authority and proportional governance alongside the technical coordination layer.
- **Trap / anti-pattern:** Treating MCP or A2A message passing as coordination.
- **Trap / anti-pattern:** Picking one vendor as coordination hub and assuming its policies govern other vendors' agents.
- **Trap / anti-pattern:** Assuming model interchangeability removes platform lock-in.
- **Trap / anti-pattern:** Exporting workflow and governance configurations and expecting re-import on another platform.
- **Ask on scoping call:** Which platform enforces policy when an agent acts inside another vendor's system?
- **Ask on scoping call:** How does the coordination layer verify agent identity and permissions?
- **Ask on scoping call:** Which vendor control tower has authority when governance layers conflict?
- **Ask on scoping call:** What must be rebuilt if the orchestration layer changes?

## Key takeaways

- Protocols solve connectivity, not governance.

- Orchestration, identity, and governance configurations create the deepest lock-in.

- An enterprise-owned coordination layer needs organizational authority, not only technology.

## Evidence

**T4** — Named analyst at a research vendor; insurance example is presented without independent verification.

## Source

[Michael Fauscette](https://www.arionresearch.com/blog/the-platform-lock-in-trap) · Arion Research LLC · 2026-11-18
