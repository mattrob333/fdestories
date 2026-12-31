---
id: "supercharging-ml-ai-foundations-at-instacart-instacart"
title: "Instacart rebuilds ML foundations to shorten the path to production"
author: "Haixun Wang, Jagannath Putrevu"
organization: "Instacart"
date: "2023-08-15"
url: "https://company.instacart.com/tech-innovation/supercharging-ml-ai-foundations-at-instacart"
source_type: "engineering-blog"
industries: ["retail-ecommerce"]
problem_types: ["workflow-orchestration", "latency-cost", "handoff-maintainability", "user-adoption-change-mgmt"]
software_types: ["fine-tuning-mlops", "decision-intelligence-platform"]
platforms_used: []
engagement_phases: ["data-integration", "production-rollout", "adoption-training"]
summary: "Teams at Instacart once built separate ML infrastructure and could take over a month to ship a model. An in-house platform, a redesigned feature store and new serving tools reduced setup time and latency."
key_takeaways: ["Team-by-team ML infrastructure leaves no common path to production.", "Give ML engineers ready development environments so hardware access does not wait on infrastructure changes.", "Moving model serving off a slow runtime can cut tail latency sharply."]
evidence_tier: "T2"
evidence_note: "A first-party Instacart engineering post by named authors. Performance figures are self-reported without measurement detail."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Instacart deployed its first machine learning models in 2014 for logistics, and use spread to search, recommendations, ads, fraud and growth. Haixun Wang and Jagannath Putrevu describe an in-house ML platform started in early 2021 and a further initiative in the first half of 2023 to harden it and widen adoption.

## What went wrong

Most models were trained on laptops or on custom infrastructure that each team built, with no shared patterns, and putting one into production sometimes took more than a month. The first platform helped, but robustness and maturity still limited adoption. Feature onboarding took days. For ML engineers the only route to high-performance hardware required several infrastructure pull requests that could take days or weeks, and configuring ML applications often took weeks or months.

## How they fixed it

Instacart redesigned its Feature Store and added Feature Marketplace, bringing feature onboarding under an hour, and batched cross-table fetches made queries up to 85% faster. Privacy annotations helped halve ingestion cost and cut the database footprint by 50%. Remote development environments gave ML engineers notebooks in minutes, and distributed training with Ray allowed 10x or more data. Moving TensorFlow serving from Python services to a Go-based system cut P99 latency by 85%. Teams can now build ML applications from the Griffin interface, and the Axon platform runs bandit experiments. The authors list broader adoption and LLM serving as work still ahead.

## Key takeaways

- Team-by-team ML infrastructure leaves no common path to production.
- Give ML engineers ready development environments so hardware access does not wait on infrastructure changes.
- Moving model serving off a slow runtime can cut tail latency sharply.

## Evidence

**T2**: A first-party Instacart engineering post by named authors. Performance figures are self-reported without measurement detail.

## Source

[Haixun Wang, Jagannath Putrevu](https://company.instacart.com/tech-innovation/supercharging-ml-ai-foundations-at-instacart) · Instacart · 2023-08-15
