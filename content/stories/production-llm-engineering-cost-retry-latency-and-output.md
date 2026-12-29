---
id: "production-llm-engineering-cost-retry-latency-and-output"
title: "Production LLM Engineering: Cost, Retry, Latency, and Output Validation Failures"
author: "Emily"
organization: "PracHub"
date: "2026-06-16"
url: "https://medium.com/prachub/production-llm-engineering-the-hard-problems-that-tutorials-dont-prepare-you-for-05884925a5dc"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["runaway-cost-loops", "latency-cost", "evaluation-measurement", "hallucination-reliability"]
software_types: ["copilot-assistant", "rag-enterprise-search", "document-extraction-idp", "llm-caching"]
platforms_used: ["openai", "anthropic-claude", "pydantic-ai"]
engagement_phases: ["prototype-poc", "production-rollout", "evaluation-hardening"]
summary: "The author shipped three LLM features: a code review assistant, natural language search, and document summarization for legal teams. Each worked in staging but failed in production. Failures included cost runaway, incorrect retries, p99 latency, and invalid structured output."
key_takeaways: ["Staging success does not prove production cost or latency control.", "Retry logic must branch by HTTP error type.", "Streaming and caching address perceived and repeated-query latency.", "Structured output still needs semantic validation for complex schemas."]
evidence_tier: "T2"
evidence_note: "Named author reports first-hand experience shipping three LLM features."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected staging performance to predict production behavior. Production traffic exposed cost, latency, and API failure modes that staging did not show."
---

## Context

The author shipped three LLM features: a code review assistant, natural language search, and document summarization for legal teams. Each worked in staging but failed in production. Failures included cost runaway, incorrect retries, p99 latency, and invalid structured output.



- **Other tools mentioned:** tiktoken

## What went wrong

- **Summarization cost increased by roughly $34,000 above daily average by Saturday morning.** — *Root cause:* Job triggered once per chunk per retry. Malformed PDFs generated excess chunks. No token counting, budget cap, or alerting.
- **Retries failed for rate limits and context-length errors.** — *Root cause:* Naive retry logic ignored Retry-After header and retried identical oversized requests that always returned 400.
- **Customer-facing search p99 latency reached 14 seconds against a 2 second p95 requirement.** — *Root cause:* Fat-tail first-token latency and variable output token generation under real load.
- **Code review assistant returned invalid JSON that failed parsing.** — *Root cause:* Model output included markdown fences, extra text, or missing braces despite JSON instructions.

## How they fixed it

- **Added CostGuard with token counting via tiktoken, per-call and per-document limits, and cost estimation before calls.** — Prevents excess chunks and unbounded calls before API spend occurs. Trade-off: Adds pre-call counting and limit checks.
- **Handled 429 by waiting for Retry-After, 400 context errors by reducing input, and 500/503 with exponential backoff.** — Matches retry behavior to the actual API failure mode. Trade-off: Requires error-type-specific handling instead of one retry decorator.
- **Used streaming, hard HTTP timeouts with fallback, and semantic-hash caching for repeated queries.** — Streaming improves perceived latency. Cache reduces p50 for duplicate queries. Trade-off: Streaming does not reduce total latency. Cache needs semantic key design.
- **Used multi-attempt JSON extraction with Pydantic validation and OpenAI structured output mode for simple schemas.** — Validation catches parse failures and enforces schema before use. Trade-off: Structured output can degrade semantic quality on complex nested schemas.

## Measured outcomes and stack

- **OpenAI invoice projection increase**: daily average first four days → roughly $34,000 increase *(first-hand)*
- **Search p99 latency in production**: staging median around 800ms → 14 seconds *(first-hand)*
- **Search latency requirement**: 2 seconds for the 95th percentile *(first-hand)*
- **Stack:** models=gpt-4o | orchestration/RAG=chunking, streaming API, semantic caching | enterprise=n/a

## Playbook steps

- Count tokens and estimate cost before each LLM call.
- Set per-call and per-document call limits.
- Read Retry-After on 429 errors before retrying.
- Reduce input and retry on context-length 400 errors.
- Use exponential backoff only for 500 and 503 errors.
- Stream user-facing responses and set hard timeouts with fallback.
- **Trap / anti-pattern:** No token counting, cost estimate, budget cap, or alerting before launch.
- **Trap / anti-pattern:** Retrying context-length errors with the same request.
- **Trap / anti-pattern:** Retrying 429 errors immediately or at fixed backoff.
- **Trap / anti-pattern:** Waiting for full non-streaming responses on user-facing features.
- **Trap / anti-pattern:** Trusting JSON instructions without parsing and validation.
- **Ask on scoping call:** What is the maximum cost per document or request?
- **Ask on scoping call:** What p95 and p99 latency targets apply under real load?
- **Ask on scoping call:** What fallback behavior is acceptable on timeout?
- **Ask on scoping call:** What share of queries are exact or near duplicates?

## Key takeaways

- Staging success does not prove production cost or latency control.

- Retry logic must branch by HTTP error type.

- Streaming and caching address perceived and repeated-query latency.

- Structured output still needs semantic validation for complex schemas.

## Evidence

**T2** — Named author reports first-hand experience shipping three LLM features.

## Source

[Emily](https://medium.com/prachub/production-llm-engineering-the-hard-problems-that-tutorials-dont-prepare-you-for-05884925a5dc) · PracHub · 2026-06-16
