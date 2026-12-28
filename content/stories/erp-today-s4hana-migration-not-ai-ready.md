---
id: "erp-today-s4hana-migration-not-ai-ready"
title: "An ERP migration can carry old data problems forward"
author: "ERP Today Editorial Team"
organization: "ERP Today"
date: "unknown"
url: "https://erp.today/erp-ai-readiness-s4hana-migration-not-enough/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["data-quality-silos", "legacy-integration", "stakeholder-alignment"]
software_types: ["erp-data-foundation"]
platforms_used: ["sap-s4hana"]
engagement_phases: ["discovery-scoping", "data-integration", "evaluation-hardening", "production-rollout"]
summary: "ERP Today examines what happens when teams move to SAP S/4HANA. A new platform can inherit conflicting definitions and duplicate master records."
key_takeaways: ["Assign owners to reconcile business entities before connecting downstream models.", "Compare a key report against the old system after migration."]
evidence_tier: "T5"
evidence_note: "ERP Today cites industry benchmarking. The article does not compare two migrations with identical data quality."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

ERP Today, describing itself as an independent voice in enterprise technology, addresses ERP leaders after an SAP S/4HANA migration, when pressure to modernize before maintenance deadlines, move toward clean core, evaluate Joule and other embedded AI, and show measurable AI value collides with unresolved data, governance and skills work.

## What went wrong

- **The 74-point gap.** A SAPinsider benchmark found 91% of organizations using AI at some level but only 17% embedded in core workflows — reflecting unresolved data foundations, semantic consistency, cloud maturity, governance and skills, not just roadmap issues.
- **History stays outside the core.** After go-live, critical history often remains in retired SAP systems, non-SAP applications, documents, warehouses, cloud platforms and local reporting. Clean core keeps SAP lean by design, leaving historical data and legacy complexity outside.
- **Clean ERP data is not AI-ready data.** Business terms ("customer", "margin", "available inventory", "order", "supplier risk") mean different things in ERP, CRM, warehouse, procurement and reporting systems; humans resolve this from experience, AI agents do not unless meaning is modeled and governed.
- **AI as post-migration add-on** discovers too late that the production data foundation was never built.

## How to respond

- **Build a separate AI-ready data foundation** — a governed layer where historical and operational context can be accessed securely and used consistently — alongside the system of record, rather than treating them as interchangeable.
- **Foundation-building example:** DuPont's work with Data Migration International decommissioned 17 SAP systems and governed more than 50 TB of enterprise data within 12 months. The lesson drawn is deliberate archiving, governing and activating enterprise data beyond the migration itself, not copying DuPont's program.
- **AI-ready means meaning travels with data.** data model, semantic layer, permissions structure and cross-system context prepared, joined, secured and contextualized for analytics and AI use.

## Playbook steps

1. Separate the migration milestone from the AI-readiness milestone; staff and fund the governed data layer explicitly.
2. Inventory history outside the core (retired systems, documents, warehouses, local reporting) before promising embedded AI.
3. Model and govern shared business semantics and permissions before connecting AI agents.
4. Use well-defined pilots with measurable outcomes to transition from AI concept to production.
5. Treat clean core as ERP discipline plus a separate AI-readiness requirement, not as readiness itself.

## Key takeaways

- Migration modernizes the system of record; it does not automatically modernize enterprise knowledge.
- A clean S/4HANA environment can still lack the data model, semantic layer, permissions and cross-system context AI needs.
- Cloud maturity, data architecture and measurable pilots are crucial to move from AI concept to production.

## Evidence

**T5** — ERP Today cites industry benchmarking. The article does not compare two migrations with identical data quality.

## Source

[ERP Today Editorial Team](https://erp.today/erp-ai-readiness-s4hana-migration-not-enough/) · ERP Today · 2026-01-01
