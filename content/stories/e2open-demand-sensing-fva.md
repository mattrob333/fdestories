---
id: "e2open-demand-sensing-fva"
title: "When planners made the forecast worse"
author: "e2open"
organization: "e2open"
date: "2026-09-28"
url: "https://www.e2open.com/resources/demand-sensing-forecast-value-add-case-study"
source_type: "case-study"
industries: ["manufacturing", "logistics-supply-chain"]
problem_types: ["forecast-accuracy", "evaluation-measurement", "data-quality-silos", "workflow-orchestration", "user-adoption-change-mgmt"]
software_types: ["demand-sensing-forecasting", "decision-intelligence-platform"]
platforms_used: ["e2open-demand-sensing"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening", "production-rollout", "adoption-training"]
summary: "In an e2open case study, planners adjusted 39% of forecast buckets. Some adjustments increased the distance between the forecast and actual demand."
key_takeaways: ["Save the original forecast before each edit and compare both versions with actual sales.", "Break out the effect of overrides by planning horizon."]
evidence_tier: "T4"
evidence_note: "The manufacturer in e2open’s comparison remains unnamed. Adjustment frequency alone cannot measure forecast quality."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

e2open's September 28, 2026 case study describes an anonymized global industrial and technology manufacturer with a large, complex product portfolio using e2open Demand Sensing to test whether manual forecast adjustments improved accuracy or consumed planner effort without measurable value. The customer needed a shared measurement system for planner-vs-AI collaboration, not another forecast model.

## What went wrong

- **Unmeasured planner intervention.** Planners applied judgment to an already strong AI baseline across 39% of buckets, with no way to tell where it helped.
- **Accuracy regression hidden in aggregate.** The consensus forecast looked like expert judgment but was worse than the baseline (67% vs 62% MAPE).
- **No governance for override.** Planning teams lacked a rule for when AI should lead and when business context should override.

## How they fixed it

- **Establish an AI-led baseline for longer-range planning**, then apply Forecast Value Add analysis comparing baseline vs planner-adjusted consensus against actual demand.
- **Identify where human expertise added measurable value** and where the baseline performed better at scale.
- **Shift planner effort to targeted, evidence-based exceptions** and establish a practical governance model for planner-AI collaboration.

## Playbook steps

1. Before debating forecast models, measure Forecast Value Add: baseline vs human-adjusted, against actuals, by segment.
2. Report the share of buckets manually adjusted as an effort metric — high coverage with negative FVA means effort is misallocated, not that planners are useless.
3. Govern overrides: define exception thresholds and evidence required to override the baseline, then review FVA by exception type.
4. Free planner capacity by automating the buckets where the baseline wins; reinvest in exceptions where judgment measurably helps.

## Key takeaways

- Manual intervention reduced accuracy overall: AI baseline 62% MAPE vs planner-adjusted consensus 67% MAPE — total Forecast Value Add −5% (as reported by e2open).
- Planner effort was broad, not targeted: 39% of planning buckets were manually adjusted without a shared measurement system for deciding when intervention added value.
- Forecast Value Add turns 'should planners trust AI?' into a measurable discipline: compare baseline vs consensus against actual demand, segment by where judgment helps.
- Targeted exception management — shifting effort from broad manual intervention to evidence-based exceptions — unlocks a 30–50% planner-productivity opportunity (vendor case-study estimate).
- Governance, not model choice, is the deliverable: define when to trust AI and when business context should override the baseline.

## Evidence

**T4** — The manufacturer in e2open’s comparison remains unnamed. Adjustment frequency alone cannot measure forecast quality.

## Source

[e2open](https://www.e2open.com/resources/demand-sensing-forecast-value-add-case-study) · e2open · 2026-09-28
