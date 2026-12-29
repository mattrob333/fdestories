---
id: "evaluation-driven-prompt-iteration-generic-prompts-hurt"
title: "Evaluation-Driven Prompt Iteration: Generic Prompts Hurt Extraction and RAG Compliance"
author: "Daniel Commey"
organization: "arxiv.org"
date: "2026-01-29"
url: "https://arxiv.org/html/2601.22025v1"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "production-monitoring-drift", "hallucination-reliability"]
software_types: ["llm-evaluation-harness", "rag-enterprise-search", "prompt-regression-testing"]
platforms_used: ["ollama", "github"]
engagement_phases: ["prototype-poc", "evaluation-hardening"]
summary: "The paper presents a Define, Test, Diagnose, Fix loop for LLM evaluation. It defines a Minimum Viable Evaluation Suite for general, RAG, and agentic applications. Local tests show a generic improved prompt can improve instruction-following while reducing extraction and RAG compliance."
key_takeaways: ["Evaluate prompts with a regression suite, not intuition.", "Task-specific prompts can beat generic templates on structured tasks.", "Separate offline golden-set testing from online production monitoring."]
evidence_tier: "T2"
evidence_note: "Named author reports first-hand local experiments with test suites included."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected a generic improved prompt template to improve behavior broadly. Instead, task-specific prompts outperformed it on structured extraction and RAG compliance for Llama 3."
---

## Context

The paper presents a Define, Test, Diagnose, Fix loop for LLM evaluation. It defines a Minimum Viable Evaluation Suite for general, RAG, and agentic applications. Local tests show a generic improved prompt can improve instruction-following while reducing extraction and RAG compliance.



- **Other tools mentioned:** Llama 3 8B Instruct, Qwen 2.5 7B Instruct

## What went wrong

- **LLM outputs are stochastic and sensitive to prompt and model changes.** — *Root cause:* Non-determinism, high-dimensional output space, and implicit specifications break exact-match testing.
- **Generic prompt improvements caused regressions in extraction and RAG compliance.** — *Root cause:* Prompt changes traded off behaviors across quality dimensions.
- **LLM-as-judge has known failure modes.** — *Root cause:* Position bias, verbosity bias, self-preference, style bias, and instruction leakage.

## How to respond

- **Use a Define, Test, Diagnose, Fix evaluation loop before deployment.** — The loop catches regressions and gives actionable diagnosis instead of intuition-based tuning. Trade-off: Requires building and maintaining golden sets and harnesses.
- **Apply tiered MVES-Core, MVES-RAG, and MVES-Agentic evaluation components.** — Tiers match evaluation needs to general, retrieval, and tool-use workflows. Trade-off: Minimum requirements vary by application type.
- **Maximize automated checks and reserve human review for subjective dimensions.** — Automated checks cover latency, JSON validity, and citation presence reliably. Trade-off: Some dimensions still need human rubrics or LLM-as-judge scoring.

## Measured outcomes and stack

- **Extraction pass rate, Llama 3, generic vs task-specific prompt**: 100% → 90% *(first-hand)*
- **RAG compliance, Llama 3, generic vs task-specific prompt**: 93.3% → 80% *(first-hand)*
- **Stack:** models=Llama 3 8B Instruct, Qwen 2.5 7B Instruct | orchestration/RAG=Ollama local inference, MVES evaluation harness, Golden sets | enterprise=n/a

## Playbook steps

- Define quality dimensions: correctness, helpfulness, harmlessness, groundedness, and format adherence.
- Build a golden set that prioritizes failure-mode coverage over volume.
- Convert properties into automated checks where possible.
- Run the golden set before deployment and diagnose any drop.
- Fix the prompt or system, then re-test for regressions.
- **Trap / anti-pattern:** Assume a generic improved prompt improves all behaviors.
- **Trap / anti-pattern:** Use exact-match testing for stochastic natural-language outputs.
- **Trap / anti-pattern:** Rely on LLM-as-judge without accounting for position, verbosity, self-preference, style, and leakage bias.
- **Trap / anti-pattern:** Skip regression testing after prompt drift.
- **Ask on scoping call:** Which MVES tier applies: Core, RAG, or Agentic?
- **Ask on scoping call:** Which quality dimensions matter most for this use case?
- **Ask on scoping call:** Which checks can be automated versus human-reviewed?
- **Ask on scoping call:** What golden-set failure modes must be covered before release?

## Key takeaways

- Evaluate prompts with a regression suite, not intuition.

- Task-specific prompts can beat generic templates on structured tasks.

- Separate offline golden-set testing from online production monitoring.

## Evidence

**T2** — Named author reports first-hand local experiments with test suites included.

## Source

[Daniel Commey](https://arxiv.org/html/2601.22025v1) · arxiv.org · 2026-01-29
