---
id: "zipline-ai-real-time-feature-and-embedding-compute"
title: "Zipline AI: Real-Time Feature and Embedding Compute from Airbnb Chronon"
author: "Varant Zanoyan"
organization: "exa.ai"
date: "2026-09-03"
url: "https://exa.ai/library/podcast/gqt1p9t6kfd/episode/0t25t3wkllm"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["latency-cost", "workflow-orchestration", "handoff-maintainability"]
software_types: ["fine-tuning-mlops"]
platforms_used: ["palantir-foundry", "palantir-aip", "openai", "snowflake", "slack", "postgres", "kafka", "stripe", "shopify", "ironclad"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "production-rollout"]
summary: "Zipline AI builds features and embeddings for machine learning models. The platform supports offline backfills for training data and online serving for real-time inference. The guest built an early version in four or five months after work on Chronon at Airbnb."
key_takeaways: ["Feature compute must support both batch training and real-time inference.", "Pipeline complexity can block model iteration more than model code.", "The stack evolved from PySpark and Spark Streaming to Spark and Flink."]
evidence_tier: "T3"
evidence_note: "Named podcast guest, co-founder and CEO of Zipline AI, speaking first-hand about prior Airbnb work."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected data pipelines to be a supporting task for model development. In practice, building and managing pipelines became a bottleneck for AI development."
---

## Context

Zipline AI builds features and embeddings for machine learning models. The platform supports offline backfills for training data and online serving for real-time inference. The guest built an early version in four or five months after work on Chronon at Airbnb.



- **Other tools mentioned:** Chronon, PySpark, Spark Streaming, Spark, Flink

## What went wrong

- **Data pipelines became a bottleneck for AI development at Airbnb.** — *Root cause:* Building and managing data pipelines required complex infrastructure work.
- **Backfills can be slow and expensive if not engineered correctly.** — *Root cause:* Large batch jobs need specific engineering to run fast and cheap.
- **Online inference requires low latency and high freshness.** — *Root cause:* Production models need transformed data served in real time.

## How to respond

- **Built a standalone feature and embedding platform from the Chronon work at Airbnb.** — The platform automates complex infrastructure needed to power models in production.
- **Used PySpark for the first offline batch version and Spark Streaming for the first online version.** — The guest later moved offline work to vanilla Spark and online processing to Flink.

## Measured outcomes and stack

- **Initial build duration**: Four or five months *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=Offline batch computation, Online streaming computation | enterprise=n/a

## Playbook steps

- Separate offline batch computation from online serving.
- Design backfills to be fast and cheap before scaling volume.
- Serve features and embeddings with low latency and high freshness for inference.
- Automate pipeline infrastructure so model teams can iterate faster.
- **Trap / anti-pattern:** Treat data pipelines as a side task instead of core model infrastructure.
- **Trap / anti-pattern:** Assume large backfills will stay cheap without specific engineering.
- **Ask on scoping call:** What latency and freshness does online inference require?
- **Ask on scoping call:** What volume and cost limits apply to training backfills?
- **Ask on scoping call:** Which teams own feature definitions and pipeline maintenance?

## Key takeaways

- Feature compute must support both batch training and real-time inference.

- Pipeline complexity can block model iteration more than model code.

- The stack evolved from PySpark and Spark Streaming to Spark and Flink.

## Evidence

**T3** — Named podcast guest, co-founder and CEO of Zipline AI, speaking first-hand about prior Airbnb work.

## Source

[Varant Zanoyan](https://exa.ai/library/podcast/gqt1p9t6kfd/episode/0t25t3wkllm) · exa.ai · 2026-09-03
