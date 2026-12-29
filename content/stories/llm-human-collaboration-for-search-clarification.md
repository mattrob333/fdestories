---
id: "llm-human-collaboration-for-search-clarification"
title: "LLM-Human Collaboration for Search Clarification Annotation"
author: "Leila Tavakoli"
organization: "Services Australia / University of Massachusetts Amherst"
date: "unknown"
url: "https://par.nsf.gov/servlets/purl/10679547"
source_type: "research-paper"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "hallucination-reliability", "latency-cost"]
software_types: ["llm-evaluation-harness"]
platforms_used: ["openai-gpt-4", "anthropic-claude", "cohere-command", "github", "cohere-north"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "The study tested four LLMs on five fine-grained search clarification annotation subtasks. State-of-the-art models showed inconsistent, poorly calibrated predictions sensitive to prompt changes. A human-in-the-loop workflow using confidence thresholds and inter-model disagreement improved reliability and reduced human effort."
key_takeaways: ["LLMs struggled on subjective, multi-dimensional search clarification annotation.", "Confidence and disagreement routing improved reliability.", "Selective human review reduced effort by up to 45%."]
evidence_tier: "T1"
evidence_note: "Peer-reviewed ACM ICTIR 2025 paper with named authors and released code and data."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected LLMs might replace human annotators for nuanced annotation. The models instead struggled to match human performance on subjective, fine-grained tasks."
---

## Context

The study tested four LLMs on five fine-grained search clarification annotation subtasks. State-of-the-art models showed inconsistent, poorly calibrated predictions sensitive to prompt changes. A human-in-the-loop workflow using confidence thresholds and inter-model disagreement improved reliability and reduced human effort.

- **Other tools mentioned:** GPT-4o, Claude 3, Cohere Command R, Mistral 7B, MIMICS-Duo

## What went wrong

- **LLMs did not replicate human-level performance on subjective or fine-grained annotation tasks.** — *Root cause:* Tasks required nuanced judgements across multiple dimensions such as coverage, clarity, and user preference.
- **LLM predictions were inconsistent, poorly calibrated, and sensitive to prompt variations.** — *Root cause:* Model behaviour varied with prompt phrasing and settings.
- **Human annotation was costly, slow, and difficult to scale.** — *Root cause:* Evaluation relied on large-scale human crowdworkers.

## How they fixed it

- **Used confidence thresholds and inter-model disagreement to selectively route cases to human review.** — Human review focused only where model confidence or agreement was low. Trade-off: Retained some human effort for uncertain or disputed cases.
- **Evaluated models under zero-shot and few-shot settings using the same detailed guidelines given to human annotators.** — Created a direct comparison against human annotation practice. Trade-off: Required guideline design and evaluation across multiple models.

## Measured outcomes and stack

- **Human effort reduction**: Up to 45% *(first-hand)*
- **Stack:** models=GPT-4o, Claude 3, Cohere Command R, Mistral 7B | orchestration/RAG=Human-in-the-loop workflow with confidence thresholds and inter-model disagreement | enterprise=n/a

## Playbook steps

- Define fine-grained annotation subtasks and detailed human guidelines.
- Test multiple LLMs under zero-shot and few-shot settings.
- Measure consistency, calibration, and prompt sensitivity.
- Route low-confidence or disagreeing model outputs to human review.
- Keep human review selective rather than reviewing all outputs.
- **Trap / anti-pattern:** Do not use LLMs as ground truth generators for subjective tasks.
- **Trap / anti-pattern:** Do not assume strong general annotation performance transfers to fine-grained tasks.
- **Trap / anti-pattern:** Do not ignore prompt sensitivity and poor confidence calibration.
- **Ask on scoping call:** Which annotation dimensions are subjective or fine-grained?
- **Ask on scoping call:** What confidence threshold triggers human review?
- **Ask on scoping call:** When do models disagree enough to require human review?
- **Ask on scoping call:** What human effort reduction is acceptable without quality loss?

## Key takeaways

- LLMs struggled on subjective, multi-dimensional search clarification annotation.

- Confidence and disagreement routing improved reliability.

- Selective human review reduced effort by up to 45%.

## Evidence

**T1** — Peer-reviewed ACM ICTIR 2025 paper with named authors and released code and data.

## Source

[Leila Tavakoli](https://par.nsf.gov/servlets/purl/10679547) · Services Australia / University of Massachusetts Amherst · unknown
