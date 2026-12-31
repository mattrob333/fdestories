---
id: "an-llm-agent-harness-for-plan-execution-question"
title: "A CNC query harness linked machine readings to planned work"
author: "Mingkang Zhang"
organization: "Beihang University"
date: "2026-12-15"
url: "https://arxiv.org/abs/2612.24264v1"
source_type: "research-paper"
industries: ["manufacturing"]
problem_types: ["semantic-business-logic", "hallucination-reliability"]
software_types: ["text-to-sql-analytics", "agentic-workflow"]
platforms_used: []
engagement_phases: ["data-integration", "evaluation-hardening"]
summary: "A machining agent connected execution data to STEP-NC workingsteps and checked numerical answers. It answered 97.5% of evaluation questions correctly."
key_takeaways: ["Score abstention separately from answers that require a machining plan.", "Check each reported deviation against measurements expressed in compatible units."]
evidence_tier: "T2"
evidence_note: "The abstract reports automated scoring of 1,245 questions across 24 tasks on four production machine tools. Five models exceeded 92% with the harness."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

An operator looking at timestamped machine data may want to know which operation is running, which settings the plan specified and how actual execution differs. Answering those questions requires identifying the planned workingstep associated with the measurements.

## What went wrong

A reimplementation of CNC-Talks answered 27.1% of questions correctly overall. For questions about workingsteps, plans and deviations it reached at most 13%. In stress testing, asking the model to revise answers left unsupported numbers in place.

Execution timestamps alone lacked the relationship to planned work, and removing unit normalization impaired the interpretation of measurements.

## How they fixed it

The harness handles data processing while the model interprets the question and writes the answer. Typed tools return evidence and indicate which data are available. Even with execution data alone, performance reached 40.4%, with gains concentrated in abstention and questions outside scope.

The harness joins plan and execution records by workingstep, normalizes units and checks numbers in the generated answer.

## Key takeaways

- Score abstention separately from answers that require a machining plan.
- Check each reported deviation against measurements expressed in compatible units.

## Evidence

**T2** The abstract reports automated scoring of 1,245 questions across 24 tasks on four production machine tools. Five models exceeded 92% with the harness.

## Source

[Mingkang Zhang](https://arxiv.org/abs/2612.24264v1) · Beihang University · 2026-12-15
