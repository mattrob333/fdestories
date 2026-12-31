---
id: "how-we-migrated-a-live-routing-system-using-ai-assisted"
title: "Datadog redesigns Stream Router storage while keeping traffic live"
author: "Arnold Wakim"
organization: "Datadog"
date: "2026-06-23"
url: "https://www.datadoghq.com/blog/engineering/ai-assisted-storage-migration/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["legacy-integration", "latency-cost"]
software_types: ["legacy-code-modernization", "code-engineering-ai"]
platforms_used: ["postgres", "kafka", "anthropic-claude", "cursor", "datadog"]
engagement_phases: ["production-rollout"]
summary: "Stream Router hit FoundationDB transaction limits. Datadog redesigned its relational data model and used failing tests to guide AI-assisted method rewrites."
key_takeaways: ["Change the storage model when access patterns are the bottleneck.", "Use a test for expected behavior before asking a model to rewrite a method."]
evidence_tier: "T2"
evidence_note: "Datadog describes its own routing control plane, the storage limit, and the engineers' test-driven refactoring process."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Datadog's Stream Router tells metrics producers where to write and tells query services where to read. It also maintains routing history. The write side records changes, and the read side serves routing queries from exported snapshots so producers and queriers do not contact the write path directly.

## What went wrong

As the routing table grew, important operations hit FoundationDB's transaction size limit. Routing rules, streams, and sharding strategies were stored as key-value entries even though they reference one another. Application code rebuilt those relationships in memory. A direct move to PostgreSQL retaining the old access pattern was projected to take 45 minutes for the heaviest operations because thousands of sequential database round trips would still be required.

## How they fixed it

Engineers designed the new schema by hand, with database foreign keys reflecting references among routes, rules, streams, and sharding strategies. PostgreSQL was selected for the write side. For each method being rewritten, engineers supplied the prior implementation, the new schema, and a failing test to Claude or Cursor. Generated code was an initial implementation, checked against the expected behavior through tests. The migration had to preserve live routing service while the storage architecture changed.

## Key takeaways

- Change the storage model when access patterns are the bottleneck.
- Use a test for expected behavior before asking a model to rewrite a method.

## Evidence

**T2**

Datadog describes its own routing control plane, the storage limit, and the engineers' test-driven refactoring process.

## Source

[Arnold Wakim](https://www.datadoghq.com/blog/engineering/ai-assisted-storage-migration/) · Datadog · 2026-06-23
