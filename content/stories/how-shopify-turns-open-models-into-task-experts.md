---
id: "how-shopify-turns-open-models-into-task-experts"
title: "Shopify trains a specialist for Sidekick’s GraphQL work"
author: "Andrew McNamara and Logan Vegna"
organization: "Shopify"
date: "2026-10-21"
url: "https://shopify.engineering/open-model-task-experts"
source_type: "engineering-blog"
industries: ["retail-ecommerce"]
problem_types: ["latency-cost", "evaluation-measurement"]
software_types: ["agentic-workflow", "fine-tuning-mlops"]
platforms_used: ["shopify"]
engagement_phases: ["evaluation-hardening"]
summary: "Shopify assigned Sidekick’s GraphQL work to an open model trained for that specific task."
key_takeaways: ["Use a human-graded target for the specific task.", "Replay serving workloads with realistic multi-turn cache behavior."]
evidence_tier: "T2"
evidence_note: "Shopify reports its own evaluation and load replay for the GraphQL subagent. The cost estimate applies to the tested traffic."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Shopify assigned Sidekick’s GraphQL work to an open model trained for that specific task. Sidekick’s main model plans the work with the merchant. The GraphQL subagent reads the API schema and documentation, then writes and runs queries against the store.

## What went wrong

In that subagent, the model read about 40 tokens for each token it wrote. Reading schemas and documentation accounted for context the frontier API charged for on every request. Replacing that model required preserving query completeness, execution and response quality while improving serving economics.

## How they fixed it

Product experts defined a rubric and calibrated a judge against held-out human labels. Shopify first improved its frontier agent to establish a comparison, then post-trained NVIDIA Nemotron 3.5 Lightning. A nightly pipeline reran sampled failures with hints, removed the hints from successful examples and anonymized the conversations for training. A production-trace load replay with synthetic text measured median full-response time of 0.87 seconds against 6.50 seconds for the frontier API, with about 90% lower serving cost.

## Key takeaways

- Use a human-graded target for the specific task.
- Replay serving workloads with realistic multi-turn cache behavior.

## Evidence

**T2**. Shopify reports its own evaluation and load replay for the GraphQL subagent. The cost estimate applies to the tested traffic.

## Source

[Andrew McNamara and Logan Vegna](https://shopify.engineering/open-model-task-experts) · Shopify · 2026-10-21
