---
id: "routing-layer-cut-ai-bill-by-half-but-broke-support"
title: "Routing Layer Cut AI Bill by Half but Broke Support Quality"
author: "Pratik Rupareliya"
organization: "towardsdatascience.com"
date: "2026-06-27"
url: "https://towardsdatascience.com/we-built-a-routing-layer-to-cut-our-ai-costs-it-broke-the-product/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["model-routing-cost", "evaluation-measurement", "production-monitoring-drift", "latency-cost"]
software_types: ["customer-support-automation", "model-routing", "llm-evaluation-harness"]
platforms_used: ["notion-ai"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "A SaaS support agent with about 4 million monthly active users added a classifier to route simple queries to a cheaper model. The monthly inference bill fell by more than half. Quality on the cheap tier drifted after rollout, and satisfaction and retention fell. The team had not segmented quality metrics by routing tier."
key_takeaways: ["Routing savings can hide quality loss when metrics stay aggregated.", "Static holdout equivalence does not guarantee live quality.", "Per-tier instrumentation is required before gradual rollout.", "Quality-loss costs were estimated at four to five times the savings."]
evidence_tier: "T2"
evidence_note: "Named author reports first-hand post-mortem work with a team."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected simple queries to keep equivalent quality on the cheaper model. Quality held on a static holdout set but degraded on live edge cases, and aggregate metrics hid the tier-specific loss."
---

## Context

A SaaS support agent with about 4 million monthly active users added a classifier to route simple queries to a cheaper model. The monthly inference bill fell by more than half. Quality on the cheap tier drifted after rollout, and satisfaction and retention fell. The team had not segmented quality metrics by routing tier.

## What went wrong

- **Cheap-model quality drifted on live traffic after week three.** — *Root cause:* Static holdout and regression suite did not cover live edge cases and ambiguous queries misclassified as simple.
- **Aggregate quality metrics hid tier-specific degradation.** — *Root cause:* Human review sample of about 200 daily responses was not separated by routing tier, and feedback widget could not identify serving model.
- **In-product feedback signal was too sparse to detect change.** — *Root cause:* Thumbs-down votes occurred about 3 times per 1,000 interactions and skewed toward already frustrated customers.

## How to respond

- **Reconstructed routing decisions from instrumentation logs and joined them with feedback events to build a per-tier quality view.** — The per-tier view exposed the cheap-model failure pattern immediately. Trade-off: Diagnosis took two weeks.
- **Segmented analysis by routing tier instead of interpreting regression as provider model-version drift.** — Segmentation separated routing-related loss from general model drift.

## Measured outcomes and stack

- **Monthly inference bill reduction**: Six figures, tracking upward → About $100,000 per month saved *(first-hand)*
- **Cheap vs capable model quality on holdout**: Equivalent on 94 percent of a 5,000-query holdout set *(first-hand)*
- **Traffic split**: About 65 percent simple and 35 percent complex *(first-hand)*
- **Inferred cost of quality loss**: $400,000 to $500,000 per month *(first-hand)*
- **Cheap model performance on routed queries**: Well on roughly 80 percent of queries *(first-hand)*
- **Stack:** models=Highest-tier reasoning model, Cheaper model in same provider family, Fine-tuned encoder classifier | orchestration/RAG=Classifier routing layer with schema validation and fallback path | enterprise=n/a

## Playbook steps

- Segment every quality metric by routing tier before rollout.
- Add tier identifiers to in-product feedback events.
- Test the cheap model on live edge cases, not only a static holdout set.
- Track satisfaction and retention by exposure to each tier.
- Compare total quality-loss cost against inference savings.
- **Trap / anti-pattern:** Judging a 6 percent holdout quality gap as acceptable without live monitoring.
- **Trap / anti-pattern:** Keeping aggregate human-review sampling after introducing two quality distributions.
- **Trap / anti-pattern:** Attributing tier-specific regression to provider model-version drift.
- **Trap / anti-pattern:** Relying on sparse thumbs-up or thumbs-down feedback for quality detection.
- **Ask on scoping call:** Can quality be measured separately for each routing tier?
- **Ask on scoping call:** What live edge cases fall outside the static evaluation set?
- **Ask on scoping call:** What is the cost of quality loss versus inference savings?
- **Ask on scoping call:** How will feedback events identify which model served the response?

## Key takeaways

- Routing savings can hide quality loss when metrics stay aggregated.

- Static holdout equivalence does not guarantee live quality.

- Per-tier instrumentation is required before gradual rollout.

- Quality-loss costs were estimated at four to five times the savings.

## Evidence

**T2** — Named author reports first-hand post-mortem work with a team.

## Source

[Pratik Rupareliya](https://towardsdatascience.com/we-built-a-routing-layer-to-cut-our-ai-costs-it-broke-the-product/) · towardsdatascience.com · 2026-06-27
