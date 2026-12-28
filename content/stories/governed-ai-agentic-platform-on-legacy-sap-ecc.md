---
id: "governed-ai-agentic-platform-on-legacy-sap-ecc"
title: "Governed AI Agentic Platform on Legacy SAP ECC"
author: "Mo Khan"
organization: "Syntell"
date: "2026-08-14"
url: "https://khanmjk-outlet.blogspot.com/2026/08/the-operating-system-of-business-how-i.html"
source_type: "engineering-blog"
industries: ["horizontal-enterprise", "manufacturing"]
problem_types: ["legacy-integration", "data-quality-silos", "security-compliance-rbac", "semantic-business-logic", "evaluation-measurement"]
software_types: ["agentic-workflow", "copilot-assistant", "decision-intelligence-platform", "fpa-forecasting"]
platforms_used: ["sap-ecc", "claude-code", "openai-codex", "anthropic-claude", "sap-s4hana", "jira", "github", "workday"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "The author built a daily-used BizOps platform on SAP ECC 6.0 with no API. He used manual SAP exports and an ETL workflow to feed dashboards and AI tools. Claude models power a governed copilot and agents over a shared semantic layer."
key_takeaways: ["A governed tool layer can make legacy SAP data usable for AI without an API.", "One semantic definition should serve dashboards, explanations, and AI tools.", "Reconciliation gates protect live data from bad manual exports.", "Server-side permissions matter more than UI filtering."]
evidence_tier: "T2"
evidence_note: "First-hand account by the business owner and sole builder."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The project started as a budget modeller spreadsheet. It became the operating system for sales, engineering, manufacturing, stock, procurement, and finance."
---

## Context

The author built a daily-used BizOps platform on SAP ECC 6.0 with no API. He used manual SAP exports and an ETL workflow to feed dashboards and AI tools. Claude models power a governed copilot and agents over a shared semantic layer.

- **Other tools mentioned:** Signal AI

## What went wrong

- **SAP ECC 6.0 had no HANA, Fiori, or OData API.** — *Root cause:* Reporting required transaction codes, ALV grid exports, and email.
- **AI answers about money could be wrong with convincing citations.** — *Root cause:* Retrieval can draw a confident answer from approximately the right rows.
- **A row could disappear between spreadsheet and summary.** — *Root cause:* Manual export and ingestion lacked a strict reconciliation check.

## How to respond

- **Run weekly SAP exports manually and ingest them through an ETL workflow.** — It provided a controlled bridge from an ERP with no API. Trade-off: A manual step remains in the pipeline.
- **Fail the import unless status, pointer update, and reconciliation balance.** — The previous good data stays live when a run fails. Trade-off: Bad runs do not replace live data.
- **Use tools and a shared semantic layer instead of document retrieval.** — Every answer draws from the same data, engine, and permission model. Trade-off: Requires 83 tool definitions and a 170-entry catalog.
- **Apply server-side ABAC checks and 12 RBAC roles with 34 permissions.** — An account manager sees only their own accounts' lines. Trade-off: UI visibility alone does not grant access.

## Measured outcomes and stack

- **Commits by one engineer, Dec 2025 to Aug 2026**: 1,184 *(first-hand)*
- **Routed views**: 24 *(first-hand)*
- **AI tool definitions**: 83 across 13 tool groups *(first-hand)*
- **SAP connector families**: 10 *(first-hand)*
- **Monthly database spend**: single digits *(first-hand)*
- **Stack:** models=Claude models | orchestration/RAG=83 AI tool definitions across 13 tool groups, 170-entry insight catalog, ETL workflow in administration console | enterprise=SAP ECC 6.0

## Playbook steps

- Start with one narrow demo, then expand only after daily use proves value.
- Export SAP data on a fixed schedule and ingest it through one ETL workflow.
- Require reconciliation balance before new data goes live.
- Define each insight once in a semantic catalog for UI and AI use.
- Expose data through governed tools, not free-form retrieval.
- Enforce permissions server-side on every drill-down.
- **Trap / anti-pattern:** Do not treat a finance dashboard as an operating system without accountability and next actions.
- **Trap / anti-pattern:** Do not let retrieval answer database questions from approximately the right rows.
- **Trap / anti-pattern:** Do not let the UI hide data that the server would still return.
- **Trap / anti-pattern:** Do not quote PBT from sources other than the declared authoritative source.
- **Ask on scoping call:** Which SAP transaction codes and exports are authoritative for each KPI?
- **Ask on scoping call:** Who owns each account, region, and order line for permission checks?
- **Ask on scoping call:** What reconciliation rule proves no row was lost in ingestion?
- **Ask on scoping call:** Which single source may quote PBT and forecast figures?

## Key takeaways

- A governed tool layer can make legacy SAP data usable for AI without an API.

- One semantic definition should serve dashboards, explanations, and AI tools.

- Reconciliation gates protect live data from bad manual exports.

- Server-side permissions matter more than UI filtering.

## Evidence

**T2** — First-hand account by the business owner and sole builder.

## Source

[Mo Khan](https://khanmjk-outlet.blogspot.com/2026/08/the-operating-system-of-business-how-i.html) · Syntell · 2026-08-14
