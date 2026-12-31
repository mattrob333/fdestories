---
id: "closing-the-verification-loop-observability-driven"
title: "Datadog tests agent-written systems against production-like workloads"
author: "Alp Keles"
organization: "Datadog"
date: "2026-03-09"
url: "https://www.datadoghq.com/blog/ai/harness-first-agents/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "latency-cost"]
software_types: ["code-engineering-ai"]
platforms_used: ["datadog", "anthropic-claude", "openai-codex", "kafka"]
engagement_phases: ["evaluation-hardening"]
summary: "Datadog layered compatibility, simulation, and mirrored traffic checks after a generated Redis-compatible server passed tests with behavioral and memory issues."
key_takeaways: ["Test compatibility at the response boundary.", "Measure resource footprint on mirrored workloads as well as microbenchmarks."]
evidence_tier: "T2"
evidence_note: "The engineering account reports staging observations and improvements for redis-rust, with Helix discussed as a separate application of the approach."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Datadog experimented with coding agents to build complete systems after using them to optimize individual functions. One project, redis-rust, aimed to produce a server compatible with Redis. Its initial agent-generated version compiled and passed tests. Datadog then investigated whether those checks were strong enough to establish functional and operational parity.

## What went wrong

Some error responses diverged from Redis in ways that looked reasonable but were incorrect for compatibility. Early tests also missed timing-dependent behavior. A staging shadow cluster showed comparable latency but initially used eight times as much memory as Redis 8.4. Datadog attributed part of the difference to startup buffer allocation tuned for a microbenchmark.

## How they fixed it

The team added a shadow-state oracle to compare responses after operations, deterministic simulation for timing and fault behavior, specifications for distributed protocols, and the official Redis compatibility suite. It mirrored the same traffic to the staging candidate and its counterpart. The agent used telemetry to guide changes that reduced the candidate's memory footprint by 87%. Datadog carried the layered approach into Helix, pairing design constraints with simulation and empirical checks. The team also checked distributed behavior with Maelstrom and used bounded verification for properties of its merge logic.

## Key takeaways

- Test compatibility at the response boundary.
- Measure resource footprint on mirrored workloads as well as microbenchmarks.

## Evidence

**T2**

The engineering account reports staging observations and improvements for redis-rust, with Helix discussed as a separate application of the approach.

## Source

[Alp Keles](https://www.datadoghq.com/blog/ai/harness-first-agents/) · Datadog · 2026-03-09
