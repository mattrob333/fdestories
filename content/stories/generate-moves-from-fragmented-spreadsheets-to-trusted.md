---
id: "generate-moves-from-fragmented-spreadsheets-to-trusted"
title: "Generate moves from fragmented spreadsheets to trusted Tableau metrics on Snowflake and dbt"
author: "Baskar Narayanaswamy"
organization: "Generate"
date: "2026-11-30"
url: "https://exa.ai/library/podcast/8q1w16kd0k9/episode/h2q5m5mqbkd"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["data-quality-silos", "stakeholder-alignment", "user-adoption-change-mgmt", "semantic-business-logic"]
software_types: ["rag-enterprise-search"]
platforms_used: ["snowflake", "dbt", "salesforce", "mcp", "microsoft-teams", "anthropic-claude", "microsoft-365-copilot", "microsoft-copilot-studio", "slack"]
engagement_phases: ["discovery-scoping", "data-integration", "production-rollout", "adoption-training"]
summary: "Generate replaced fragmented spreadsheets and Salesforce CSV exports with Tableau dashboards built on Snowflake and dbt. The team added a KPI dictionary, refresh-state display, governance controls, and adoption reports. Leadership now uses pulse metrics weekly, and the team connected Tableau MCP to Copilot for question-based access."
key_takeaways: ["Trust in metrics matters more than visualization.", "Start with decisions, not dashboards.", "Retire old reporting to force adoption of the new source."]
evidence_tier: "T3"
evidence_note: "Named customer guest describes Generate's first-hand reporting migration."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected dashboards alone to change reporting. In reality, the same KPI appeared differently across reports, so trust in metrics and retirement of old spreadsheets mattered more than visualization."
---

## Context

Generate replaced fragmented spreadsheets and Salesforce CSV exports with Tableau dashboards built on Snowflake and dbt. The team added a KPI dictionary, refresh-state display, governance controls, and adoption reports. Leadership now uses pulse metrics weekly, and the team connected Tableau MCP to Copilot for question-based access.



- **Other tools mentioned:** Tableau, Tableau Pulse, Tableau MCP, Copilot

## What went wrong

- **Reporting was fragmented across manual spreadsheets, operations reports, board reports, and Salesforce reports exported to CSVs.** — *Root cause:* Different sources and refresh cycles produced inconsistent results.
- **The same KPI appeared differently on different reports.** — *Root cause:* Each report calculated the KPI slightly differently.
- **Users continued to use spreadsheets after dashboards were built.** — *Root cause:* Adoption required behavior change, not only new tools.

## How to respond

- **Built Tableau dashboards on Snowflake and dbt to fit the existing data stack.** — Interactive analysis replaced manual spreadsheet preparation for operations reports.
- **Created a KPI dictionary and showed data currency and refresh state on dashboards.** — Users could see metric definitions and freshness before acting on data.
- **Ran adoption reports, held show-and-tell sessions, and retired old spreadsheet reporting after a set point.** — The team tracked who used dashboards and removed the old path to spreadsheets.
- **Connected Tableau MCP to Copilot so people can ask questions instead of opening dashboards.** — Analytics moved closer to where people work. Trade-off: Human review remains required to interpret agent output.

## Measured outcomes and stack

- **Operations analyst weekend reporting effort**: A couple of analysts spent at least a couple of hours over the weekend preparing reports for Monday. → The team gave the ops team a weekend back. *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=Tableau MCP to Copilot | enterprise=Snowflake, dbt, Salesforce, Tableau

## Playbook steps

- Start with decisions and KPIs, then build dashboards.
- Build reusable data products for dashboards and agents.
- Publish a KPI dictionary and show refresh state on each dashboard.
- Track adoption and retire spreadsheet reporting after a set date.
- Move analytics into Copilot and Teams through Tableau MCP.
- **Trap / anti-pattern:** Building pretty charts before users trust the metrics.
- **Trap / anti-pattern:** Building one-off reports instead of reusable data products.
- **Trap / anti-pattern:** Leaving old spreadsheet reports available after new dashboards launch.
- **Ask on scoping call:** Which decisions will each KPI drive?
- **Ask on scoping call:** Where does each KPI get calculated today?
- **Ask on scoping call:** Which refresh cycle applies to each source?
- **Ask on scoping call:** Who owns access and governance for each dashboard?

## Key takeaways

- Trust in metrics matters more than visualization.

- Start with decisions, not dashboards.

- Retire old reporting to force adoption of the new source.

## Evidence

**T3** — Named customer guest describes Generate's first-hand reporting migration.

## Source

[Baskar Narayanaswamy](https://exa.ai/library/podcast/8q1w16kd0k9/episode/h2q5m5mqbkd) · Generate · 2026-11-30
