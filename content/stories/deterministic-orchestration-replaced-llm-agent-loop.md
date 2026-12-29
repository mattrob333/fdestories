---
id: "deterministic-orchestration-replaced-llm-agent-loop"
title: "Deterministic Orchestration Replaced LLM Agent Loop for Invoice Extraction"
author: "Tamiz Uddin"
organization: "Independent Engineering"
date: "2026-12-01"
url: "https://tamiz.pro/insights/deterministic-orchestration-pattern-ai-workflow"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["latency-cost", "hallucination-reliability", "evaluation-measurement", "workflow-orchestration", "unstructured-documents"]
software_types: ["document-extraction-idp", "agentic-workflow"]
platforms_used: ["openai", "anthropic-claude", "vllm"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "The team replaced a 12-step LLM-driven agent loop with a fixed pipeline for invoice extraction. The LLM became a single-shot leaf tool inside deterministic stages. Cost fell from $0.42 to $0.0042 per document and latency fell from 8.4s to 6.1s."
key_takeaways: ["A fixed pipeline with one LLM call cut cost 100x in this invoice workflow.", "Deterministic preprocessing reduced input tokens from about 14,000 to 1,200.", "Single-shot extraction improved F1 from 0.91 to 0.951.", "Use a hybrid design when about 5% of cases need adaptive reasoning."]
evidence_tier: "T2"
evidence_note: "Named first-hand author describes a production workflow and measured results."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected LLM-driven planning to handle the workflow. The agent instead used 6.8 calls per document, varied tool sequences, and cost $0.42 per document."
---

## Context

The team replaced a 12-step LLM-driven agent loop with a fixed pipeline for invoice extraction. The LLM became a single-shot leaf tool inside deterministic stages. Cost fell from $0.42 to $0.0042 per document and latency fell from 8.4s to 6.1s.

## What went wrong

- **Every agent iteration required a full LLM call with growing history.** — *Root cause:* LLM chose the next tool at each step and history accumulated.
- **Tool sequences varied between runs.** — *Root cause:* Nondeterministic model decisions made regression testing unreliable.
- **Error recovery required re-prompting the LLM.** — *Root cause:* Tool failures returned to the LLM for a new decision.
- **Latency compounded across sequential LLM calls.** — *Root cause:* Each step added model inference latency.

## How they fixed it

- **Hard-coded the pipeline sequence at compile time.** — Removed model decisions from control flow. Trade-off: Fails for open-ended tasks that need adaptive step discovery.
- **Called the LLM exactly once per document for field extraction.** — Reduced calls from 6.8 to 1.0 and input from about 14,000 to 1,200 tokens. Trade-off: No iterative LLM correction after validation failure.
- **Applied deterministic preprocessing and rule-based repair before escalation.** — Rule stages ran in under 100ms total and avoided re-prompts. Trade-off: Repair rules must cover common validation failures.

## Measured outcomes and stack

- **Avg. cost per document**: $0.42 → $0.0042 *(first-hand)*
- **Avg. end-to-end latency**: 8.4s → 6.1s *(first-hand)*
- **LLM calls per document**: 6.8 → 1.0 *(first-hand)*
- **Extraction accuracy (F1)**: 0.91 → 0.951 *(first-hand)*
- **Reproducibility (identical output on re-run)**: 68% → 99.8% *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=fixed deterministic pipeline, single-shot LLM field extraction, schema validation, rule-based repair | enterprise=n/a

## Playbook steps

- Define the fixed stage sequence and output schema in advance.
- Preprocess documents with deterministic rules to reduce input tokens.
- Call the LLM once with preprocessed text and a strict JSON schema.
- Validate output against the schema.
- Apply rule-based repair and re-validate on failure.
- Escalate to human review only after repair fails.
- **Trap / anti-pattern:** Letting the LLM decide the next tool at every step.
- **Trap / anti-pattern:** Re-prompting the LLM with errors instead of using deterministic repair.
- **Trap / anti-pattern:** Allowing iterative LLM refinement that introduces correction drift.
- **Trap / anti-pattern:** Using the deterministic pattern for open-ended exploration tasks.
- **Ask on scoping call:** Is the output schema known in advance?
- **Ask on scoping call:** Does the workflow have a fixed number of stages?
- **Ask on scoping call:** Does the next step depend on intermediate findings?
- **Ask on scoping call:** Do cost, latency, and reproducibility matter more than flexibility?

## Key takeaways

- A fixed pipeline with one LLM call cut cost 100x in this invoice workflow.

- Deterministic preprocessing reduced input tokens from about 14,000 to 1,200.

- Single-shot extraction improved F1 from 0.91 to 0.951.

- Use a hybrid design when about 5% of cases need adaptive reasoning.

## Evidence

**T2** — Named first-hand author describes a production workflow and measured results.

## Source

[Tamiz Uddin](https://tamiz.pro/insights/deterministic-orchestration-pattern-ai-workflow) · Independent Engineering · 2026-12-01
