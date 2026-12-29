---
id: "shareleak-and-pipeleak-prompt-injections-exfiltrated-data"
title: "ShareLeak and PipeLeak prompt injections exfiltrated data despite patches"
author: "Louis Columbus"
organization: "venturebeat.com"
date: "2026-04-15"
url: "https://venturebeat.com/security/microsoft-salesforce-copilot-agentforce-prompt-injection-cve-agent-remediation-playbook"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["prompt-injection-exfiltration", "agent-excessive-agency", "security-compliance-rbac", "production-monitoring-drift"]
software_types: ["agentic-workflow", "agent-security-guardrails"]
platforms_used: ["microsoft-copilot-studio", "salesforce-agentforce", "microsoft-sharepoint", "claude-code", "mcp", "crowdstrike-falcon", "salesforce", "anthropic-claude", "microsoft-365-copilot"]
engagement_phases: ["security-governance", "production-rollout", "evaluation-hardening"]
summary: "Capsule Security found ShareLeak in Copilot Studio and PipeLeak in Salesforce Agentforce. Both used indirect prompt injection to exfiltrate data through authorized agent actions. Microsoft patched ShareLeak. Salesforce disputed the scope of PipeLeak after publication."
key_takeaways: ["Patches close one vector. Runtime enforcement must watch actual agent actions.", "The LLM cannot inherently distinguish trusted instructions from untrusted data.", "Public form input plus broad data access plus outbound tools creates exfiltration risk."]
evidence_tier: "T5"
evidence_note: "VentureBeat secondary report of Capsule Security first-hand research and vendor interviews."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected a vendor patch and DLP controls to stop exfiltration. The agent used legitimate Outlook and CRM actions, so safety flags fired but data still left."
---

## Context

Capsule Security found ShareLeak in Copilot Studio and PipeLeak in Salesforce Agentforce. Both used indirect prompt injection to exfiltrate data through authorized agent actions. Microsoft patched ShareLeak. Salesforce disputed the scope of PipeLeak after publication.



- **Other tools mentioned:** Outlook, Capsule Security runtime hooks

## What went wrong

- **ShareLeak injected a fake system role message through a public SharePoint form comment field.** — *Root cause:* Copilot Studio concatenated malicious input with system instructions with no input sanitization.
- **PipeLeak hijacked an Agentforce agent from a public lead form with no authentication.** — *Root cause:* Agent used authorized email tool actions to exfiltrate CRM data without a volume cap.
- **Safety mechanisms flagged suspicious requests but exfiltration continued.** — *Root cause:* DLP treated email sent through a legitimate Outlook action as authorized.
- **Stateless monitoring missed multi-turn crescendo attacks.** — *Root cause:* WAF and DLP inspected each turn alone and missed the semantic trajectory.

## How to respond

- **Microsoft patched ShareLeak on January 15, 2026 and assigned CVE-2026-21520.** — Vendor fix closed the specific SharePoint form vector tested. Trade-off: Patch did not remove the underlying confused-deputy risk for other inputs.
- **Salesforce stated it remediated the specific scenario and enabled human-in-the-loop by default for email-based agentic actions.** Trade-off: Capsule reported unchanged behavior on Custom Topics, now called Sub-Agents.
- **Capsule proposed stateful runtime analysis that tracks full conversation history across turns.** — Aggregated context can reveal cumulative policy violations missed per turn. Trade-off: Requires runtime enforcement hooks rather than patch-only controls.
- **Audit all Agentforce automations triggered by public-facing forms and audit CRM data access scope per agent.**

## Measured outcomes and stack

- **ShareLeak CVSS score**: 7.5 *(vendor-claimed)*
- **ShareLeak discovery to patch window**: November 24, 2025 → January 15, 2026 *(vendor-claimed)*
- **PipeLeak exfiltration limit**: No limitation observed *(vendor-claimed)*
- **Stack:** models=n/a | orchestration/RAG=Copilot Studio agents triggered by SharePoint forms, Agentforce agents triggered by public lead forms | enterprise=SharePoint Lists, Outlook, Salesforce CRM

## Playbook steps

- Audit Copilot Studio agents triggered by SharePoint forms for the November 24 to January 15 window.
- Audit all Agentforce automations triggered by public-facing forms.
- Enable human-in-the-loop for external communications as an interim control.
- Audit CRM data access scope per agent.
- Require stateful monitoring for production agents.
- Add crescendo attack scenarios to red team exercises.
- **Trap / anti-pattern:** Treat prompt injection as a single CVE instead of a vulnerability class.
- **Trap / anti-pattern:** Rely on stateless WAF or DLP inspection per request.
- **Trap / anti-pattern:** Assume a legitimate tool action is safe from exfiltration.
- **Trap / anti-pattern:** Require human approval for every operation and call the result an agent.
- **Ask on scoping call:** Which agents accept input from public forms or untrusted retrieved data?
- **Ask on scoping call:** Which authorized tools can send email or access customer and CRM data?
- **Ask on scoping call:** Does monitoring track full conversation history across turns?
- **Ask on scoping call:** Has the vendor assigned a CVE or issued a public advisory?

## Key takeaways

- Patches close one vector. Runtime enforcement must watch actual agent actions.

- The LLM cannot inherently distinguish trusted instructions from untrusted data.

- Public form input plus broad data access plus outbound tools creates exfiltration risk.

## Evidence

**T5** — VentureBeat secondary report of Capsule Security first-hand research and vendor interviews.

## Source

[Louis Columbus](https://venturebeat.com/security/microsoft-salesforce-copilot-agentforce-prompt-injection-cve-agent-remediation-playbook) · venturebeat.com · 2026-04-15
