---
id: "costar-how-we-ship-ai-agents-at-databricks-fast-without"
title: "How Databricks replaced manual agent review with trace judges and CI tests"
author: "Alkis Polyzotis"
organization: "Databricks"
date: "2026-03-20"
url: "https://www.databricks.com/blog/costar-how-we-ship-ai-agents-databricks-fast-without-breaking-things"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "production-monitoring-drift", "llm-as-judge-bias"]
software_types: ["agentic-workflow", "code-engineering-ai", "llm-evaluation-harness"]
platforms_used: ["databricks", "databricks-genie"]
engagement_phases: ["evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "Manual run-and-review of agents was slow and prone to regressions. Databricks built coSTAR with scenario tests, MLflow traces and expert-aligned LLM judges, cutting change verification from two weeks to hours."
key_takeaways: ["Turn every production bug into a scenario in the test suite.", "Persist traces so judges can be changed and re-scored without rerunning agents.", "Align judges with human expert scores before letting them drive refinement."]
evidence_tier: "T2"
evidence_note: "A first-party Databricks engineering post about its own agents. The speed claim is vendor reported and also supports MLflow."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Databricks ships agents for platform features such as Genie Code, open-source projects such as the MLflow assistant, and internal workflows such as on-call support and code review. These agents run long tasks and create code, data and AI assets.

## What went wrong

The early loop was to run the agent, review output by hand, spot a flaw and ask a coding assistant to fix it. Without a comprehensive test suite, fixes could break other behavior. Verification took about two weeks. Agents are non-deterministic, a single run can take tens of minutes, an early bad step surfaces as a later failure, and many quality questions have no ground truth.

## How they fixed it

The coSTAR method (coupled Scenario, Trace, Assess, Refine) defines scenarios with initial state, prompt and expected outcomes. A harness captures each run as an MLflow trace, and execution is separated from scoring so judges can be re-run on stored traces. One loop aligns LLM judges with human expert judgment; a second uses those judges to guide a coding assistant in refining the agent. The same tests run in CI/CD and on production traffic to catch regressions from changes in dependent infrastructure. Verification time fell to hours.

## Key takeaways

- Turn every production bug into a scenario in the test suite.
- Persist traces so judges can be changed and re-scored without rerunning agents.
- Align judges with human expert scores before letting them drive refinement.

## Evidence

**T2** — A first-party Databricks engineering post about its own agents. The speed claim is vendor reported and also supports MLflow.

## Source

[Alkis Polyzotis](https://www.databricks.com/blog/costar-how-we-ship-ai-agents-databricks-fast-without-breaking-things) · Databricks · 2026-03-20
