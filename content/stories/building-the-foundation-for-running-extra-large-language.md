---
id: "building-the-foundation-for-running-extra-large-language"
title: "Cloudflare split prompt processing from token generation for Kimi"
author: "Michelle Chen, Kevin Flansburg, Vlad Krasnov"
organization: "Cloudflare"
date: "2026-04-16"
url: "https://blog.cloudflare.com/high-performance-llms/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["latency-cost", "workflow-orchestration"]
software_types: ["llm-caching", "agentic-workflow"]
platforms_used: []
engagement_phases: ["production-rollout"]
summary: "Cloudflare routed prompt processing and token generation to separate server pools and balanced work by estimated tokens in flight as customer traffic changed."
key_takeaways: ["Size the server pools against the observed mix of input and output tokens.", "Verify that streaming responses preserve cached token accounting across servers."]
evidence_tier: "T2"
evidence_note: "Cloudflare reports that p90 time per token fell from about 100 milliseconds to 20–30 milliseconds. The team also observed lower time to first token while request volume grew on the same GPU allocation."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

On Workers AI, a request for Kimi K2.5 starts with prefill, which processes the prompt and populates a key-value cache. Decoding then uses that state to generate output. The first stage draws heavily on computation. The second depends on the rate at which the GPU can read memory.

## What went wrong

Running both stages on the same machine left GPU resources underused as each stage waited for the other. The mix of input and output tokens shifted sharply after public launch. Separating the stages introduced a coordination problem of its own because inference servers required different information to transfer cached state.

## How they fixed it

Cloudflare built a load balancer that estimated outstanding tokens for each endpoint in separate prefill and decode pools. It passed cache transfer information to the decode server and rewrote streaming responses to include details from prefill. The team retuned the configuration for the new traffic mix and used shared caching so nodes could reuse work performed elsewhere in the cluster.

## Key takeaways

- Size the server pools against the observed mix of input and output tokens.
- Verify that streaming responses preserve cached token accounting across servers.

## Evidence

**T2** Cloudflare reports that p90 time per token fell from about 100 milliseconds to 20–30 milliseconds. The team also observed lower time to first token while request volume grew on the same GPU allocation.

## Source

[Michelle Chen, Kevin Flansburg, Vlad Krasnov](https://blog.cloudflare.com/high-performance-llms/) · Cloudflare · 2026-04-16
