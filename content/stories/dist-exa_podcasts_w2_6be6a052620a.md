---
id: "dist-exa_podcasts_w2_6be6a052620a"
title: "Cloudflare AI Hosting vs AWS, Vercel, and Self-Hosted"
author: "podcast_guest"
organization: "exa.ai"
date: "2026-09-14"
url: "https://exa.ai/library/podcast/s38y9jq7ss5/episode/5s7fsnrb81g"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["latency-cost", "dependency-lock-in", "workflow-orchestration", "production-monitoring-drift"]
software_types: ["agentic-workflow", "rag-enterprise-search", "llm-caching"]
platforms_used: ["postgres", "aws-bedrock", "openai", "anthropic-claude", "vllm", "bm25", "langgraph", "aws-bedrock-agents", "openai-gpt-4", "langchain"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "The podcast compares Cloudflare edge hosting with AWS, Vercel, and self-hosted AI agents. It cites low startup time and hybrid search on Cloudflare. It warns that state handling can multiply token use and that proprietary state APIs raise switching costs."
key_takeaways: ["State design drives token cost more than model choice alone.", "Edge isolates reduce startup time but do not remove upstream inference latency.", "Hybrid search needs both vector and keyword paths.", "Portability must be tested at the state layer, not only the SDK layer."]
evidence_tier: "T4"
evidence_note: "Unidentified speakers discuss a cited deep research report and vendor pricing."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected familiar web physics and predictable billing. Multi-turn agents instead created token amplification, latency spikes, and state problems that broke traditional serverless assumptions."
---

## Context

The podcast compares Cloudflare edge hosting with AWS, Vercel, and self-hosted AI agents. It cites low startup time and hybrid search on Cloudflare. It warns that state handling can multiply token use and that proprietary state APIs raise switching costs.



- **Other tools mentioned:** Cloudflare Workers, Cloudflare Workers AI, Cloudflare Vectorize, Cloudflare AI Search, Cloudflare AI Gateway, Cloudflare Durable Objects, Cloudflare Sandbox SDK, Vercel AI SDK

## What went wrong

- **Token amplification from reprompting accumulated history on every loop.** — *Root cause:* Stateless execution required the model to reprocess past tokens each turn.
- **State management broke traditional serverless models.** — *Root cause:* Multi-turn agents need durable coordination across turns.
- **Vendor lock-in through proprietary state and safety APIs.** — *Root cause:* Durable Objects and custom guardrails required re-architecture to leave.
- **Self-hosted latency degraded under traffic spikes.** — *Root cause:* Fixed GPU VRAM capacity could not absorb bursts.

## How to respond

- **Use Cloudflare Durable Objects for stateful agent memory and coordination.** — State stayed with the edge runtime instead of being reprompted each loop. Trade-off: Migration away requires re-architecting state management.
- **Use Vectorize and AI Search for hybrid HNSW plus BM25 retrieval.** — Dense vectors and keyword matching were handled as one managed pipeline. Trade-off: Retrieval depends on Cloudflare-managed services.
- **Use AI Gateway for edge caching, rate limiting, and observability.** — Caching and limits were applied before inference calls. Trade-off: Adds another proprietary layer to the request path.
- **Use V8 isolates for Workers instead of containers.** — Startup stayed under five milliseconds in the cited figures. Trade-off: Isolate limits may not fit every workload.

## Measured outcomes and stack

- **Cloudflare Stack cost at 10,000 monthly requests**: $19.35 per month *(vendor-claimed)*
- **Cloudflare Workers startup time**: under five milliseconds *(vendor-claimed)*
- **Workers AI time to first token, small dense models**: 200 to 500 milliseconds *(vendor-claimed)*
- **vLLM time to first token on H100s**: under 150 milliseconds *(vendor-claimed)*
- **Bedrock Agents token consumption multiplier from reprompting history**: 1x → 3x to 5x *(unverified)*
- **Stack:** models=OpenAI models, Anthropic models, small dense models | orchestration/RAG=Cloudflare Workers, Cloudflare Vectorize, Cloudflare AI Search, HNSW dense vector indexing, BM25 keyword matching, Cloudflare AI Gateway | enterprise=Postgres, AWS Bedrock Agents, Vercel AI SDK

## Playbook steps

- Define the workload tier before choosing a host.
- Measure startup time, time to first token, and total latency separately.
- Design state handling before building agent loops.
- Test retrieval with dense vectors plus BM25.
- Add caching and rate limits at the gateway.
- Estimate switching cost for state and guardrail APIs.
- **Trap / anti-pattern:** Reprompt full history on every loop without state storage.
- **Trap / anti-pattern:** Assume steady-state GPU latency holds during traffic spikes.
- **Trap / anti-pattern:** Build safety nets only on proprietary APIs.
- **Trap / anti-pattern:** Treat low idle cost as proof of low agent cost.
- **Ask on scoping call:** What is the monthly request tier and burst pattern?
- **Ask on scoping call:** How long must agent state persist?
- **Ask on scoping call:** Which models must run at the edge versus upstream?
- **Ask on scoping call:** What compliance and data sovereignty rules apply?
- **Ask on scoping call:** What is the exit cost if state APIs change?

## Key takeaways

- State design drives token cost more than model choice alone.

- Edge isolates reduce startup time but do not remove upstream inference latency.

- Hybrid search needs both vector and keyword paths.

- Portability must be tested at the state layer, not only the SDK layer.

## Evidence

**T4** — Unidentified speakers discuss a cited deep research report and vendor pricing.

## Source

[podcast_guest](https://exa.ai/library/podcast/s38y9jq7ss5/episode/5s7fsnrb81g) · exa.ai · 2026-09-14
