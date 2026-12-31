---
id: "institutional-knowledge-doesn-t-scale-building-an-agentic"
title: "Why a working SQL query could give the wrong revenue figure"
author: "Navo Das"
organization: "incident.io Engineering"
date: "2026-08-03"
url: "https://incident.io/blog/agentic-data-analyst-pt-i"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["semantic-business-logic", "data-quality-silos"]
software_types: ["text-to-sql-analytics", "agentic-workflow"]
platforms_used: ["bigquery", "dbt"]
engagement_phases: ["data-integration", "evaluation-hardening"]
summary: "The data team at incident.io built a query assistant around versioned guidance after encountering ambiguous revenue columns, join paths and time grains."
key_takeaways: ["Check the grain of each input before building a ratio.", "Record which examples informed a query so analysts can investigate incorrect results."]
evidence_tier: "T2"
evidence_note: "Das describes the implementation and a concrete grain mismatch. The article provides no accuracy estimate for all revenue questions."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Dashboards served colleagues well when a chart already answered their question. A new question required knowledge of how the company defined an active user, which tables belonged together and which filters the data team trusted. Several plausible choices could produce SQL that ran successfully.

## What went wrong

Navo Das describes four columns resembling annual recurring revenue. The appropriate choice depended on the question. The team also encountered a problem when it put questions with different time grains into the same cube. Ratios derived from that cube then inherited the mismatch. A successful database call gave no warning about the calculation.

## How they fixed it

The team built a data agent that starts each conversation with query guidance and looks for a matching example. A Go command-line tool combines versioned examples and themes with semantic definitions, the dbt manifest and BigQuery schema. A separate execution tool dry-runs SQL and checks statement type, permitted tables and scan size. Logs record which guidance the agent consulted.

## Key takeaways

- Check the grain of each input before building a ratio.
- Record which examples informed a query so analysts can investigate incorrect results.

## Evidence

**T2** Das describes the implementation and a concrete grain mismatch. The article provides no accuracy estimate for all revenue questions.

## Source

[Navo Das](https://incident.io/blog/agentic-data-analyst-pt-i) · incident.io Engineering · 2026-08-03
