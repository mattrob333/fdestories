---
id: "splunk-soc-delegate-guide-bound"
title: "How Splunk decides which security tasks to delegate"
author: "Abhey Kohli"
organization: "Splunk"
date: "2026-11-05"
url: "https://www.splunk.com/en_us/blog/artificial-intelligence/how-splunk-soc-uses-agents.html"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["soc-alert-triage", "security-compliance-rbac", "evaluation-measurement", "user-adoption-change-mgmt"]
software_types: ["soc-triage-automation", "agentic-workflow"]
platforms_used: ["splunk-enterprise-security", "splunk-soar"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout", "adoption-training", "handoff-maintenance"]
summary: "Splunk’s security team describes assigning different levels of autonomy to agents. Gathering evidence and disabling an account carry very different consequences."
key_takeaways: ["Set permissions for each action and require review before disruptive changes.", "Test that a read-only investigation cannot trigger remediation."]
evidence_tier: "T2"
evidence_note: "Splunk describes three levels of autonomy in its own security operations center. The rules reflect local authority."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Splunk's Global Security Organization (GSO) runs the SOC that protects Splunk and uses itself as Customer Zero for Splunk security products: directing product teams, giving early feedback, and building its own agents against what ships natively in Splunk Enterprise Security. The post argues the useful question is not which role gets which agent, but how much autonomy a given task warrants. The same analyst may delegate enrichment in the morning, build a connector with an agent at lunch, and approve a new detection by evening.

## What went wrong

- **Role-based agent assignment.** Job titles do not map to risk: high-volume repeatable work, variable-complexity investigation, and high-judgment detection work need different supervision, not different owners.
- **Triage volume.** Triage is where volume lives; analysts start from zero on each ticket, even when the verdict is benign.
- **Playbook and connector debt.** Automation was gated by specialist skills: an analyst who knew what a playbook should do often could not build it, and a missing integration could stall work for weeks. Hand-written connectors took days or weeks of Python development.
- **Detection authoring cost.** A production detection took about two hours, much of it documentation — MITRE ATT&CK mapping, kill-chain placement, ticket annotations — leaving coverage gaps open while community intelligence waited to be converted.

## How they fixed it

- **Three autonomy modes.** Delegated autonomy (triage, enrichment, evidence gathering, routine disposition — agent works end to end); guided autonomy (investigation assistance, automation building — agent works, human steers); bounded autonomy (detection logic, response approvals, incident decisions — agent drafts, human approves before anything is committed).
- **Delegated triage.** The Triage Agent, measured on real SOC investigations from first analyst note to final disposition, cut average handle time from 15.4 to 5.6 minutes (64% faster, ~2.75x throughput). On production-like data it made zero misclassifications on benign activity, recognizing test infrastructure, maintenance windows and benign automation, and flagged insufficient evidence instead of guessing.
- **Guided builders.** Automation Builder produced a measured investigative phishing playbook in 8 minutes 31 seconds (typically hours); Connector Builder generated connectors from OpenAPI/Swagger, Postman collections, endpoint tables or plain English in a single session. Junior engineers built custom connectors and non-developers built playbooks in scored "Automation Games" whose feedback went back to the product team.
- **Bounded detection.** Detection Builder drafts context-aware SPL, title, description and ATT&CK annotations; authoring fell to under ten minutes (~12x faster), completing 75% of tasks unaided and 90% after further prompting, including migrating a live detection from the endpoint data model to EDR logs. The engineer stays the approver.

## Playbook steps

1. Classify by task autonomy, not by role: delegate, guide, or bound.
2. Measure triage from first analyst note to final disposition, and test benign classification separately from speed.
3. Treat escalation / "insufficient evidence" as a feature that earns trust, not an error.
4. Invest in response-plan quality and reachable context — in triage those moved the needle most, for analysts and agents alike.
5. Keep a second layer of review in every mode: spot-check delegated work, direct guided work, approve bounded work.
6. Lower the skill floor deliberately: give every analyst the builders, then use scored exercises to surface product feedback.

## Key takeaways

- Match agent autonomy to the task, not the job title. Delegate what is safe, supervise what is consequential.
- Speed only matters if verdicts hold up: the triage claim pairs 15.4 → 5.6 minutes with zero benign misclassifications and explicit abstention on insufficient evidence.
- Agents lower the skill floor, so more of the SOC can build connectors and automation.
- Better response plans produce better verdicts — procedure and context quality is the leverage point.

## Evidence

**T2** — Splunk describes three levels of autonomy in its own security operations center. The rules reflect local authority.

## Source

[Abhey Kohli](https://www.splunk.com/en_us/blog/artificial-intelligence/how-splunk-soc-uses-agents.html) · Splunk · 2026-11-05
