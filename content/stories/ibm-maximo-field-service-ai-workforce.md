---
id: "ibm-maximo-field-service-ai-workforce"
title: "When a field technician loses connectivity"
author: "Ondrej Zosiak and Kimi Jasuja"
organization: "IBM"
date: "2025-12-16"
url: "https://www.ibm.com/think/insights/preparing-workforce-operations-ai-field-service"
source_type: "playbook"
industries: ["energy-utilities", "manufacturing", "horizontal-enterprise"]
problem_types: ["data-quality-silos", "legacy-integration", "user-adoption-change-mgmt", "evaluation-measurement", "field-safety-offline"]
software_types: ["field-service-dispatch", "copilot-assistant"]
platforms_used: ["ibm-maximo", "ibm-maximo-fsm"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "production-rollout", "adoption-training"]
summary: "IBM describes how asset records support field service assistants. A technician can lose access to the work order or retrieve outdated equipment guidance."
key_takeaways: ["Store approved instructions for offline use and mark the last successful update.", "Test a work order through disconnection and reconnection."]
evidence_tier: "T4"
evidence_note: "IBM describes field service through its Maximo product. The offline recovery check is a recommendation for the reader."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

IBM Think (December 16, 2025) frames field service around a workforce cliff, citing a Manpower-group industry report that about 74% of employers report trouble securing skilled workers, a 2022 US Congressional Joint Economic Committee brief that nearly a quarter of the American workforce is 55 or older, and Handshake data via NPR that applications for technical positions among younger candidates dropped nearly 50% between 2020-2022. It is a vendor argument for Maximo, not a deployment report.

## What went wrong

- **Scheduling knowledge lives outside the system.** Rules in spreadsheets or dispatchers' heads mean static rules and intuition; IBM argues double-digit efficiency gains are left on the table 'no matter what Field Service Management (FSM) tool you use'.
- **Expertise walks out.** Experienced technicians retire faster than they can be replaced, and the best technician no longer defines service performance — how quickly every technician performs like the best does.
- **FSM without EAM is blind.** A siloed FSM can automate dispatch/scheduling but, without asset-lifecycle data, stays reactive and redundant: it optimizes workflows without understanding the equipment being serviced.

## How to respond

- **Optimize on skills, proximity, asset condition, travel windows and SLAs** continuously, reprioritizing work orders as conditions change, with human decision-making still in control via one-click intelligent recommendations.
- **Guide technicians in the field** with context-aware root-cause/next-action guidance and embedded troubleshooting, explicitly 'even in offline environments'.
- **Capture tacit expertise in real time:** prompt senior technicians on high-value, hard-to-solve cases to record the process while narrating thought process and actions, feeding searchable knowledge bases and troubleshooting models.
- **Close the loop with EAM:** asset health triggers maintenance actions, actions drive scheduling priorities, and completed-job data (time, materials, asset condition) refines future decisions.

## Playbook steps

1. Before buying dispatch AI, inventory where scheduling rules actually live (spreadsheets, heads) and whether the FSM can see asset health — if not, EAM integration is the prerequisite, not the follow-up.
2. Require offline operation as a first-class acceptance criterion for field guidance; 'works in the depot Wi-Fi' is not field coverage.
3. Design a capture workflow for senior-technician narration on hard cases from day one; knowledge transfer is the asset, not a training afterthought.
4. Judge on first-time fix, repeat visits and safety — not on dispatch automation alone.

## Key takeaways

- IBM's central claim is architectural: 'AI can't optimize what it doesn't understand' — without EAM, FSM automation is reactive at best and redundant at worst.
- Offline-ready diagnostics and context-aware next-best-action guidance are presented as the mechanism that lets less experienced technicians perform high-skill tasks with confidence.
- The workforce premise is cited externally (Manpower ~74% skilled-worker difficulty; ~1 in 4 US workers 55+; youth technical applications down ~50% 2020-2022), not measured by IBM in a deployment.
- Maximo FSM is positioned as native to the Maximo Application Suite with planning, scheduling and dispatching models; no customer outcome metrics are published in this source.

## Evidence

**T4** — IBM describes field service through its Maximo product. The offline recovery check is a recommendation for the reader.

## Source

[Ondrej Zosiak and Kimi Jasuja](https://www.ibm.com/think/insights/preparing-workforce-operations-ai-field-service) · IBM · 2025-12-16
