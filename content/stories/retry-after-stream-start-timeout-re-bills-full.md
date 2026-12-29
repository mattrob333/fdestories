---
id: "retry-after-stream-start-timeout-re-bills-full"
title: "Retry after stream-start timeout re-bills full conversation due to lost cache_control"
author: "khjkj93-jpg"
organization: "Independent Engineering"
date: "unknown"
url: "https://github.com/code-yeongyu/senpi/issues/723"
source_type: "postmortem"
industries: ["horizontal-enterprise"]
problem_types: ["latency-cost", "runaway-cost-loops", "production-monitoring-drift"]
software_types: ["agentic-workflow", "llm-caching"]
platforms_used: ["anthropic-claude", "openai", "openai-codex", "mcp"]
engagement_phases: ["evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "A 244K-token turn exceeded a 30-second stream-start timeout. Retries dropped cache_control or moved cache breakpoints. Each retry then re-billed the full conversation at full price."
key_takeaways: ["Steady-state caching was healthy; the defect appeared only during failure recovery.", "A 30s retry cap made retries doomed at 240K+ token contexts.", "Preserving cache state on retry removes most storm cost."]
evidence_tier: "T2"
evidence_note: "Named first-hand reporter measured per-request usage at a logging proxy and a second commenter confirmed from transcripts."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected retries to re-send a byte-identical request and cost a cache read. Instead, retries stripped or shifted cache_control and re-wrote the whole conversation each attempt."
---

## Context

A 244K-token turn exceeded a 30-second stream-start timeout. Retries dropped cache_control or moved cache breakpoints. Each retry then re-billed the full conversation at full price.

- **Other tools mentioned:** senpi, bun, omo-ai, opencode

## What went wrong

- **Retries sent without any cache_control, billing the full conversation as fresh input.** — *Root cause:* Retry path stripped cache_control on some attempts.
- **Retries with cache_control moved breakpoint positions, so cache_read stayed pinned while cache_write re-billed the growing conversation.** — *Root cause:* Retry path rebuilt the message list and shifted breakpoint positions.
- **Retries were capped at 30,000ms even though the documented stream-start default was 90s.** — *Root cause:* Retry cap used min(configured, streamRetryTimeoutMs) with streamRetryTimeoutMs defaulting to 30000.

## How they fixed it

- **Retry the byte-identical request and preserve cache_control and stable breakpoint positions.** — A retried turn would cost a cache read, not a full-price write.
- **Set retry.provider.streamStartTimeoutMs to 180000 in agent settings.** — Local mitigation reported by the reporter.
- **Add backoff and a circuit breaker on consecutive stream-start failures.** — Hot 15s-interval retries amplified cost; backoff would cap worst-case spend.

## Measured outcomes and stack

- **Cost burned during one 6-minute retry storm**: ~$25 burned in 6 min *(first-hand)*
- **Uncached input on final retry attempt**: 167,229 tokens *(first-hand)*
- **Stream-start timeout occurrences in second confirmation session**: 66 occurrences *(first-hand)*
- **Cumulative tokens in second confirmation session**: 269.7M *(first-hand)*
- **Stack:** models=claude-opus-5 | orchestration/RAG=senpi retry/fallback path | enterprise=n/a

## Playbook steps

- Log per-request usage fields including cache_read and cache_creation_input_tokens.
- Verify retries re-send byte-identical requests with stable cache breakpoints.
- Reconcile retry timeout caps with the documented stream-start default.
- Add exponential backoff and a give-up threshold for consecutive stream-start failures.
- **Trap / anti-pattern:** Rebuilding the message list on retry and shifting cache breakpoints.
- **Trap / anti-pattern:** Retrying at a fixed 15s interval without backoff or a circuit breaker.
- **Trap / anti-pattern:** Capping every retry at 30s when large contexts need more than 30s to first byte.
- **Ask on scoping call:** What is the stream-start timeout for first attempts versus retries?
- **Ask on scoping call:** Do retries preserve cache_control and breakpoint positions byte-for-byte?
- **Ask on scoping call:** What backoff and give-up threshold cap retry spend?

## Key takeaways

- Steady-state caching was healthy; the defect appeared only during failure recovery.

- A 30s retry cap made retries doomed at 240K+ token contexts.

- Preserving cache state on retry removes most storm cost.

## Evidence

**T2** — Named first-hand reporter measured per-request usage at a logging proxy and a second commenter confirmed from transcripts.

## Source

[khjkj93-jpg](https://github.com/code-yeongyu/senpi/issues/723) · Independent Engineering · unknown
