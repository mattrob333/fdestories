---
id: "shopify-builds-infrastructure-first-and-uses-evals"
title: "Shopify Builds Infrastructure First and Uses Evals to Swap Models"
author: "Farhan Thawar"
organization: "exa.ai"
date: "2026-06-24"
url: "https://exa.ai/library/podcast/y6q0bd2fffl/episode/v8h2vlcklpt"
source_type: "interview-podcast"
industries: ["retail-ecommerce"]
problem_types: ["evaluation-measurement", "latency-cost", "handoff-maintainability"]
software_types: ["copilot-assistant", "llm-evaluation-harness", "model-routing", "fine-tuning-mlops"]
platforms_used: ["shopify", "anthropic-claude", "openai-codex", "claude-code", "slack", "github"]
engagement_phases: ["prototype-poc", "data-integration", "evaluation-hardening", "production-rollout"]
summary: "Shopify prioritizes reusable infrastructure over one-off features. The team uses an internal LLM proxy for bulk token buying, reporting, and failover across providers. Evals with golden data sets let the team test different models, sizes, and reasoning levels."
key_takeaways: ["Shopify treats infrastructure as the default build target.", "An LLM proxy centralizes access, reporting, and failover.", "Evals make model size and reasoning level testable choices.", "Prototypes inform a clean rebuild, not a production patch."]
evidence_tier: "T3"
evidence_note: "Named Shopify head of engineering speaking as podcast guest."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected building infrastructure to take two or three months versus two or three weeks for a feature. With AI tools, the guest said infrastructure can now be built at nearly the same speed as a feature."
---

## Context

Shopify prioritizes reusable infrastructure over one-off features. The team uses an internal LLM proxy for bulk token buying, reporting, and failover across providers. Evals with golden data sets let the team test different models, sizes, and reasoning levels.



- **Other tools mentioned:** River, Toloka

## What went wrong

- **Model availability issues on one provider** — *Root cause:* Single-provider dependency
- **No repeatable way to judge a new model** — *Root cause:* One-off builds without evals
- **Frontier models may not fit narrow tasks** — *Root cause:* Limited training data for specific recommendation tasks

## How to respond

- **Route all model traffic through an internal LLM proxy** — Proxy provides bulk buying, reporting, and automatic failover to another provider Trade-off: Requires internal proxy operation and reporting
- **Build golden data sets for evals per problem** — Evals allow plug-and-play testing of model, size, and reasoning level Trade-off: Requires curated and generated evaluation data
- **Prototype, test with a small segment, delete prototype code, and rebuild from scratch** — Rebuild uses learnings from the test instead of carrying prototype limits forward Trade-off: Discards prototype code after testing
- **Fine-tune a model for narrow tasks such as clothing recommendations** — A specialized model can fit a task a frontier model does not serve well Trade-off: Needs task-specific data and evals

## Measured outcomes and stack

- **Stack:** models=frontier models, Opus, fine-tuned models | orchestration/RAG=internal LLM proxy, River | enterprise=Shopify platform, data warehouse

## Playbook steps

- Build reusable infrastructure before one-off features.
- Route model calls through a proxy for failover and reporting.
- Create a golden data set before swapping models.
- Prototype for a small merchant, geography, or buyer segment.
- Delete prototype code and rebuild from test learnings.
- Fine-tune a smaller model when a frontier model lacks task data.
- **Trap / anti-pattern:** Building feature by feature without reusable infrastructure.
- **Trap / anti-pattern:** Shipping one-off AI builds with no repeatable eval.
- **Trap / anti-pattern:** Assuming a frontier model fits every narrow task.
- **Ask on scoping call:** Which infrastructure will other teams reuse after this feature?
- **Ask on scoping call:** What golden data set proves a model swap is safe?
- **Ask on scoping call:** Which provider failover path applies in production?
- **Ask on scoping call:** Does this task need a frontier model or a fine-tuned model?

## Key takeaways

- Shopify treats infrastructure as the default build target.

- An LLM proxy centralizes access, reporting, and failover.

- Evals make model size and reasoning level testable choices.

- Prototypes inform a clean rebuild, not a production patch.

## Evidence

**T3** — Named Shopify head of engineering speaking as podcast guest.

## Source

[Farhan Thawar](https://exa.ai/library/podcast/y6q0bd2fffl/episode/v8h2vlcklpt) · exa.ai · 2026-06-24
