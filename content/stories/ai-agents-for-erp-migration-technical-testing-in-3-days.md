---
id: "ai-agents-for-erp-migration-technical-testing-in-3-days"
title: "AI Agents for ERP Migration: Technical Testing in 3 Days, Functional Verification Still Takes 2 Months"
author: "Anirudh Sriram"
organization: "exa.ai"
date: "2026-08-27"
url: "https://exa.ai/library/podcast/z27lf056dtz/episode/25z54q26958"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["legacy-integration", "evaluation-measurement", "security-compliance-rbac", "handoff-maintainability"]
software_types: ["agentic-workflow", "legacy-code-modernization"]
platforms_used: ["salesforce", "workday", "sap-s4hana", "notion-ai"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "Tessera Labs builds AI agents for core systems of record, focused on enterprise migrations and ERP upgrades. The guest states average migrations take 18 to 36 months. Technical testing of migrated programs took three days, but functional verification by human experts still took two months."
key_takeaways: ["AI compressed technical testing to three days in the cited case.", "Human functional verification still took two months.", "Compliance can force in-house model deployment over cloud APIs."]
evidence_tier: "T3"
evidence_note: "Named podcast guest, CTO at Tessera Labs, speaking first-hand about customer migrations."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected AI to compress the full migration timeline to days. In practice, technical testing compressed to three days, but human functional verification remained the bottleneck at two months."
---

## Context

Tessera Labs builds AI agents for core systems of record, focused on enterprise migrations and ERP upgrades. The guest states average migrations take 18 to 36 months. Technical testing of migrated programs took three days, but functional verification by human experts still took two months.



- **Other tools mentioned:** SAP, Tessera Labs

## What went wrong

- **Migrations run for years and overrun plans.** — *Root cause:* Multi-year, complex system-of-record transformations with defined planning and cutover phases.
- **Functional verification remains manual after AI technical testing.** — *Root cause:* Subject-matter experts must verify migrated programs still work as functional units in the source system.
- **Customers restrict data and model access for compliance.** — *Root cause:* Regulated customers require data, logs, and deployed software to stay inside their systems.

## How to respond

- **Use AI agents to perform technical testing: verify syntax and logic after source-to-target migration.** — The guest states this work was completed in three days. Trade-off: Functional testing by humans is still required.
- **Deploy models in-house and train own open-source models when customers reject direct API use.** — Customers vet deployed software and keep data inside their systems. Trade-off: Maintains two model paths: cloud GPTs and in-house models.

## Measured outcomes and stack

- **Average migration duration**: 18 to 36 months *(first-hand)*
- **Technical testing duration**: 3 days *(first-hand)*
- **Functional verification duration**: 2 months *(first-hand)*
- **Stack:** models=GPT models via cloud APIs, Trained in-house open-source models | orchestration/RAG=AI agents for core systems of record | enterprise=SAP, Salesforce, Workday

## Playbook steps

- Follow established migration phases, including planning and cutover.
- Run AI technical testing to verify syntax and logic after migration.
- Require human subject-matter experts to complete functional verification.
- Deploy models inside customer systems when compliance blocks API use.
- Vet all deployed software, data, and logs with the customer security team.
- **Trap / anti-pattern:** Assume AI technical testing removes the need for human functional verification.
- **Trap / anti-pattern:** Assume a planned three-year transformation will finish on schedule; one cited case reached year eight.
- **Trap / anti-pattern:** Send customer data to external model APIs when compliance requires in-house deployment.
- **Ask on scoping call:** Which system of record and migration phase is in scope?
- **Ask on scoping call:** Who owns functional verification, and how long does it take today?
- **Ask on scoping call:** Can models run in-house, or must cloud APIs be used?
- **Ask on scoping call:** What audit and compliance thresholds define acceptable errors?

## Key takeaways

- AI compressed technical testing to three days in the cited case.

- Human functional verification still took two months.

- Compliance can force in-house model deployment over cloud APIs.

## Evidence

**T3** — Named podcast guest, CTO at Tessera Labs, speaking first-hand about customer migrations.

## Source

[Anirudh Sriram](https://exa.ai/library/podcast/z27lf056dtz/episode/25z54q26958) · exa.ai · 2026-08-27
