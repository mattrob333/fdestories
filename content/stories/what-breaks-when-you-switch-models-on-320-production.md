---
id: "what-breaks-when-you-switch-models-on-320-production"
title: "What breaks when you switch models on 320 production-style items"
author: "KH Labs"
organization: "khlabs.dev"
date: "unknown"
url: "https://www.khlabs.dev/research/model-migration/"
source_type: "research-paper"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "latency-cost", "hallucination-reliability", "semantic-business-logic"]
software_types: ["customer-support-automation", "document-extraction-idp", "llm-evaluation-harness"]
platforms_used: ["google-gemini", "anthropic-claude", "openai", "openai-gpt-4"]
engagement_phases: ["evaluation-hardening", "production-rollout"]
summary: "KH Labs ran one old model and seven replacements on the same 320 production-style items at temperature 0. Newer models scored better on average. Every replacement still broke cases the old model handled correctly. Net scores hid this churn."
key_takeaways: ["Every replacement broke some prior cases.", "Item-level fixed versus broke counts reveal migration risk.", "Policy-dependent support answers need deeper testing than extraction.", "Hidden reasoning tokens can multiply measured cost."]
evidence_tier: "T2"
evidence_note: "Named lab reports its own runs on 12-13 Nov 2026 with item-level comparisons."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected a higher average score to mean a safe drop-in. In reality, even better models broke prior cases, and flat averages hid outcome changes."
---

## Context

KH Labs ran one old model and seven replacements on the same 320 production-style items at temperature 0. Newer models scored better on average. Every replacement still broke cases the old model handled correctly. Net scores hid this churn.



- **Other tools mentioned:** gpt-oss-120b

## What went wrong

- **Better models broke policy-bound support cases.** — *Root cause:* Model behavior changed on refund approval and promo-code rules.
- **Cheap model broke schema and invented policy.** — *Root cause:* gpt-oss-120b sent country names instead of ISO codes and added unsupported policy conditions.
- **Tool-call traps carried over or appeared.** — *Root cause:* Models refunded pending authorizations and passed mistyped order numbers to lookup tools.
- **Measured cost rose far above list-price ratios.** — *Root cause:* Hidden reasoning tokens increased output volume per answer.

## How to respond

- **Compare models item by item and count fixed versus broke cases.** — It exposed churn that net scores hid. Trade-off: Requires a labeled regression set before migration.
- **Focus testing effort on policy-dependent answers, not simple extraction.** — Six of eight models got all 11 fields right on all 120 invoices. Trade-off: Extraction still needs a short regression set.

## Measured outcomes and stack

- **Gemini 3.8 Flash support emails correctly handled**: 59/80 → 73/80 *(first-hand)*
- **Claude Sonnet 5.5 support emails correctly handled**: 59/80 → 75/80 *(first-hand)*
- **gpt-oss-120b support emails correctly handled**: 59/80 → 63/80 *(first-hand)*
- **gpt-oss-120b wrong answers**: 8 → 16 *(first-hand)*
- **Gemini 3.8 Flash support answer cost**: 1.0x baseline → 5.2x *(first-hand)*
- **Median latency on support answers**: 1.0 s → 3.5 s and 2.7 s *(first-hand)*
- **Stack:** models=Gemini 3 Flash, Gemini 3.8 Flash, Gemini 3.5 Flash-Lite, Gemini 3.1 Flash-Lite, Claude Sonnet 5.5, Claude Opus 5.5 | orchestration/RAG=n/a | enterprise=n/a

## Playbook steps

- Freeze the same items, prompts, settings, and judges for old and new models.
- Run at temperature 0 and compare item by item.
- Count fixed cases and broke cases separately.
- Test policy traps, tool-call traps, and schema requirements.
- Measure tokens, cost per answer, and median latency.
- Use a short regression set for extraction tasks.
- **Trap / anti-pattern:** Judge a migration by net score alone.
- **Trap / anti-pattern:** Assume a flat average means no behavior change.
- **Trap / anti-pattern:** Assume list-price ratios predict measured cost.
- **Trap / anti-pattern:** Skip gateway schema validation for tool calls.
- **Ask on scoping call:** Which cases must never regress on policy rules?
- **Ask on scoping call:** Which tool calls have irreversible side effects?
- **Ask on scoping call:** What is the acceptable broke count per 80 cases?
- **Ask on scoping call:** What latency and cost per answer are allowed?

## Key takeaways

- Every replacement broke some prior cases.

- Item-level fixed versus broke counts reveal migration risk.

- Policy-dependent support answers need deeper testing than extraction.

- Hidden reasoning tokens can multiply measured cost.

## Evidence

**T2** — Named lab reports its own runs on 12-13 Nov 2026 with item-level comparisons.

## Source

[KH Labs](https://www.khlabs.dev/research/model-migration/) · khlabs.dev · unknown
