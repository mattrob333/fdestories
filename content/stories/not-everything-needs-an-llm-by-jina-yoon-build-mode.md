---
id: "not-everything-needs-an-llm-by-jina-yoon-build-mode"
title: "PostHog gates expensive rewrites with narrow decisions"
author: "Jina Yoon"
organization: "PostHog"
date: "2026-11-09"
url: "https://newsletter.posthog.com/p/decision-models"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["model-routing-cost", "security-compliance-rbac"]
software_types: ["model-routing", "copilot-assistant"]
platforms_used: ["google-gemini", "slack"]
engagement_phases: ["evaluation-hardening"]
summary: "PostHog uses decision models to route work and score short, structured questions."
key_takeaways: ["Set thresholds according to the consequences of each error.", "Recalibrate when the decision model version changes."]
evidence_tier: "T2"
evidence_note: "The PostHog newsletter is a firsthand account of internal experiments and production workflows. The skip rate measures avoided rewrite calls."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

PostHog uses decision models to route work and score short, structured questions. In Replay Vision these models screen summaries of session recordings for personal information before an expensive rewrite step. The same engineering account describes separate experiments with model routing and scoring application logs.

## What went wrong

A single broad personal information question produced more false flags than narrower questions. PostHog also found that thresholds changed across versions when it tested a model for merging similar logs. An early Replay Vision experiment chained decisions over large batches and flooded the model server, blocking other products' calls for hours.

## How they fixed it

The production privacy gate checks separately for real names and for contact details or IDs. Either score at or above 0.4 triggers a Gemini rewrite and a second check. PostHog reports that narrower questions generated around a tenth as many false flags and that 98.7% of summaries skipped the rewrite. In the log experiment the team made thresholds configurable per project and recalibrated in shadow mode against hand labels.

## Key takeaways

- Set thresholds according to the consequences of each error.
- Recalibrate when the decision model version changes.

## Evidence

**T2**. The PostHog newsletter is a firsthand account of internal experiments and production workflows. The skip rate measures avoided rewrite calls.

## Source

[Jina Yoon](https://newsletter.posthog.com/p/decision-models) · PostHog · 2026-11-09
