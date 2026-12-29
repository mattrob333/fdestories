---
id: "how-prompt-caching-made-long-context-llm-agents-viable"
title: "How Prompt Caching Made Long-Context LLM Agents Viable"
author: "PY"
organization: "PY"
date: "unknown"
url: "https://www.youtube.com/watch?v=H-k7oYjwruM"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["latency-cost", "runaway-cost-loops"]
software_types: ["llm-caching", "agentic-workflow", "rag-enterprise-search"]
platforms_used: ["anthropic-claude", "openai", "google-gemini", "vllm"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "Prompt caching reuses KV state for identical prompt prefixes across requests. This avoids repeated prefill work for long system prompts and tool histories. The source reports lower input cost and faster first-token time on repeated prompts."
key_takeaways: ["Prefill is compute bound; decode is memory bandwidth bound.", "KV reuse works only when token and position stay identical.", "Prefix stability matters more than raw prompt length for cost.", "Cache hits create a measurable timing signal that needs isolation."]
evidence_tier: "T5"
evidence_note: "Secondary YouTube engineering deep dive with named provider and runtime examples."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams may assume a shorter prompt is always cheaper. A longer stable prompt that caches often can cost less than a shorter volatile prompt that never hits."
---

## Context

Prompt caching reuses KV state for identical prompt prefixes across requests. This avoids repeated prefill work for long system prompts and tool histories. The source reports lower input cost and faster first-token time on repeated prompts.


- **Other tools mentioned:** DeepSeek, SGLang

## What went wrong

- **Repeated prefill reprocessed the same long prefix on every turn.** — *Root cause:* Without cross-request prefix caching, each request recomputed K and V for byte-identical tokens.
- **Small changes in the prefix broke cache hits.** — *Root cause:* Timestamps, non-deterministic JSON key ordering, and mid-prefix inserts changed hashes or positions.
- **Cache timing exposed a cross-tenant side channel.** — *Root cause:* Hits returned faster than misses, allowing timing probes to infer other tenants' prefixes.

## How to respond

- **Keep the cacheable prefix immutable and confine variability to a small dynamic tail.** — Identical prefix tokens produce identical hash chains and reusable KV blocks. Trade-off: Dynamic content must move to the end, even if that changes prompt layout.
- **Use block-based sharing with paged attention or a radix tree.** — Requests sharing a prefix point to the same physical KV blocks. Trade-off: Smaller blocks raise hit rates but grow block tables; larger blocks improve GPU efficiency but lengthen uncached tails.
- **Isolate caches per organization.** — Per-organization isolation blocks cross-tenant probing. Trade-off: Less sharing across tenants reduces potential reuse.

## Measured outcomes and stack

- **Input cost reduction from caching**: 50 to 90% *(unverified)*
- **Time to first token reduction**: up to 85% *(unverified)*
- **vLLM repeat time to first token on 10,000 token prompt**: 4.3 seconds → 0.6 seconds *(unverified)*
- **Prefix-heavy throughput with radix attention**: up to 6.4 times higher throughput *(unverified)*
- **Anthropic cache hit price**: 90% discount *(vendor-claimed)*
- **Stack:** models=Anthropic models, OpenAI models, Gemini models, DeepSeek models | orchestration/RAG=vLLM automatic prefix caching, Paged attention, Radix attention | enterprise=n/a

## Playbook steps

- Place stable instructions, persona, guardrails, and tool catalogs in the prefix.
- Put timestamps, user turns, and other variable data in the dynamic tail.
- Serialize tool definitions deterministically so hashes stay stable.
- Measure hit rate and first-token time on repeated sessions.
- Isolate caches by organization or tenant.
- **Trap / anti-pattern:** Injecting a timestamp into a system prompt for logging.
- **Trap / anti-pattern:** Serializing JSON tool definitions with non-deterministic key ordering.
- **Trap / anti-pattern:** Inserting a working-memory blob in the middle of a prefix.
- **Trap / anti-pattern:** Assuming position-independent caching is available from major APIs.
- **Ask on scoping call:** What share of each prompt is byte-identical across turns?
- **Ask on scoping call:** Where does variable data enter the prompt today?
- **Ask on scoping call:** Which provider caching mode and TTL fit the session pattern?
- **Ask on scoping call:** What tenant isolation does the cache require?

## Key takeaways

- Prefill is compute bound; decode is memory bandwidth bound.

- KV reuse works only when token and position stay identical.

- Prefix stability matters more than raw prompt length for cost.

- Cache hits create a measurable timing signal that needs isolation.

## Evidence

**T5** — Secondary YouTube engineering deep dive with named provider and runtime examples.

## Source

[PY](https://www.youtube.com/watch?v=H-k7oYjwruM) · PY · unknown
