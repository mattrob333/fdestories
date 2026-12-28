---
id: "aws-llm-caching-cost-latency"
title: "When a cached answer stops saving money"
author: "Hanish Garg, Mike Kuentz & Parnab Basak"
organization: "AWS"
date: "2026-02-02"
url: "https://aws.amazon.com/blogs/database/optimize-llm-response-costs-and-latency-with-effective-caching/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["model-routing-cost", "latency-cost", "security-compliance-rbac"]
software_types: ["llm-caching", "rag-enterprise-search"]
platforms_used: ["aws-bedrock", "amazon-opensearch-serverless", "langchain", "postgres"]
engagement_phases: ["prototype-poc", "production-rollout", "evaluation-hardening", "handoff-maintenance"]
summary: "AWS compares prompt reuse with caching whole answers. A similar question can require a different answer after a policy or account changes."
key_takeaways: ["Separate reusable prompt text from user-specific results. Set expiry rules for each cache.", "Change the policy and verify the next response uses the new version."]
evidence_tier: "T4"
evidence_note: "AWS reports caching results for Bedrock. Savings vary with the share of requests that repeat the same input."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

AWS frames LLM inference as expensive and slow when the same or similar requests repeat: every cached response is pure savings compounding at scale, cached responses return in milliseconds, more concurrency bypasses inference entirely, and caching gives identical outputs for identical inputs where LLMs otherwise vary. The post distinguishes two strategies: prompt caching (cache dynamically created context/prompt prefixes) and request-response caching (store request-response pairs and reuse them).

## What went wrong

- **Long repeated prompts.** Document Q&A, code assistants, agentic search and long-form chat reuse system prompts, few-shot examples and retrieved documents across calls, recomputing prefixes every time.
- **Semantic similarity, not exact matches.** Natural-language queries vary; exact-match caching misses most reuse opportunities, while semantic caching adds embedding overhead and threshold-tuning risk.
- **Staleness and contamination.** Cached answers go stale when sources change; identical queries in different domains/contexts need different answers; cached content can persist PII.
- **Complexity tax.** Cache logic adds layers, failure points and monitoring; thundering-herd expiry can spike inference load.

## How to respond

- **Prompt caching (Bedrock).** Supported models cache repeated prompt prefixes, skipping recomputation — claimed up to 85% latency and up to 90% input-token cost reduction. Use for long, static, frequently repeated prefixes.
- **Request-response caching.** In-memory (MemoryDB, LangChain InMemoryCache for dev), disk-based (SQLite for moderate single-user volumes), external DB (GPTCache with ElastiCache Redis/Valkey, OpenSearch Service or DynamoDB; exact or semantic matching). Layer them: in-memory for identical questions within minutes/hours, Valkey distributed for region-specific frequent info, OpenSearch semantic for variations.
- **Invalidation.** TTL-based (matched to volatility — minutes for rapidly changing data, days for definitions; add random jitter so many keys do not expire at once), proactive invalidation (DELETE/UNLINK/DeleteItem/Delete-by-Query when knowledge bases change or a cached error is fixed), proactive update (preloading, batch refresh).
- **Guardrails and segregation.** Validate cached queries and responses for PII/protected classes (Bedrock Guardrails); segregate cache entries by domain context into distinct namespaces/indices/partitions to prevent cross-domain contamination.
- **Go/no-go heuristic.** "If caching can't be applied to at least 60% of system calls, the benefits might not outweigh the added complexity and maintenance overhead" — then prefer prompt optimization or streaming.

## Playbook steps

1. Start with prompt caching for stable prefixes (system prompt, few-shot, retrieved context); measure hit rates before building semantic caches.
2. Set TTL by data volatility and add jitter; name an owner for proactive invalidation on knowledge-base changes.
3. Segregate caches by tenant/domain context and run PII validation on cached content, not just live responses.
4. Apply the 60% coverage heuristic before investing in a semantic layer.

## Key takeaways

- Vendor reference post: the up-to-85%/up-to-90% prompt-caching figures and guardrail accuracy claims are AWS/Bedrock claims as stated; no customer deployment is measured.
- The durable value is the decision structure: prompt vs. request-response, exact vs. semantic, TTL vs. proactive invalidation, and the complexity budget.
- Semantic caching trades embedding overhead and threshold risk for hit rate; exact-match is cheaper and safer where request shapes are stable.

## Evidence

**T4** — AWS reports caching results for Bedrock. Savings vary with the share of requests that repeat the same input.

## Source

[Hanish Garg, Mike Kuentz & Parnab Basak](https://aws.amazon.com/blogs/database/optimize-llm-response-costs-and-latency-with-effective-caching/) · AWS · 2026-02-02
