---
id: "ramp-financial-llm-benchmarks-for-ocr-policy-and-routing"
title: "Ramp Financial LLM Benchmarks for OCR, Policy, and Routing"
author: "Kedar Thakkar, Anton Biryukov, Ashwin Kumar"
organization: "engineering.ramp.com"
date: "2026-03-09"
url: "https://engineering.ramp.com/post/financial-benchmarks"
source_type: "engineering-blog"
industries: ["financial-services"]
problem_types: ["evaluation-measurement", "unstructured-documents", "latency-cost", "security-compliance-rbac"]
software_types: ["document-extraction-idp", "finance-ap-automation", "llm-evaluation-harness", "agentic-workflow"]
platforms_used: ["anthropic-claude", "openai", "google-gemini", "openai-gpt-4"]
engagement_phases: ["evaluation-hardening", "production-rollout"]
summary: "Ramp built internal benchmarks for invoice OCR, financial statement OCR, policy review, autocoding, compliance, and fund routing. The team tested Claude, GPT, Gemini, and other models on real customer tasks. Results varied by task. Cost and latency mattered as much as accuracy."
key_takeaways: ["Gemini 3 Flash led invoice OCR on cost-adjusted performance.", "Claude models were more precise on financial statements at strict tolerance.", "Gemini 3 models led autocoding on accuracy and latency.", "Fund routing results were consistent across models and favored cost and tools."]
evidence_tier: "T2"
evidence_note: "Named Ramp engineers describe first-hand internal benchmarks."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected higher reasoning to improve all tasks. Reality: reasoning helped OCR but did not improve fund routing results."
---

## Context

Ramp built internal benchmarks for invoice OCR, financial statement OCR, policy review, autocoding, compliance, and fund routing. The team tested Claude, GPT, Gemini, and other models on real customer tasks. Results varied by task. Cost and latency mattered as much as accuracy.



- **Other tools mentioned:** Kimi K2.5

## What went wrong

- **Invoice extraction failed on ambiguous dates and derived fields.** — *Root cause:* Fields depended on other extracted fields and business-specific patterns.
- **Financial statements used non-standard line item names.** — *Root cause:* Naming and derived metrics varied across companies.
- **Human feedback for incorrect fund routing was often missing.** — *Root cause:* Users did not always correct incorrect routing.
- **Compliance misses could onboard prohibited businesses.** — *Root cause:* False negatives create compliance failure for partners.

## How to respond

- **Learn invoice patterns from a business past submitted bills.** — Model could auto-populate fields like invoice number even when absent from document. Trade-off: Requires history to learn patterns.
- **Use tolerance thresholds for financial statement match rate.** — Showed Claude models were more precise while Gemini limited large misses. Trade-off: Looser tolerance hides precision differences.
- **Curate ground-truth routing samples that are non-trivial.** — Provided stronger signal than sparse human corrections. Trade-off: Manual curation effort.
- **Ground smart routing agent with web search.** — Demonstrated considerable performance improvements across all models. Trade-off: Added tool dependency.

## Measured outcomes and stack

- **Invoice OCR perfect extraction rate vs cost**: Gemini 3 Flash at less than 1/3rd the cost of GPT 5.1 high reasoning *(first-hand)*
- **Financial statement match rate multiple**: GPT-4.1 at 1.00x → Claude Opus 4.6 at 1.14x *(first-hand)*
- **Fund routing override rate multiple**: GPT-5.1 at 1.00x → GPT-5.2 at 1.01x *(first-hand)*
- **Stack:** models=Claude Opus 4.6, Claude Sonnet 4.6, GPT-5.4, GPT-5.2, GPT-5.1, GPT-5 mini | orchestration/RAG=Contextual OCR using past submitted bills, Smart routing agent with previous failure examples, Web search grounding for smart routing | enterprise=Ramp Accounts Payable, Ramp partner compliance framework

## Playbook steps

- Define task-specific metrics such as perfect extraction rate and override rate.
- Test each model with its best reasoning variant per benchmark.
- Plot cost and latency against accuracy to find Pareto frontier.
- Use past submitted bills to teach business-specific extraction patterns.
- Curate reliable ground-truth samples when human feedback is sparse.
- Add web search grounding when reasoning alone does not improve routing.
- **Trap / anti-pattern:** Assume higher reasoning improves every task.
- **Trap / anti-pattern:** Use only strict tolerance and miss large-miss behavior.
- **Trap / anti-pattern:** Rely on user corrections as ground truth for routing.
- **Trap / anti-pattern:** Optimize accuracy alone and ignore latency for high-throughput autocoding.
- **Ask on scoping call:** What is the cost of a false negative in compliance checks?
- **Ask on scoping call:** How much history exists to learn business-specific patterns?
- **Ask on scoping call:** What tolerance is acceptable for extracted financial values?
- **Ask on scoping call:** How often do users correct wrong routing decisions?

## Key takeaways

- Gemini 3 Flash led invoice OCR on cost-adjusted performance.

- Claude models were more precise on financial statements at strict tolerance.

- Gemini 3 models led autocoding on accuracy and latency.

- Fund routing results were consistent across models and favored cost and tools.

## Evidence

**T2** — Named Ramp engineers describe first-hand internal benchmarks.

## Source

[Kedar Thakkar, Anton Biryukov, Ashwin Kumar](https://engineering.ramp.com/post/financial-benchmarks) · engineering.ramp.com · 2026-03-09
