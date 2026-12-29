---
id: "agent-cache-hit-fell-from-92-0-to-3-7-after-a-tool-choice"
title: "Agent cache hit fell from 92.0% to 3.7% after a tool_choice change"
author: "James Kwok"
organization: "Octopi"
date: "2026-12-23"
url: "https://dev.to/jk576/agent-costs-spiked-dont-blame-the-model-it-might-be-your-harness-bnm"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["latency-cost", "production-monitoring-drift", "evaluation-measurement"]
software_types: ["agentic-workflow", "llm-caching"]
platforms_used: ["github"]
engagement_phases: ["production-rollout", "evaluation-hardening", "handoff-maintenance"]
summary: "A summary request used tool_choice: 'none' to reuse a cached prefix. The provider stripped the tool surface and placed the request in a different cache space. Cache hit fell to 3.7% and latency rose. The team moved volatile data to the message tail and added prefix fingerprints."
key_takeaways: ["Cache reuse depends on harness request assembly, not only model choice.", "Identical messages can render differently when request-shape fields change.", "Separate fingerprints locate the changed section faster than a wire dump diff."]
evidence_tier: "T2"
evidence_note: "Named author reports first-hand incident in Octopi v0.113.1 with specific measurements."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected tool_choice to stay outside the cache key and keep the prefix reusable. The provider rendered a different request, so identical messages produced a cache miss."
---

## Context

A summary request used tool_choice: 'none' to reuse a cached prefix. The provider stripped the tool surface and placed the request in a different cache space. Cache hit fell to 3.7% and latency rose. The team moved volatile data to the message tail and added prefix fingerprints.



- **Other tools mentioned:** DeepSeek, Octopi

## What went wrong

- **Summary requests missed the session cache despite byte-identical prefix messages.** — *Root cause:* tool_choice: 'none' changed provider rendering and removed the tool surface from the prompt.
- **A single cache hit rate did not show which part of the request changed.** — *Root cause:* The harness had no fingerprint for tools, system prompt, and prefix messages separately.

## How they fixed it

- **Kept only cache-stable fragments in the system prompt and moved volatile data into a turn-scoped runtimeSnapshot at the message tail.** — History stayed append-only and the prefix stayed byte-stable across turns. Trade-off: Volatile data must be assembled at the tail on each turn.
- **Added a prefix fingerprint with three hashes for tools, system, and prefix messages.** — A hit drop now identifies which of the three sections moved. Trade-off: Request-shape fields outside messages were not covered in the first version.
- **Removed tool_choice from the request type and shared one request-building path for summary requests.** — No field remains to drift between session and summary requests. Trade-off: The field cannot be used for summary requests.

## Measured outcomes and stack

- **Cache hit rate**: 92.0% → 3.7% *(first-hand)*
- **Latency**: 22.0s → 36.7s *(first-hand)*
- **Rendered prompt tokens with tools**: 8,117 → 6,286 with tool_choice: 'none' *(first-hand)*
- **Estimated API cost after fixing cache issues in HOpt scan**: 5.8%–80.3% reduction *(unverified)*
- **Stack:** models=DeepSeek | orchestration/RAG=Octopi harness assembler, Prefix fingerprint guard | enterprise=n/a

## Playbook steps

- Keep the system prompt to cache-stable fragments only.
- Put recalled memory, datetime, and task state in a tail runtimeSnapshot.
- Keep history append-only.
- Fingerprint tools, system, and prefix messages separately.
- Count cached tokens against all offered prompt tokens, including side requests.
- Delete request fields that can drift, and hash remaining request-shape fields.
- **Trap / anti-pattern:** Assume the cache key uses only message bytes.
- **Trap / anti-pattern:** Put volatile fields in the system prompt or request head.
- **Trap / anti-pattern:** Report hit rate only for requests expected to hit.
- **Trap / anti-pattern:** Let tool order depend on map or plugin registry order.
- **Ask on scoping call:** Which request fields change provider rendering outside the message bytes?
- **Ask on scoping call:** Does the summary path use the same request builder as session requests?
- **Ask on scoping call:** What is the cache hit denominator, and does it include side requests?

## Key takeaways

- Cache reuse depends on harness request assembly, not only model choice.

- Identical messages can render differently when request-shape fields change.

- Separate fingerprints locate the changed section faster than a wire dump diff.

## Evidence

**T2** — Named author reports first-hand incident in Octopi v0.113.1 with specific measurements.

## Source

[James Kwok](https://dev.to/jk576/agent-costs-spiked-dont-blame-the-model-it-might-be-your-harness-bnm) · Octopi · 2026-12-23
