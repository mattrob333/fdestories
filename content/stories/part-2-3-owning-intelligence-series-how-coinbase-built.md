---
id: "part-2-3-owning-intelligence-series-how-coinbase-built"
title: "Newer LLM releases scored worse on Coinbase's fraud benchmark"
author: "Yao Ma and Xuwei Tan"
organization: "Coinbase"
date: "2026-10-07"
url: "https://www.coinbase.com/blog/part-two-owning-intelligence-series"
source_type: "engineering-blog"
industries: ["financial-services"]
problem_types: ["evaluation-measurement", "model-capability-gaps", "production-monitoring-drift", "latency-cost", "model-governance-mrm"]
software_types: ["agentic-workflow", "llm-evaluation-harness", "fine-tuning-mlops"]
platforms_used: ["openai", "anthropic-claude"]
engagement_phases: ["evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "Coinbase replayed 16,140 Onramp transactions through several model releases used by its fraud agent. Each newer version had lower recall, F1 and dollar-weighted recall than its predecessor. The team then post-trained an open-weight model on its own data."
key_takeaways: ["Treat a model upgrade in a risk system as a change in decision policy.", "Compare candidates on the same cohort with fixed guidance and a fixed decision policy.", "Track dollar-weighted recall alongside incident counts."]
evidence_tier: "T2"
evidence_note: "First-party Coinbase engineering post with a stated benchmark size and method. The offline replay compares models and does not measure live business impact, and the authors say they cannot attribute the cause of the regressions."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Coinbase layered an LLM risk agent on top of the existing machine learning model and rules in its Onramp flow. The agent reviews recent transaction behavior after those checks and returns a risk classification. That raised a practical question about which model should power it and when to upgrade. To answer it, the team built a fixed benchmark of 16,140 transactions across 7,293 users, drawn from nine weeks of production data before the agent was rolled out, containing 813 confirmed fraudulent transactions.

## What went wrong

Across three pairs, Opus 4.5 to Opus 5, Sonnet 4.6 to Sonnet 5, and GPT-5.4 to GPT-5.6 (sol), the newer release had lower recall, F1 and dollar-weighted recall. Sonnet recall fell by 22.2 percentage points and its dollar-weighted recall by 22.9 points. GPT precision rose by 11.5 points while recall fell by 20.7 points and dollar-weighted recall by 21.8 points. The authors list shifted decision boundaries, post-training trade-offs and changed data mixtures as plausible explanations, and state that the benchmark shows a regression without showing its cause.

## How they fixed it

The team evaluated every candidate on the same cohort, with the same contextual review procedure and a fixed risk-to-decision policy, and chose a period before the agent launched so its own blocking decisions could not bias the observed outcomes. Candidates were judged on precision, recall, F1 and dollar-weighted recall together. The findings motivated post-training Qwen3.5-9B on a proprietary Onramp fraud dataset using SkyRL on Anyscale. The post reports that the resulting model outperformed Opus 4.5 on all four fraud detection metrics and delivered 55% lower end-to-end online serving latency.

## Key takeaways

- Treat a model upgrade in a risk system as a change in decision policy.
- Compare candidates on the same cohort with fixed guidance and a fixed decision policy.
- Track dollar-weighted recall alongside incident counts.

## Evidence

**T2** — First-party Coinbase engineering post with a stated benchmark size and method. The offline replay compares models and does not measure live business impact, and the authors say they cannot attribute the cause of the regressions.

## Source

[Yao Ma and Xuwei Tan](https://www.coinbase.com/blog/part-two-owning-intelligence-series) · Coinbase · 2026-10-07
