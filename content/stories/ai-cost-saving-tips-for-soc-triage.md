---
id: "ai-cost-saving-tips-for-soc-triage"
title: "AI Cost Saving Tips for SOC Triage"
author: "Ethan Robish"
organization: "exa.ai"
date: "2026-06-04"
url: "https://exa.ai/library/podcast/hvpytp1tqf5/episode/2z5n6w93fyk"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["latency-cost", "soc-alert-triage", "model-routing-cost", "runaway-cost-loops"]
software_types: ["soc-triage-automation", "model-routing", "llm-caching", "llm-evaluation-harness"]
platforms_used: ["anthropic-claude", "openai", "aws-bedrock", "git", "azure", "workday"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "The guest runs AI triage on grouped SOC cases, not raw alerts. He uses Haiku for initial triage and reserves larger models for harder cases. He also uses deterministic code, caching, and batch work to cut repeated model calls."
key_takeaways: ["Reduce input volume before you reduce model size.", "Use the smallest model that passes side-by-side tests.", "Cache repeated context and verdicts.", "Use deterministic code for grouping and repeatable steps."]
evidence_tier: "T3"
evidence_note: "Named podcast guest discusses first-hand SOC work."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected the largest model to handle high alert volume. In reality, per-alert calls with a large model raised cost fast."
---

## Context

The guest runs AI triage on grouped SOC cases, not raw alerts. He uses Haiku for initial triage and reserves larger models for harder cases. He also uses deterministic code, caching, and batch work to cut repeated model calls.

## What went wrong

- **High alert volume drove high model cost.** — *Root cause:* Each alert triggered a model call with large context.
- **Large model runs cost up to $500 to $1,000 per run.** — *Root cause:* Opus 4.6 with a million context window on Bedrock for large customer tests.
- **Raw logs made prompts noisy and expensive.** — *Root cause:* Repeated logs, runbooks, and tool definitions were pushed into models again and again.

## How to respond

- **Group alerts into cases with deterministic code before calling AI.** — The team moved from hundreds or thousands of items to tens of cases. Trade-off: Requires building grouping logic before model use.
- **Use Haiku for initial case triage.** — Initial triage needs speed and low cost more than top reasoning. Trade-off: Smaller model may miss complex cases.
- **Run models side by side to compare quality and cost.** — The team could pick the smallest model that met the task. Trade-off: Adds evaluation work up front.
- **Use prompt caching, deduplication, and cached verdicts.** — Repeated context no longer paid for on every call. Trade-off: Small prompt changes can break caching.
- **Use batch APIs for non-urgent security work.** — Non-urgent work did not need real-time model speed. Trade-off: Adds delay for non-urgent tasks.

## Measured outcomes and stack

- **Cost per large Opus run**: Up to $500 to $1,000 per run → n/a *(first-hand)*
- **Input volume to AI**: Hundreds or thousands of alerts → Tens of cases *(first-hand)*
- **Stack:** models=Anthropic Haiku, Anthropic Sonnet, Anthropic Opus | orchestration/RAG=Alert grouping into cases, Prompt caching, RAG, Deduplication | enterprise=n/a

## Playbook steps

- Group alerts into cases with code before any model call.
- Start with the smallest model for initial triage.
- Test Haiku, Sonnet, and Opus side by side on the same cases.
- Cache repeated prompts and verdicts.
- Send non-urgent work to batch APIs.
- Reserve frontier models for cases that need deep reasoning.
- **Trap / anti-pattern:** Send every alert to the largest model.
- **Trap / anti-pattern:** Dump raw logs into every prompt.
- **Trap / anti-pattern:** Change prompts in ways that break prompt caching.
- **Trap / anti-pattern:** Skip budget caps and circuit breakers.
- **Ask on scoping call:** How many alerts arrive per hour, and how many become cases?
- **Ask on scoping call:** Which tasks need real-time answers?
- **Ask on scoping call:** Which tasks can run in batch?
- **Ask on scoping call:** What quality loss is acceptable for initial triage?

## Key takeaways

- Reduce input volume before you reduce model size.

- Use the smallest model that passes side-by-side tests.

- Cache repeated context and verdicts.

- Use deterministic code for grouping and repeatable steps.

## Evidence

**T3** — Named podcast guest discusses first-hand SOC work.

## Source

[Ethan Robish](https://exa.ai/library/podcast/hvpytp1tqf5/episode/2z5n6w93fyk) · exa.ai · 2026-06-04
