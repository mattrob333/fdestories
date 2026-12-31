---
id: "how-agentforce-data-library-powers-rag-with-99-99-uptime"
title: "Salesforce traced Agentforce Data Library latency to redundant retrieval queries"
author: "Lily Xiao"
organization: "Salesforce"
date: "2025-03-10"
url: "https://engineering.salesforce.com/optimizing-ai-retrieval-how-agentforce-data-library-powers-rag-with-99-99-uptime/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["latency-cost", "hallucination-reliability", "enterprise-search-permissions", "production-monitoring-drift"]
software_types: ["rag-enterprise-search", "customer-support-automation"]
platforms_used: ["salesforce", "salesforce-agentforce", "salesforce-data-cloud"]
engagement_phases: ["production-rollout", "evaluation-hardening", "security-governance"]
summary: "After general availability, Agentforce Data Library showed uneven retrieval latency, especially under heavy load. Tracing found redundant Data Cloud queries and sequential steps that could run in parallel. The team changed filtering, execution and retriever scoring."
key_takeaways: ["Trace each retrieval stage before tuning latency.", "Filter queries early to remove redundant lookups.", "Carry user permissions and field-level security into cross-org retrieval."]
evidence_tier: "T2"
evidence_note: "Salesforce engineering Q&A with the director who leads the system. It gives no before and after latency or accuracy measurements."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Agentforce Data Library is a retrieval augmented generation system that ingests Salesforce knowledge articles, uploaded files and web data, and serves AI-driven customer interactions across enterprise organizations. The article is a question and answer feature with Lily Xiao, the director of software engineering who leads it.

## What went wrong

After launch, some queries ran quickly while others slowed unexpectedly, particularly under heavy workloads. Distributed tracing and API profiling showed that retriever selection logic issued redundant Data Cloud queries, some steps ran sequentially when they could run in parallel, and prioritization did not consistently favor high-confidence sources. The team also saw hallucinations after launch, often tied to low-confidence retrievals without enough grounding.

## How they fixed it

The team optimized query pre-filtering to remove redundant lookups, restructured retriever execution to reduce unnecessary fallback dependencies and refined the prioritization scoring model, which it says made response times more predictable. For grounding, each retriever now produces a confidence score, indexing embeds extra metadata, and low-confidence queries are adjusted and rerun. Context-aware retrieval policies keep authentication scopes and field-level security across orgs, and sandboxes replicate production retrieval configuration. New features pass internal testing, sandboxes, flagged early access and benchmarking before general release.

## Key takeaways

- Trace each retrieval stage before tuning latency.
- Filter queries early to remove redundant lookups.
- Carry user permissions and field-level security into cross-org retrieval.

## Evidence

**T2** — Salesforce engineering Q&A with the director who leads the system. It gives no before and after latency or accuracy measurements.

## Source

[Lily Xiao](https://engineering.salesforce.com/optimizing-ai-retrieval-how-agentforce-data-library-powers-rag-with-99-99-uptime/) · Salesforce · 2025-03-10
