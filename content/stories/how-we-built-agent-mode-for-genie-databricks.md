---
id: "how-we-built-agent-mode-for-genie-databricks"
title: "Why the Genie team replaced a supervisor and sub-agents with a single agent"
author: "Alan Lee, Ryan Ziegler"
organization: "Databricks"
date: "2026-09-15"
url: "https://answers.databricks.com/we-built-agent-mode-genie-Zp9e7d2YsGc"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["workflow-orchestration", "hallucination-reliability", "semantic-business-logic", "latency-cost"]
software_types: ["text-to-sql-analytics", "agentic-workflow"]
platforms_used: ["databricks", "databricks-genie"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "The first Genie agent split work across SQL sub-agents that lost shared context and repeated discovery. The team rebuilt it as one agent with SQL tools, upfront definitions, a dynamic checklist and visible error recovery."
key_takeaways: ["Use a single agent when steps depend closely on what earlier steps found.", "State metric and variable definitions before running queries.", "Expose SQL errors to the agent so it can adjust and retry."]
evidence_tier: "T2"
evidence_note: "A first-party Databricks talk write-up with transcript. It describes qualitative improvements without published accuracy figures."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Genie Agent Mode investigates data questions over multiple steps, exploring hypotheses and producing explanations. The engineers described their early architecture and what ships now. Their example question asks whether a named customer is one of the company's best.

## What went wrong

A supervisor agent delegated steps to individual SQL execution agents that lacked shared context. If the first agent found the customer did not exist, later agents had to rediscover that, wasting time and tokens. Where the name was stored differently, an empty result would not be resolved before later steps tried to compute revenue for an unidentified customer, which could lead to hallucinations. The team also reports that ambiguous column names and schema metadata contributed to hallucinated code.

## How they fixed it

They removed the sub-agents and gave one agent composable SQL tools, so each statement's results stay in context. In the example, the agent can spend several queries finding the stored form of the name before computing financial metrics. Variable and metric definitions are stated before queries run, which the team says improved business user trust and generated code. A dynamic checklist manages multi-hypothesis exploration, and progressive error disclosure surfaces a failed query so the agent can adjust and retry.

## Key takeaways

- Use a single agent when steps depend closely on what earlier steps found.
- State metric and variable definitions before running queries.
- Expose SQL errors to the agent so it can adjust and retry.

## Evidence

**T2** — A first-party Databricks talk write-up with transcript. It describes qualitative improvements without published accuracy figures.

## Source

[Alan Lee, Ryan Ziegler](https://answers.databricks.com/we-built-agent-mode-genie-Zp9e7d2YsGc) · Databricks · 2026-09-15
