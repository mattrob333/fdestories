---
id: "rag-degrades-metallurgical-root-cause-analysis-for-mimo"
title: "RAG degrades metallurgical root cause analysis for MiMo-v2.5"
author: "Ahmad Ridwan Fauzi"
organization: "Results in Engineering"
date: "2026-09-23"
url: "https://doi.org/10.1016/j.rineng.2026.113136"
source_type: "research-paper"
industries: ["manufacturing"]
problem_types: ["evaluation-measurement", "model-capability-gaps", "data-quality-silos"]
software_types: ["rag-enterprise-search", "llm-evaluation-harness"]
platforms_used: ["bm25", "openai-gpt-4", "anthropic-claude", "google-gemini"]
engagement_phases: ["discovery-scoping", "evaluation-hardening"]
summary: "The study tested LLMs on 195 metallurgical failure cases across nine categories. Non-RAG MiMo-v2.5 reached 76.4% CORRECT verdicts. All RAG variants scored lower, with filtered dense RAG at 64.1%."
key_takeaways: ["Non-RAG beat all tested RAG variants for MiMo-v2.5.", "RAG effect was model-dependent and not significant for DeepSeek models.", "Retrieval configuration can outweigh retrieval benefits in domain reasoning."]
evidence_tier: "T1"
evidence_note: "Peer-reviewed journal study with named authors and independent expert evaluation."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected domain retrieval to improve root cause identification. Retrieval instead degraded MiMo-v2.5 significantly and did not help the DeepSeek models."
---

## Context

The study tested LLMs on 195 metallurgical failure cases across nine categories. Non-RAG MiMo-v2.5 reached 76.4% CORRECT verdicts. All RAG variants scored lower, with filtered dense RAG at 64.1%.



- **Other tools mentioned:** Xiaomi MiMo-v2.5, DeepSeek-V4-Pro, DeepSeek-V4-Flash

## What went wrong

- **RAG degraded MiMo-v2.5 accuracy by 12.3 percentage points.** — *Root cause:* Post-hoc candidates included semantic-mechanistic retrieval mismatch and reference-induced reasoning shifts.
- **Default dense retrieval returned duplicate references for 74.4% of queries.** — *Root cause:* Duplicate references in the default setup.
- **BM25 lexical retrieval also failed to outperform non-RAG.** — *Root cause:* Penalty was not confined to dense retrieval.

## How they fixed it

- **Tested a filtered dense RAG pipeline that removed duplicate references.** — It isolated duplicate-reference effects, but did not restore non-RAG performance. Trade-off: Filtered RAG scored 64.1%, lower than default RAG at 69.2%.
- **Validated automated evaluation with three independent expert evaluators.** — It checked evaluator reliability for both output types. Trade-off: Expert agreement was 70.0% for non-RAG and 84.0% for RAG outputs.

## Measured outcomes and stack

- **MiMo-v2.5 CORRECT verdicts, non-RAG vs filtered RAG**: 76.4% → 64.1% *(independent)*
- **MiMo-v2.5 degradation significance**: Δ = 12.3 pp, p = 0.003 *(independent)*
- **Duplicate references in default setup**: 74.4% of queries *(independent)*
- **API inference cost per case**: US$0.0006 *(independent)*
- **Stack:** models=Xiaomi MiMo-v2.5, DeepSeek-V4-Pro, DeepSeek-V4-Flash | orchestration/RAG=Non-RAG baseline, Default dense RAG, Filtered dense RAG, BM25 lexical retriever | enterprise=n/a

## Playbook steps

- Build a ground-truth dataset from expert-extracted failure narratives.
- Test non-RAG against dense, filtered dense, and BM25 RAG on the same cases.
- Use statistical testing to check if RAG differences are significant per model.
- Validate automated evaluation with independent expert evaluators.
- Check retrieval outputs for duplicates and mechanistic mismatch before rollout.
- **Trap / anti-pattern:** Assume RAG improves domain reasoning without a non-RAG baseline.
- **Trap / anti-pattern:** Assume filtering duplicates fixes retrieval degradation.
- **Trap / anti-pattern:** Generalize RAG results across model families.
- **Ask on scoping call:** Does retrieval help this specific model on this failure category?
- **Ask on scoping call:** What share of retrieved references are duplicates or mechanistically mismatched?
- **Ask on scoping call:** How will automated verdicts be validated by independent experts?

## Key takeaways

- Non-RAG beat all tested RAG variants for MiMo-v2.5.

- RAG effect was model-dependent and not significant for DeepSeek models.

- Retrieval configuration can outweigh retrieval benefits in domain reasoning.

## Evidence

**T1** — Peer-reviewed journal study with named authors and independent expert evaluation.

## Source

[Ahmad Ridwan Fauzi](https://doi.org/10.1016/j.rineng.2026.113136) · Results in Engineering · 2026-09-23
