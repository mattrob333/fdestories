---
id: "cost-optimizing-assemblyai-speech-to-text-inference-on"
title: "Running AssemblyAI speech-to-text inference on EC2 Spot with queue retries"
author: "Belair Albahagwi, Mimi Chiang, Sandeep Kampa"
organization: "AssemblyAI"
date: "2026-11-13"
url: "https://aws.amazon.com/blogs/machine-learning/cost-optimizing-assemblyai-speech-to-text-inference-on-aws-with-amazon-ec2-spot/"
source_type: "case-study"
industries: ["horizontal-enterprise"]
problem_types: ["latency-cost", "workflow-orchestration", "security-compliance-rbac"]
software_types: ["voice-ai"]
platforms_used: ["aws-lambda"]
engagement_phases: ["production-rollout", "handoff-maintenance"]
summary: "AssemblyAI needed cheaper GPU inference without losing availability when Spot capacity is reclaimed with two minutes notice. It mixes Spot with On-Demand across GPU families and returns unfinished jobs to a queue."
key_takeaways: ["Keep an On-Demand baseline and use diversified Spot capacity for spikes.", "Return jobs that cannot finish in the interruption window to a queue at once.", "Deploy independent regional stacks where audio must stay in a jurisdiction."]
evidence_tier: "T3"
evidence_note: "An AWS customer solution post. It reports no measured savings or interruption rates in the reviewed text."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

AssemblyAI provides a speech-to-text API whose pipeline of deep learning models runs on NVIDIA GPUs at a scale of thousands of instances, one model per GPU. Running only On-Demand instances would be cost-prohibitive. Some regulated customers require audio to stay within specific geographic boundaries.

## What went wrong

Spot instances are cheaper but Amazon EC2 can reclaim them with a two-minute warning. Jobs last from about 15 seconds to several minutes, so some in-flight transcriptions could not finish in that window. Relying on one GPU family would also narrow the capacity pool. This is an architectural risk the design addresses; the post does not report a specific outage.

## How they fixed it

The service runs on Amazon ECS with capacity providers that keep an On-Demand baseline and add Spot capacity across g4dn, g5 and g6 families and Availability Zones, using price-capacity optimized allocation. Jobs are decoupled through Amazon SQS. An interruption notice triggers an EventBridge and Lambda handler that returns unfinished jobs to the queue for another task, and jobs that exhaust retries can be routed to a dead letter queue. Custom machine images with models and containers reduce recovery time. Separate Regions run independent copies of the stack.

## Key takeaways

- Keep an On-Demand baseline and use diversified Spot capacity for spikes.
- Return jobs that cannot finish in the interruption window to a queue at once.
- Deploy independent regional stacks where audio must stay in a jurisdiction.

## Evidence

**T3** — An AWS customer solution post. It reports no measured savings or interruption rates in the reviewed text.

## Source

[Belair Albahagwi, Mimi Chiang, Sandeep Kampa](https://aws.amazon.com/blogs/machine-learning/cost-optimizing-assemblyai-speech-to-text-inference-on-aws-with-amazon-ec2-spot/) · AssemblyAI · 2026-11-13
