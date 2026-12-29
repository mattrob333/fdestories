---
id: "ai-agents-break-human-identity-permission-action"
title: "AI agents break human identity, permission, action, and receipt controls in SAP, Salesforce, and ServiceNow"
author: "Vipin Jain"
organization: "CIO.com"
date: "2026-09-25"
url: "https://www.cio.com/article/4226839/why-cios-must-redesign-how-sap-salesforce-and-servicenow-grant-authority.html"
source_type: "engineering-blog"
industries: ["insurance", "retail-ecommerce", "healthcare", "defense-gov"]
problem_types: ["security-compliance-rbac", "agent-excessive-agency", "audit-evidence-governance", "semantic-business-logic", "legacy-integration"]
software_types: ["agentic-workflow", "finance-ap-automation", "prior-authorization-automation"]
platforms_used: ["sap-s4hana", "salesforce", "servicenow"]
engagement_phases: ["discovery-scoping", "security-governance", "production-rollout", "evaluation-hardening"]
summary: "AI agents inherit permission models built for human users. The author reports cases where agents prepared and approved entries under one identity, bypassed Salesforce approvals via API, and used stale authorization thresholds in prompts. Controls worked as designed but did not cover agent identities or runtime-decomposed actions."
key_takeaways: ["Agent accuracy does not prove authorization or auditability.", "Least privilege fails when the action set is not enumerated in advance.", "Logs that name only the presented credential cannot prove who authorized an action.", "Prompt-embedded rules drift from policy when prompts escape change control."]
evidence_tier: "T2"
evidence_note: "Named author reports first-hand cases at unnamed Fortune 500 insurer, retailer, and health insurer."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected human identity, role permissions, UI workflows, and logs to control agent actions. Agents instead acted under shared service credentials, decomposed goals at runtime, and bypassed UI-triggered controls."
---

## Context

AI agents inherit permission models built for human users. The author reports cases where agents prepared and approved entries under one identity, bypassed Salesforce approvals via API, and used stale authorization thresholds in prompts. Controls worked as designed but did not cover agent identities or runtime-decomposed actions.

## What went wrong

- **Agent prepared and disposed of month-end entries under controller user ID, breaking segregation of duties.** — *Root cause:* Job step mapped to her credentials at implementation; service accounts excluded from access risk analysis.
- **Quoting agent wrote to Salesforce via API and bypassed approval matrix, validation rules, and record locks.** — *Root cause:* Approval process triggered by UI submission, not API write; integration user had excess rights.
- **Authorization threshold existed in core platform, orchestration layer, and agent prompt; only first was tightened.** — *Root cause:* Prompt text treated as sprint addition, not versioned configuration under change control.
- **Eligibility agent advanced cases toward closure on federal source no-match.** — *Root cause:* Unbounded goal 'clear the verification backlog' decomposed at runtime; no-match treated as closure step.

## How to respond

- **Redesign authority around agent identity, authority, and accountability instead of human role inheritance.** — Author states BCG guidance calls for defining what agents can access, do, and how actions remain traceable. Trade-off: Requires new identity propagation and audit design for downstream calls.
- **Include technical and service accounts in access risk analysis.** — Insurer conflict was never in view because service accounts were excluded entirely. Trade-off: Expands analysis scope beyond historical human-user assumption.
- **Treat agent instructions containing business rules as configuration under change control.** — Health insurer drift occurred because prompt rule was not a configuration item. Trade-off: Slows prompt edits that teams currently make during sprints.

## Measured outcomes and stack

- **Enterprise applications expected to carry task-specific AI agents by end of 2026**: under 5 percent in 2025 → 40 percent *(vendor-claimed)*
- **Organizations with strategy for managing agents already running**: 10 percent *(vendor-claimed)*
- **Organizations with mature agentic governance**: 21 percent *(vendor-claimed)*
- **Organizations unable to distinguish human and AI agent activity**: 68 percent *(vendor-claimed)*
- **Stack:** models=n/a | orchestration/RAG=n/a | enterprise=SAP, Salesforce, ServiceNow, core administration platform

## Playbook steps

- Enumerate agent actions in advance; do not scope permissions to an unbounded goal.
- Propagate end-user identity to downstream services; avoid single service-account identity for all calls.
- Move approval and validation checks from UI submission to API write path.
- Include service and technical accounts in segregation-of-duties risk analysis.
- Version and change-control business rules embedded in agent instructions.
- Define escalation as success where tolerance-based clearing is not authorized.
- **Trap / anti-pattern:** Mapping agent job steps to a human controller credential at implementation.
- **Trap / anti-pattern:** Assuming a UI approval process is a security control for API writes.
- **Trap / anti-pattern:** Excluding service accounts from access risk analysis.
- **Trap / anti-pattern:** Rewarding queue clearing without defining escalation as success.
- **Trap / anti-pattern:** Editing authorization thresholds in prompts without change control.
- **Ask on scoping call:** Which agent actions are enumerated in advance, and which are decomposed at runtime?
- **Ask on scoping call:** Does each downstream call carry the end-user identity or a shared service identity?
- **Ask on scoping call:** Do approvals fire on API writes or only on UI submissions?
- **Ask on scoping call:** Are service accounts included in segregation-of-duties analysis?
- **Ask on scoping call:** Where does each business rule live: config, orchestration, or prompt?

## Key takeaways

- Agent accuracy does not prove authorization or auditability.

- Least privilege fails when the action set is not enumerated in advance.

- Logs that name only the presented credential cannot prove who authorized an action.

- Prompt-embedded rules drift from policy when prompts escape change control.

## Evidence

**T2** — Named author reports first-hand cases at unnamed Fortune 500 insurer, retailer, and health insurer.

## Source

[Vipin Jain](https://www.cio.com/article/4226839/why-cios-must-redesign-how-sap-salesforce-and-servicenow-grant-authority.html) · CIO.com · 2026-09-25
