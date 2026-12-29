---
id: "doordash-decoupled-search-grounding-cut-search-costs-over"
title: "DoorDash Decoupled Search Grounding Cut Search Costs Over 98%"
author: "Amardeep Kumar, Emmanuel Aboah Boateng, Siddarth Kodwani, Kyle MacDonald"
organization: "DoorDash"
date: "2026-10-29"
url: "https://careersatdoordash.com/blog/how-doordash-reduced-llm-search-costs-by-98-without-losing-accuracy/"
source_type: "engineering-blog"
industries: ["retail-ecommerce"]
problem_types: ["latency-cost", "evaluation-measurement", "dependency-lock-in", "hallucination-reliability"]
software_types: ["rag-enterprise-search", "llm-evaluation-harness", "llm-caching", "model-routing"]
platforms_used: ["openai", "anthropic-claude", "google-gemini", "mcp"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "DoorDash built Decoupled Search Grounding (DSG) to separate reasoning from retrieval. DSG uses a shared MCP-compatible gateway with provider routing, caching, and telemetry. In QIU evaluation, DSG matched or slightly exceeded native-search accuracy while reducing search costs by more than 98%."
key_takeaways: ["Decoupling grounding preserved accuracy while making cost and latency tunable.", "A shared cache compounds value across workloads.", "Structured tool boundaries reduce search-induced verbosity.", "The durable asset is the grounding interface, not a measured price point."]
evidence_tier: "T2"
evidence_note: "Named DoorDash engineers report first-hand production evaluation results."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected native search to be sufficient for grounding. Native search instead hid retrieval controls, prevented reuse, and induced verbose off-contract outputs."
---

## Context

DoorDash built Decoupled Search Grounding (DSG) to separate reasoning from retrieval. DSG uses a shared MCP-compatible gateway with provider routing, caching, and telemetry. In QIU evaluation, DSG matched or slightly exceeded native-search accuracy while reducing search costs by more than 98%.

## What went wrong

- **Native search coupled model choice to search provider and hid cost and latency.** — *Root cause:* Provider API invoked its own search stack and stitched results into generation.
- **Repeated queries across agents paid for duplicate searches.** — *Root cause:* No shared interception point existed for query reuse.
- **Native search induced verbose outputs that broke JSON, enum, and Boolean contracts.** — *Root cause:* Search results entered the generation stream instead of a structured tool boundary.

## How they fixed it

- **Built a shared gateway that separates reasoning from retrieval.** — Teams could change models or providers without replacing the other layer. Trade-off: Added a new shared layer and third-party provider dependency.
- **Added exact and semantic caching behind the gateway with per-provider entries and TTLs.** — A warm shared cache served repeated queries across workloads. Trade-off: Cache freshness required TTL tuning for recency-sensitive queries.
- **Returned evidence as structured tool responses and exposed retrieval depth as a parameter.** — Models received evidence without generation-stream framing, and depth could be tuned per workload. Trade-off: Depth increases could add latency and cost.

## Measured outcomes and stack

- **QIU search cost reduction**: Native search → More than 98% lower *(first-hand)*
- **Warm cache latency reduction**: 4,570 ms → 1,465 ms *(first-hand)*
- **Cache hit rate**: 6.2% → 99.4% *(first-hand)*
- **Search cost per 1K queries**: $0.7385 → $0.0045 *(first-hand)*
- **SimpleQA accuracy at depth 2 to 6**: 78.7% → 84.9% *(first-hand)*
- **Claude Sonnet 4 native-search answer-only violations on HotpotQA**: 78.1% *(first-hand)*
- **Stack:** models=GPT-4o, GPT-4o-mini, Gemini 2.5 Flash, Gemini 2.5 Pro, Claude Sonnet 4 | orchestration/RAG=Decoupled Search Grounding gateway, Model Context Protocol, Exact and semantic cache, Structured tool responses | enterprise=Catalog evidence, Web search providers

## Playbook steps

- Separate reasoning from retrieval behind a shared gateway.
- Expose provider choice, retrieval depth, caching, cost, and latency as controls.
- Return evidence as structured tool responses, not generation-stream text.
- Cache exact and semantic results with per-provider TTLs.
- Log provider, cache outcome, depth, latency, and cost per query.
- Evaluate against native search on public benchmarks and the production workload.
- **Trap / anti-pattern:** Treat native search as a permanent default instead of a per-workload choice.
- **Trap / anti-pattern:** Assume a high cache hit rate means stale results without TTL controls.
- **Trap / anti-pattern:** Expect one retrieval call to solve multi-hop reasoning.
- **Trap / anti-pattern:** Rely on prompt instructions alone to enforce output contracts after search is enabled.
- **Ask on scoping call:** Which workloads need freshness versus control and cost tuning?
- **Ask on scoping call:** How often do queries repeat across agents or applications?
- **Ask on scoping call:** Which outputs must parse as JSON, enum, or Boolean?
- **Ask on scoping call:** What retrieval depth gives acceptable accuracy for each workload?

## Key takeaways

- Decoupling grounding preserved accuracy while making cost and latency tunable.

- A shared cache compounds value across workloads.

- Structured tool boundaries reduce search-induced verbosity.

- The durable asset is the grounding interface, not a measured price point.

## Evidence

**T2** — Named DoorDash engineers report first-hand production evaluation results.

## Source

[Amardeep Kumar, Emmanuel Aboah Boateng, Siddarth Kodwani, Kyle MacDonald](https://careersatdoordash.com/blog/how-doordash-reduced-llm-search-costs-by-98-without-losing-accuracy/) · DoorDash · 2026-10-29
