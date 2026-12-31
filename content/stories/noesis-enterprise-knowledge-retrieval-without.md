---
id: "noesis-enterprise-knowledge-retrieval-without"
title: "Noesis measures grounding across enterprise retrieval tasks"
author: "Nicola Cogotti"
organization: "Noesis"
date: "2026-12-08"
url: "https://arxiv.org/abs/2612.13449v1"
source_type: "research-paper"
industries: ["financial-services"]
problem_types: ["hallucination-reliability", "evaluation-measurement"]
software_types: ["rag-enterprise-search"]
platforms_used: []
engagement_phases: ["evaluation-hardening"]
summary: "Nicola Cogotti evaluated Noesis, a deterministic-first retrieval system, on conversations, cross-domain synthesis, numerical reasoning over financial documents and single-question enterprise tasks."
key_takeaways: ["Count confabulated values separately from overall correctness.", "Measure traceability on held-out financial documents."]
evidence_tier: "T2"
evidence_note: "The supplied arXiv abstract reports observations from one deployment. It gives results across multiple evaluations with different metrics and does not include implementation details for individual checks."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Nicola Cogotti evaluated Noesis, a deterministic-first retrieval system, on conversations, cross-domain synthesis, numerical reasoning over financial documents and single-question enterprise tasks. All measurements came from the same deployment across seven domains, without separate tuning for each domain.

## What went wrong

The preprint describes confabulated values as a problem with enterprise retrieval workloads even when models receive retrieved material. Cross-domain questions also require linking information across separately maintained repositories. In financial reasoning, the evaluation distinguishes answers that look correct from answers whose values can be traced back to a source.

## How they fixed it

The reported configuration combined deterministic-first retrieval with local models. A local 4B configuration passed 125 of 125 cases on a certification battery spanning three production corpora. On held-out SEC filings and research papers the same model and system reached 83.3% correct or partial, with no confabulated values reported in that test. On an adversarial TAT-QA sample, 89% of correct answers were traceable to source, compared with 56% for conventional retrieval.

## Key takeaways

- Count confabulated values separately from overall correctness.
- Measure traceability on held-out financial documents.

## Evidence

**T2**. The supplied arXiv abstract reports observations from one deployment. It gives results across multiple evaluations with different metrics and does not include implementation details for individual checks.

## Source

[Nicola Cogotti](https://arxiv.org/abs/2612.13449v1) · Noesis · 2026-12-08
