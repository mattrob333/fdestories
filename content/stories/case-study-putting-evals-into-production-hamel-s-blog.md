---
id: "case-study-putting-evals-into-production-hamel-s-blog"
title: "Nova Escola rewrote its rubric after reviewers disagreed"
author: "Hamel Husain"
organization: "Nova Escola"
date: "2026-07-09"
url: "https://hamel.dev/notes/llm/ai-product-engineering/evals-production.html"
source_type: "case-study"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "stakeholder-alignment"]
software_types: ["llm-evaluation-harness", "copilot-assistant"]
platforms_used: []
engagement_phases: ["prototype-poc", "evaluation-hardening"]
summary: "Nova Escola's lesson planner reviewers agreed less often than chance. Pedagogical experts helped rewrite the criteria and the team labeled the data again."
key_takeaways: ["Start with observed problems before asking experts to label a dataset.", "Check whether a direct prompt change resolves a narrow output error."]
evidence_tier: "T3"
evidence_note: "Husain summarizes Rocha's account. The note gives the daily sampling fraction but no revised agreement statistic."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Hamel Husain recounts a session by Lucas Machado Rocha about evaluating a lesson planner for Nova Escola, a Brazilian nonprofit education platform. The team wanted to know when generated plans fell short of what teachers needed and which problems justified a continuing automated check.

## What went wrong

Rocha drafted a rubric before examining actual errors. Most of its criteria covered problems the team never observed, so reviewers spent time labeling unnecessary cases. When two annotators applied the criteria, they agreed less often than chance. The exercise exposed how differently they understood the requirements for a good lesson plan.

## How they fixed it

The team rewrote the rubric with pedagogical experts and repeated the labeling. It also changed the prompt when the planner returned two learning goals instead of one. Husain reports that this stopped the behavior. After analyzing failures, Rocha used evaluation tools to write judges and validate them against human labels. A daily suite checked 2% of production traffic for regressions.

## Key takeaways

- Start with observed problems before asking experts to label a dataset.
- Check whether a direct prompt change resolves a narrow output error.

## Evidence

**T3** Husain summarizes Rocha's account. The note gives the daily sampling fraction but no revised agreement statistic.

## Source

[Hamel Husain](https://hamel.dev/notes/llm/ai-product-engineering/evals-production.html) · Nova Escola · 2026-07-09
