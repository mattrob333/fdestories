---
id: "portable-skill-agentic-rag-for-customer-support"
title: "Portable Skill Agentic RAG for Customer Support Resolution Workflows"
author: "Istok Bako, Bonan Min, Tiffany Shao, Claire Cheng, Yashar Mehdad"
organization: "Airbnb, Inc."
date: "2026-01-01"
url: "https://arxiv.org/abs/2610.14428"
source_type: "case-study"
industries: ["horizontal-enterprise"]
problem_types: ["unstructured-documents", "latency-cost", "handoff-maintainability", "evaluation-measurement"]
software_types: ["rag-enterprise-search", "customer-support-automation", "agentic-workflow"]
platforms_used: ["claude-code", "bm25", "openai-gpt-4", "anthropic-claude"]
engagement_phases: ["prototype-poc", "data-integration", "evaluation-hardening", "production-rollout"]
summary: "Airbnb built a portable skill for customer support guidance. The skill used a natural-language manual, lightweight retrieval tools, and a structured wiki index. It matched human-approved ground truth on most tested cases without a learned re-ranker or fine-tuning."
key_takeaways: ["A portable skill can replace a complex RAG stack for latency-tolerant, human-reviewed workflows.", "Editing text and corpus data replaced retraining models for maintenance.", "Evidence sufficiency lagged procedural equivalence at 83.3% versus 99.2%."]
evidence_tier: "T2"
evidence_note: "Named Airbnb authors report a first-hand deployment case study in EMNLP."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected production quality to require a complex RAG stack with re-rankers and query rewriters. A simple skill matched ground truth on 99.2% of cases, but ran about ten times slower than the production assistant."
---

## Context

Airbnb built a portable skill for customer support guidance. The skill used a natural-language manual, lightweight retrieval tools, and a structured wiki index. It matched human-approved ground truth on most tested cases without a learned re-ranker or fine-tuning.

## What went wrong

- **Complex RAG stacks were expensive to build and maintain as policies and taxonomies drifted.** — *Root cause:* Task changes required changes to model artifacts or pipeline components.
- **Skill latency was much higher than the deployed production assistant.** — *Root cause:* Agent ran multiple retrieval and drafting steps per case.

## How to respond

- **Packaged the task as a portable skill with no model weights.** — Maintenance became editing text and corpus data instead of retraining models. Trade-off: Accepted slower per-case latency for simpler maintenance.
- **Added a structured navigation layer over source documents and deterministic validation scripts.** — The agent could fetch source articles and extract verbatim evidence with validated steps. Trade-off: Required a mature, well-curated corpus.

## Measured outcomes and stack

- **Procedural equivalence to human-approved ground truth**: 99.2% *(first-hand)*
- **Evidence sufficiency**: 83.3% *(first-hand)*
- **Implementation effort**: 1-2 engineer days *(first-hand)*
- **Latency per case**: ~8-9 s production assistant → ~90 s *(first-hand)*
- **Evaluation set size**: 132 real CS cases *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=Portable skill with SKILL.md operating manual, Hybrid BM25 plus dense retrieval, LLM-generated Wikipedia-style navigation layer, Deterministic format-checking scripts | enterprise=Operational knowledge base of about 2,700 Markdown pages

## Playbook steps

- Write a single SKILL.md manual with workflow, constraints, and output contract.
- Build a structured wiki index cross-referenced to source articles by stable identifiers.
- Provide one hybrid BM25 plus dense retrieval tool and deterministic validation scripts.
- Have the agent parse the case, run queries, fetch sources, draft guidance, and extract verbatim evidence.
- Evaluate against human-approved ground truth with human review of every case.
- **Trap / anti-pattern:** Do not claim a latency advantage for this skill pattern.
- **Trap / anti-pattern:** Do not apply the pattern without a mature, well-curated corpus.
- **Trap / anti-pattern:** Do not skip human review of every case in the scoped setting.
- **Ask on scoping call:** Is the corpus mature and well-curated with stable document identifiers?
- **Ask on scoping call:** Can the workflow tolerate about 90 seconds per case?
- **Ask on scoping call:** Will a human review every generated case?
- **Ask on scoping call:** Does the task require verbatim evidence from policy documents?

## Key takeaways

- A portable skill can replace a complex RAG stack for latency-tolerant, human-reviewed workflows.

- Editing text and corpus data replaced retraining models for maintenance.

- Evidence sufficiency lagged procedural equivalence at 83.3% versus 99.2%.

## Evidence

**T2** — Named Airbnb authors report a first-hand deployment case study in EMNLP.

## Source

[Istok Bako, Bonan Min, Tiffany Shao, Claire Cheng, Yashar Mehdad](https://arxiv.org/abs/2610.14428) · Airbnb, Inc. · 2026-01-01
