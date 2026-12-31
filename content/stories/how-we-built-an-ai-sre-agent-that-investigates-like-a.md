---
id: "how-we-built-an-ai-sre-agent-that-investigates-like-a"
title: "Datadog traced a crashing pod beyond the memory error"
author: "Daniel Shan and Tristan Ratchford"
organization: "Datadog"
date: "2026-01-12"
url: "https://www.datadoghq.com/blog/building-bits-ai-sre/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["hallucination-reliability", "model-capability-gaps"]
software_types: ["sre-incident-investigation", "agentic-workflow"]
platforms_used: ["datadog", "datadog-bits-investigation", "kafka"]
engagement_phases: ["prototype-poc", "evaluation-hardening"]
summary: "An early Bits investigation stopped at memory exhaustion. Targeted follow-up queries linked the pod crash to unusually large payloads."
key_takeaways: ["Grade whether an explanation reaches the event that produced the symptom.", "Use labeled incidents to test reasoning across multiple signals."]
evidence_tier: "T2"
evidence_note: "Datadog presents selected investigations and describes its internal benchmark. These examples do not establish the frequency of successful diagnoses across deployments."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Datadog built Bits Investigation to help on-call engineers investigate alerts across services. Engineers could draw on a large volume of telemetry, but an investigation still needed to explain how a particular signal led to the alert. The team collected and labeled incidents with engineers across hundreds of internal teams.

## What went wrong

Early attempts to put more telemetry in front of the model degraded its performance or exceeded its context window. In a CrashLoopBackOff investigation the agent identified a pod that ran out of memory. That explained the restart while leaving the engineer with another question about what had changed in the workload.

## How they fixed it

The revised agent forms possible explanations and queries live telemetry for evidence that supports or contradicts each one. It divides a complex explanation into smaller questions and follows up on supported leads. In the pod case this exposed an influx of unusually large payloads. In a separate Kafka investigation the agent linked lag to a spike in commit latency.

## Key takeaways

- Grade whether an explanation reaches the event that produced the symptom.
- Use labeled incidents to test reasoning across multiple signals.

## Evidence

**T2** Datadog presents selected investigations and describes its internal benchmark. These examples do not establish the frequency of successful diagnoses across deployments.

## Source

[Daniel Shan and Tristan Ratchford](https://www.datadoghq.com/blog/building-bits-ai-sre/) · Datadog · 2026-01-12
