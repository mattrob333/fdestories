---
id: "sidekick-s-continual-learning-loop-2026-shopify"
title: "How Shopify retrains Sidekick from production failures"
author: "Andrew McNamara and Cody Mazza-Anthony"
organization: "Shopify"
date: "2026-08-05"
url: "https://shopify.engineering/sidekicks-continual-learning-loop"
source_type: "engineering-blog"
industries: ["retail-ecommerce"]
problem_types: ["latency-cost", "evaluation-measurement"]
software_types: ["agentic-workflow", "fine-tuning-mlops"]
platforms_used: ["shopify"]
engagement_phases: ["production-rollout", "evaluation-hardening"]
summary: "Shopify turned hard cases from Sidekick's GraphQL agent into training trajectories for a specialized model. It reports lower latency and a 96% serving cost reduction."
key_takeaways: ["Anchor the judge in expert scores and randomly sampled traffic.", "Send failed repairs for human annotation before turning them into training examples."]
evidence_tier: "T2"
evidence_note: "Shopify describes the GraphQL agent's production learning loop and reports a 96% serving cost reduction for that workflow."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Shopify used frontier models to get its Sidekick GraphQL agent into production. Real merchant traffic then exposed ambiguous requests, incomplete context, and tool failures. The team defined quality with a rubric covering completeness, execution, response quality, and safety so it had a common standard for annotation, evaluation, and training.

## What went wrong

Frontier models were expensive and slow to serve at scale. A rejected output or user correction left the deployed weights unchanged. Changes to prompts, tool definitions, and orchestration improved the baseline up to a point, while recurring difficult conversations continued to provide examples of where behavior broke down.

## How they fixed it

Shopify calibrated a judge against expert annotations and used it to select low-scoring anonymized production conversations. A panel critiqued failures and an arbiter turned its findings into repair guidance for replay. Successful replay produced training trajectories. Cases that still failed went to human annotators. The team distilled trajectories into a smaller model and used the judge score as a reinforcement learning reward.

## Key takeaways

- Anchor the judge in expert scores and randomly sampled traffic.
- Send failed repairs for human annotation before turning them into training examples.

## Evidence

**T2**. Shopify describes the GraphQL agent's production learning loop and reports a 96% serving cost reduction for that workflow.

## Source

[Andrew McNamara and Cody Mazza-Anthony](https://shopify.engineering/sidekicks-continual-learning-loop) · Shopify · 2026-08-05
