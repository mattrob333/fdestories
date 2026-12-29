---
id: "intercom-fin-65-resolution-rate-through-context"
title: "Intercom Fin: 65% Resolution Rate Through Context Engineering and Production A/B Tests"
author: "Nathan Labenz"
organization: "The Cognitive Revolution"
date: "2025-10-04"
url: "https://www.cognitiverevolution.ai/the-customer-service-revolution-building-fin-with-eoghan-mccabe-fergal-reid-of-intercom/"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "hallucination-reliability", "latency-cost", "pilot-scoping-pricing", "llm-as-judge-bias"]
software_types: ["customer-support-automation", "llm-evaluation-harness"]
platforms_used: ["openai-gpt-4", "anthropic-claude", "salesforce", "intercom", "shopify", "notion-ai"]
engagement_phases: ["evaluation-hardening", "production-rollout", "adoption-training"]
summary: "Intercom built Fin as an AI customer service agent. The team reports a 65% resolution rate. Gains came mainly from context engineering, retrieval, re-ranking, prompting, and workflow design. The team tests changes in production with large A/B tests."
key_takeaways: ["Context engineering drove most Fin gains, not base model changes.", "Production A/B testing revealed small but real resolution differences.", "Intercom charges $0.99 per resolution."]
evidence_tier: "T3"
evidence_note: "Named Intercom CEO and Chief AI Officer as podcast guests; claims are first-hand vendor statements."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected model improvements to drive most gains. In reality, model improvements contributed only a few percentage points of a greater-than-30-point increase since launch."
---

## Context

Intercom built Fin as an AI customer service agent. The team reports a 65% resolution rate. Gains came mainly from context engineering, retrieval, re-ranking, prompting, and workflow design. The team tests changes in production with large A/B tests.



- **Other tools mentioned:** Fin

## What went wrong

- **Offline evals cannot capture messy human communication perfectly.** — *Root cause:* Human communication is messy and resolution differences as small as 0.1 percentage point matter.
- **Model intelligence was not the main bottleneck.** — *Root cause:* GPT-4 was already intelligent enough for most customer service work.

## How they fixed it

- **Optimized retrieval, re-ranking, prompting, and workflow design through many rounds.** — Delivered most of the greater-than-30-percentage-point resolution increase since launch. Trade-off: Requires continuous experimentation and production testing.
- **Ran massively overpowered A/B tests in production.** — Detected resolution changes of a tenth of a percentage point. Trade-off: Requires very large deployment scale to detect small changes.
- **Priced Fin at $0.99 per resolution.** — Outcome-based pricing tied cost to successful resolution.

## Measured outcomes and stack

- **Resolution rate**: 65% *(vendor-claimed)*
- **Resolution rate increase since launch**: >30 percentage points *(vendor-claimed)*
- **Price per resolution**: $0.99 *(vendor-claimed)*
- **Monthly improvement streak**: 1% improvement, month after month, for 30 months *(vendor-claimed)*
- **Customer base**: more than 400,000 businesses *(vendor-claimed)*
- **Stack:** models=GPT-4 | orchestration/RAG=Retrieval, Re-ranking, Prompting, Workflow design | enterprise=n/a

## Playbook steps

- Backtest new models quickly, then test in production.
- Optimize retrieval, re-ranking, prompting, and workflow design in rounds.
- Use large A/B tests to detect 0.1 percentage point changes.
- Track external AI developments as a distributed core competence of the AI group.
- **Trap / anti-pattern:** Do not fall in love with offline evals.
- **Trap / anti-pattern:** Do not assume new model releases are the main driver of resolution gains.
- **Trap / anti-pattern:** Do not rely on vibes instead of production testing.
- **Ask on scoping call:** Can you run production A/B tests at sufficient scale?
- **Ask on scoping call:** What resolution rate change is worth detecting?
- **Ask on scoping call:** Is outcome-based pricing acceptable to buyers?

## Key takeaways

- Context engineering drove most Fin gains, not base model changes.

- Production A/B testing revealed small but real resolution differences.

- Intercom charges $0.99 per resolution.

## Evidence

**T3** — Named Intercom CEO and Chief AI Officer as podcast guests; claims are first-hand vendor statements.

## Source

[Nathan Labenz](https://www.cognitiverevolution.ai/the-customer-service-revolution-building-fin-with-eoghan-mccabe-fergal-reid-of-intercom/) · The Cognitive Revolution · 2025-10-04
