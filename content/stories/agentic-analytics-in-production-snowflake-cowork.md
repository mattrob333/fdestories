---
id: "agentic-analytics-in-production-snowflake-cowork"
title: "Agentic Analytics in Production: Snowflake CoWork, Databricks Genie One, and Fabric Data Agents"
author: "Douglas da Silva"
organization: "cheesecakelabs.com"
date: "2026-07-27"
url: "https://cheesecakelabs.com/blog/agentic-analytics-production/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["semantic-business-logic", "evaluation-measurement", "latency-cost", "user-adoption-change-mgmt", "security-compliance-rbac"]
software_types: ["text-to-sql-analytics", "agentic-workflow", "llm-evaluation-harness"]
platforms_used: ["snowflake", "databricks-genie", "microsoft-fabric", "mcp", "microsoft-teams", "microsoft-365-copilot", "databricks-lakehouse"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "Snowflake CoWork, Databricks Genie One, and Microsoft Fabric Data Agents use a similar three-part pattern. Each uses a semantic layer, scoped agents that run under user permissions, and a chat interface. The semantic layer takes months to build and controls correctness. Narrow agents earn trust and adoption. Broad ask-anything agents underperform."
key_takeaways: ["The semantic layer determines quality more than the model.", "Narrow scoped agents earn trust. Broad agents lose trust after one wrong answer.", "Agentic analytics does not replace BI tools for monitoring.", "Check real token cost before committing, not just the AI Credit price."]
evidence_tier: "T4"
evidence_note: "Named vendor CTO blog with first-hand production claims but no independent verification."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected agent setup to be the main effort. Setup took four SQL statements, but the semantic layer took months and determined quality."
---

## Context

Snowflake CoWork, Databricks Genie One, and Microsoft Fabric Data Agents use a similar three-part pattern. Each uses a semantic layer, scoped agents that run under user permissions, and a chat interface. The semantic layer takes months to build and controls correctness. Narrow agents earn trust and adoption. Broad ask-anything agents underperform.



- **Other tools mentioned:** Snowflake CoWork, Databricks Genie One, Microsoft Fabric Data Agents, Snowflake CoCo, Genie Ontology

## What went wrong

- **Broad ask-anything agents missed business rules and hedged.** — *Root cause:* Agents lacked narrow scope and explicit instructions.
- **Agent computed implausibly high totals for a single person.** — *Root cause:* Duplicate rows in a directory join.
- **AI Credit price did not equal cost per million tokens.** — *Root cause:* Consumption is metered per million tokens with input and output billed separately by orchestration model.

## How to respond

- **Build a governed semantic layer with entities, metrics, joins, and rules.** — Correctness lives in the semantic layer, not the model. Trade-off: Takes months of modeling work before agents work well.
- **Use narrow agents with explicit instructions such as use approved records and prefer weekly aggregates.** — Narrow agents were consistently right and adoption compounded. Trade-off: Requires more agents per domain instead of one general agent.
- **Run agents under the user credentials and inherit role-based access control and data-masking policies.** — Permissions apply as they do for direct data access.
- **Add a self-verification loop so the agent checks implausible totals and explains corrections.** — The agent traced the anomaly to duplicate rows, corrected the query, and explained the correction.

## Measured outcomes and stack

- **SQL statements to enable CoWork and deploy a working agent**: four SQL statements *(vendor-claimed)*
- **Snowflake AI Credit price, global routing**: $2.00 each *(vendor-claimed)*
- **Snowflake AI Credit price, regional**: $2.20 *(vendor-claimed)*
- **Stack:** models=n/a | orchestration/RAG=semantic layer, scoped agents translating natural language into SQL, MCP connectors for external context | enterprise=Snowflake, Databricks, Microsoft Fabric, OneLake, Power BI semantic models

## Playbook steps

- Start with one domain.
- Get access design right on day one.
- Build the semantic layer before scaling agents.
- Scope each agent to one goal with explicit rules.
- Run agents under user permissions.
- Measure ticket deflection rather than chat volume.
- **Trap / anti-pattern:** Deploy a broad ask-anything agent for the whole company.
- **Trap / anti-pattern:** Treat four SQL statements as the full deployment effort.
- **Trap / anti-pattern:** Assume an AI Credit equals one million tokens.
- **Trap / anti-pattern:** Replace BI tools before agents can handle monitoring use cases.
- **Ask on scoping call:** Which recurring questions have changing parameters?
- **Ask on scoping call:** Which business rules must the semantic layer enforce?
- **Ask on scoping call:** Which user roles and data-masking policies must agents inherit?
- **Ask on scoping call:** What is the cost per million input and output tokens for the chosen orchestration model?
- **Ask on scoping call:** Which domain should the first rollout cover?

## Key takeaways

- The semantic layer determines quality more than the model.

- Narrow scoped agents earn trust. Broad agents lose trust after one wrong answer.

- Agentic analytics does not replace BI tools for monitoring.

- Check real token cost before committing, not just the AI Credit price.

## Evidence

**T4** — Named vendor CTO blog with first-hand production claims but no independent verification.

## Source

[Douglas da Silva](https://cheesecakelabs.com/blog/agentic-analytics-production/) · cheesecakelabs.com · 2026-07-27
