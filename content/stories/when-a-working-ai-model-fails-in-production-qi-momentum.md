---
id: "when-a-working-ai-model-fails-in-production-qi-momentum"
title: "A pilot-proven underwriting model lost use in production at a Lloyd's syndicate"
author: "Kevin Brady"
organization: "QI Momentum"
date: "2026-02-22"
url: "https://qimomentum.com/when_a_working_ai_model_fails_in_production/"
source_type: "case-study"
industries: ["insurance"]
problem_types: ["user-adoption-change-mgmt", "production-monitoring-drift", "handoff-maintainability", "model-governance-mrm", "legacy-integration"]
software_types: ["underwriting-assistant", "decision-intelligence-platform"]
platforms_used: ["guidewire"]
engagement_phases: ["prototype-poc", "data-integration", "production-rollout", "handoff-maintenance"]
summary: "A vendor model for a Lloyd's market syndicate scored well in a controlled pilot, then degraded after deployment with no drift monitoring or clear owner. Within 12 months usage fell below 25% and the model was withdrawn."
key_takeaways: ["Name the model owner and performance thresholds before go-live.", "Monitor input distributions and predictive quality as well as uptime.", "Define a change path that lets models be retrained on a practical cycle."]
evidence_tier: "T3"
evidence_note: "Consultant account of an anonymised engagement with deliberately obscured details. Figures cannot be independently checked."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

A mid-sized Lloyd's market syndicate writing marine cargo, specialty property and political risk wanted faster decisions and better risk selection. Underwriters were sceptical of AI. A vendor model showed an AUC of 0.84 and a 12% improvement over legacy rating heuristics in a pilot that used cleaned historical data, manual feature engineering and batch scoring. It was then deployed by IT, containerised and connected to an on-premise Guidewire platform through a hard-coded endpoint and nightly extracts.

## What went wrong

A minor schema change that added endorsement fields caused feature misalignment, more null values and input drift. The model did not crash and no drift monitoring existed. IT, underwriting and data science each assumed someone else owned it. Dashboards for uptime and latency stayed green while predictive power declined and false positives rose. Underwriters overrode recommendations and returned to manual methods and spreadsheets. Retraining was classed as a major system change tied to monthly change board cycles. After 12 months usage was below 25%.

## Response and open gaps

The model was withdrawn and an AI readiness strategy and roadmap was commissioned before any reintroduction. The plan included a dedicated platform layer, a feature store abstraction, automated drift detection, retraining governance, an AI-specific change pathway, second-line model observability, a data council and an adoption programme for underwriters. The higher projected cost led underwriters and agency members to try to halt the restart, until the work was reframed as a wider business transformation across lead classes. The account does not report that the planned controls were built or that they restored performance.

## Key takeaways

- Name the model owner and performance thresholds before go-live.
- Monitor input distributions and predictive quality as well as uptime.
- Define a change path that lets models be retrained on a practical cycle.

## Evidence

**T3** — Consultant account of an anonymised engagement with deliberately obscured details. Figures cannot be independently checked.

## Source

[Kevin Brady](https://qimomentum.com/when_a_working_ai_model_fails_in_production/) · QI Momentum · 2026-02-22
