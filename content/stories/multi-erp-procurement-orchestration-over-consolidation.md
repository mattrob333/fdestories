---
id: "multi-erp-procurement-orchestration-over-consolidation"
title: "Multi-ERP Procurement: Orchestration Over Consolidation"
author: "Joël Collin-Demers"
organization: "ProcureTech Unpacked / exa.ai"
date: "2026-12-11"
url: "https://exa.ai/library/podcast/ls05jglg05s/episode/zfnzjl6x2mz"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["data-quality-silos", "legacy-integration", "workflow-orchestration", "user-adoption-change-mgmt", "stakeholder-alignment"]
software_types: ["procurement-intake-orchestration"]
platforms_used: ["coupa", "sap-ariba", "servicenow", "oracle", "tonkean-procurementworks", "sap-s4hana", "anthropic-claude"]
engagement_phases: ["discovery-scoping", "data-integration", "production-rollout", "adoption-training"]
summary: "A company with 15 acquisitions runs many ERPs. The same supplier appears under 40 vendor numbers. Procurement teams need one intake and orchestration layer above the ERPs. This layer must handle local tax, approvals, and delegation rules."
key_takeaways: ["ERP consolidation takes years. Plan for the estate you have.", "Orchestration must handle local compliance and business variations.", "One user experience matters more than backend system count.", "Commitment to a strategy drives value, compliance, and adoption."]
evidence_tier: "T3"
evidence_note: "Named podcast guests from Oro Labs discuss multi-ERP procurement experience."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected ERP consolidation and a spend cube to fix fragmented procurement. Consolidation takes years, so the ERP estate remains fragmented in practice."
---

## Context

A company with 15 acquisitions runs many ERPs. The same supplier appears under 40 vendor numbers. Procurement teams need one intake and orchestration layer above the ERPs. This layer must handle local tax, approvals, and delegation rules.



- **Other tools mentioned:** Oro Labs, Atesius, PRGX

## What went wrong

- **Same supplier exists under 40 different vendor numbers.** — *Root cause:* Each acquisition brought its own ERP and vendor master.
- **A global price must be keyed into 30 systems.** — *Root cause:* No single system of record across the ERP estate.
- **Spend reporting takes two weeks and dozens of Excel reports.** — *Root cause:* Data sits in separate ERPs without a consolidated view.
- **Multiple delegation of authority and localization rules apply.** — *Root cause:* Each entity operates with different approvals, tax codes, and government portals.
- **Suite subcomponents multiply integrations, hosting, and release management.** — *Root cause:* Separate contract, sourcing, and other tools each need sync across ERPs.

## How to respond

- **Place an orchestration layer on top of existing ERPs instead of waiting for consolidation.** — Guests state consolidation is measured in years, not months. Trade-off: The layer must integrate with all ERPs and still present one user experience.
- **Provide one login that routes work to the correct ERP.** — Users avoid logging into multiple systems. Trade-off: Requires a unified view, described as a golden thread or supply 360.
- **Commit to a strategy for intake to orchestration and use existing data first.** — Guests link commitment to value, compliance, and adoption. Trade-off: Teams must resist swapping tools frequently.

## Measured outcomes and stack

- **Time to answer CFO spend question**: two weeks *(unverified)*
- **Stack:** models=n/a | orchestration/RAG=procurement intake and orchestration layer above ERPs | enterprise=SAP, Oracle, multiple acquired ERPs

## Playbook steps

- Map every ERP, vendor master, and delegation of authority rule in the estate.
- Build one intake and orchestration layer above the ERPs.
- Surface existing spend data before adding new tools.
- Design one user login that routes work to the correct ERP.
- Commit to the intake strategy and measure value, compliance, and adoption.
- **Trap / anti-pattern:** Wait for ERP consolidation before fixing procurement.
- **Trap / anti-pattern:** Assume a spend cube alone solves fragmented vendor masters.
- **Trap / anti-pattern:** Add intake on top of a suite without fixing underlying data foundations.
- **Trap / anti-pattern:** Swap tools frequently and lose focus on the original intent.
- **Ask on scoping call:** How many ERPs and vendor masters exist after acquisitions?
- **Ask on scoping call:** Which tax codes, portals, and approval rules differ by country?
- **Ask on scoping call:** Can users complete work from one login?
- **Ask on scoping call:** What spend data already exists and can be surfaced first?

## Key takeaways

- ERP consolidation takes years. Plan for the estate you have.

- Orchestration must handle local compliance and business variations.

- One user experience matters more than backend system count.

- Commitment to a strategy drives value, compliance, and adoption.

## Evidence

**T3** — Named podcast guests from Oro Labs discuss multi-ERP procurement experience.

## Source

[Joël Collin-Demers](https://exa.ai/library/podcast/ls05jglg05s/episode/zfnzjl6x2mz) · ProcureTech Unpacked / exa.ai · 2026-12-11
