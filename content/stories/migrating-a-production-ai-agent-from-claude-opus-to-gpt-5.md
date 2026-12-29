---
id: "migrating-a-production-ai-agent-from-claude-opus-to-gpt-5"
title: "Migrating a production AI agent from Claude Opus to GPT-5.6"
author: "Lorenzo Gentile"
organization: "ploy.ai"
date: "2026-07-09"
url: "https://ploy.ai/blog/migrating-a-production-ai-agent-to-gpt-5-6"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "latency-cost", "model-capability-gaps", "handoff-maintainability"]
software_types: ["code-engineering-ai", "llm-evaluation-harness"]
platforms_used: ["openai", "anthropic-claude"]
engagement_phases: ["evaluation-hardening", "production-rollout"]
summary: "Ploy migrated its production website-building agent from Claude Opus 4.8 to GPT-5.6 Sol after head-to-head evals. The first run exposed harness bias and provider-specific tool, caching, and reasoning differences. After fixes, completed builds were faster, cheaper, and scored at or above the incumbent."
key_takeaways: ["Harness bias can hide a better model or reward old-model behavior.", "Tool schema design must match how the target model emits function calls.", "Prompt caching is provider-specific and can dominate apparent cost.", "A schema transform at the provider boundary can fix behavior without changing tools."]
evidence_tier: "T2"
evidence_note: "Named first-hand author at Ploy describing production migration and evals."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected a model swap through the AI SDK to be mostly configuration. Instead, provider differences in tool arguments, prompt caching, and reasoning replay broke assumptions across the stack."
---

## Context

Ploy migrated its production website-building agent from Claude Opus 4.8 to GPT-5.6 Sol after head-to-head evals. The first run exposed harness bias and provider-specific tool, caching, and reasoning differences. After fixes, completed builds were faster, cheaper, and scored at or above the incumbent.



- **Other tools mentioned:** Vercel AI SDK

## What went wrong

- **Eval harness favored Opus sequential style and missed batched file reads.** — *Root cause:* Tool-call budgets and executor assumed Opus behavior; GPT-5.6 made parallel calls.
- **GPT-5.6 sent all 25 tool parameters with invented values, causing empty file reads.** — *Root cause:* Model emitted plausible defaults for unused optional parameters; tool treated them as real.
- **GPT-5.6 appeared about 50% more expensive due to prompt caching differences.** — *Root cause:* Implicit partial-prefix caching was dropped; new conversations re-billed the 29K-token static prefix.
- **Implicit minScore default of 1.0 failed defensible designs.** — *Root cause:* Dataset omitted minScore threshold and fallback was not flagged.

## How to respond

- **Fixed eval harness first, then reran redesign suite.** — Removed harness assumptions that penalized correct parallel behavior. Trade-off: Required triaging every failure against full traces before trusting pass rates.
- **Rewrote optional tool properties as required but nullable with anyOf [T, null] for OpenAI models, then stripped nulls before validation.** — Gave the model an explicit unused value instead of invented defaults. Trade-off: Added a provider-boundary schema transform; tool implementations stayed unchanged.
- **Rebuilt prompt caching using explicit prompt_cache_breakpoint markers and a mandatory prompt_cache_key.** — Matched OpenAI cache identity rules instead of Claude cache_control behavior. Trade-off: Key scoping affects shared-prefix hits and per-key throughput.

## Measured outcomes and stack

- **Wall-clock time per completed build**: 8m 00s → 3m 42s *(first-hand)*
- **Cost per completed build**: $3.06 → $2.22 *(first-hand)*
- **Empty file reads**: 52% → 0% *(first-hand)*
- **Tool calls for same work**: roughly 30% fewer *(first-hand)*
- **Claude prompt cache hit rate**: 92% to 96% *(first-hand)*
- **GPT-5.6 first-call hit rate with per-conversation key**: 0% *(first-hand)*
- **Stack:** models=GPT-5.6 Sol, Claude Opus 4.8, Claude Opus 4.7 | orchestration/RAG=Vercel AI SDK, Production eval harness with visual, content, tool-trajectory, and file checks | enterprise=n/a

## Playbook steps

- Fix the eval harness before trusting any cross-model number.
- Triage failures against full traces, including tool calls and model text.
- Check tool-call parameter filling across production traces.
- Transform optional parameters to nullable at the provider boundary if needed.
- Rebuild prompt caching for the target provider's explicit cache model.
- Rerun the redesign suite and compare cost, time, tokens, and visual score.
- **Trap / anti-pattern:** Trusting raw pass rates before triaging harness assumptions.
- **Trap / anti-pattern:** Prompting the model to omit unused parameters instead of changing the schema.
- **Trap / anti-pattern:** Assuming prompt caching behaves the same across providers.
- **Trap / anti-pattern:** Using per-conversation cache keys when a shared static prefix exists.
- **Ask on scoping call:** Does the eval harness support parallel and batched tool calls?
- **Ask on scoping call:** Which tool parameters are optional, and how does each model fill them?
- **Ask on scoping call:** How large is the static prompt prefix, and what cache key scope is needed?
- **Ask on scoping call:** What visual and content thresholds are explicit versus defaulted?

## Key takeaways

- Harness bias can hide a better model or reward old-model behavior.

- Tool schema design must match how the target model emits function calls.

- Prompt caching is provider-specific and can dominate apparent cost.

- A schema transform at the provider boundary can fix behavior without changing tools.

## Evidence

**T2** — Named first-hand author at Ploy describing production migration and evals.

## Source

[Lorenzo Gentile](https://ploy.ai/blog/migrating-a-production-ai-agent-to-gpt-5-6) · ploy.ai · 2026-07-09
