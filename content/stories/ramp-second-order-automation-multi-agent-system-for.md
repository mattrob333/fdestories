---
id: "ramp-second-order-automation-multi-agent-system-for"
title: "Ramp turns accounting screen recordings into workflow instructions"
author: "ZenML"
organization: "Ramp"
date: "unknown"
url: "https://www.zenml.io/llmops-database/second-order-automation-multi-agent-system-for-finance-workflow-generation"
source_type: "case-study"
industries: ["financial-services"]
problem_types: ["workflow-orchestration", "user-adoption-change-mgmt"]
software_types: ["agentic-workflow", "payment-reconciliation"]
platforms_used: ["google-gemini", "anthropic-claude"]
engagement_phases: ["adoption-training"]
summary: "Ramp paired a workflow-authoring agent with a spreadsheet execution agent to reduce manual setup for accounting tasks."
key_takeaways: ["Measure setup effort separately from execution time.", "Keep a human handoff for partially completed spreadsheets."]
evidence_tier: "T5"
evidence_note: "ZenML summarizes Ramp's work and reported timings. Its account says Ramp had yet to benchmark the workflow-authoring agent formally."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Ramp Labs used a finance agent for tasks including revenue reconciliation, compiling inputs for spreadsheets, and preparing intercompany entries. The agent could perform parts of the accounting work, but each use began with detailed prompts, supporting files, and instructions that accountants had to prepare manually.

## What went wrong

ZenML reports that the initial setup could take 30–45 minutes. That burden limited practical use even when the execution agent could complete a task faster than an accountant. Workflow authoring and spreadsheet execution presented different demands. The first needed to capture steps and external inputs from a recording. The second needed to apply those steps to structured workbooks.

## How they fixed it

Ramp built an Architect agent that processes recordings of accountants performing the work and produces step-by-step instructions. A Doer agent accepts those instructions and supporting files and uses spreadsheet tools and validation checks. ZenML describes setup as roughly the time needed to record the activity, around five minutes. Some runs still require human completion. The source reports SpreadsheetBench results for the Doer and identifies the lack of a formal benchmark for the Architect as an open gap. The setup timing and execution benchmark answer different questions about where the finance team still spends time.

## Key takeaways

- Measure setup effort separately from execution time.
- Keep a human handoff for partially completed spreadsheets.

## Evidence

**T5**

ZenML summarizes Ramp's work and reported timings. Its account says Ramp had yet to benchmark the workflow-authoring agent formally.

## Source

[ZenML](https://www.zenml.io/llmops-database/second-order-automation-multi-agent-system-for-finance-workflow-generation) · Ramp · unknown
