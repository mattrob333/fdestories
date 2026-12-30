---
id: "three-stage-training-free-routing-over-1-2k-sub-agents"
title: "Three-Stage Training-Free Routing Over 1.2K+ Sub-Agents at AWS Support"
author: "Yue Zhang, Nhan Nguyen, Radhika Bhargava"
organization: "AWS Support"
date: "2026-12-28"
url: "https://arxiv.org/abs/2612.45484v1"
source_type: "research-paper"
industries: ["horizontal-enterprise"]
problem_types: ["model-routing-cost", "latency-cost", "evaluation-measurement"]
software_types: ["model-routing", "agentic-workflow"]
platforms_used: ["anthropic-claude"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "Listing all sub-agents in prompts or function-calling fails at scale. The paper tests a three-stage, training-free router. Stage one uses semantic search. Stage two uses a cross-encoder reranker. Stage three uses LLM selection with off-the-shelf models."
key_takeaways: ["A training-free three-stage router can balance accuracy, latency, and cost.", "A smaller model can match a larger model when retrieval and reranking narrow the choice.", "Full agent listing does not scale."]
evidence_tier: "T2"
evidence_note: "Named AWS Support authors report first-hand production routing dataset and results; arXiv preprint, not peer-reviewed."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected listing all sub-agents to work as the agent count grew. In practice, context limits, attention degradation, latency, and cost blocked that approach."
---

## Context

Listing all sub-agents in prompts or function-calling fails at scale. The paper tests a three-stage, training-free router. Stage one uses semantic search. Stage two uses a cross-encoder reranker. Stage three uses LLM selection with off-the-shelf models.

## What went wrong

- **Listing all sub-agents in native function-calling or prompts fails at scale.** — *Root cause:* Limited context length, attention degradation, and prohibitive latency and cost.
- **Prior retrieval fine-tuning and trace-enriched embeddings are not deployment friendly.** — *Root cause:* They require curated tool-use datasets or pre-execution traces.

## How they fixed it

- **Use semantic search to shortlist candidate sub-agents.** — Reduces the candidate set before LLM selection.
- **Apply a cross-encoder reranker before LLM selection.** — Improves ranking without training.
- **Use a smaller Haiku 4.5 model for final LLM selection.** — The paper reports Opus 4.8-level routing performance at lower cost. Trade-off: Performance depends on earlier retrieval and reranking stages.

## Measured outcomes and stack

- **Routing cost vs Opus 4.8**: Opus 4.8 cost → 10% of Opus model cost *(first-hand)*
- **Internal dataset size**: 1.2K+ sub-agents *(first-hand)*
- **Public benchmark size**: 9.7K+ sub-agents *(first-hand)*
- **Stack:** models=Haiku 4.5, Opus 4.8 | orchestration/RAG=Semantic search, Cross-encoder reranker, LLM selection | enterprise=AWS Support production traffic

## Playbook steps

- Measure routing accuracy, latency, and cost as sub-agent count grows.
- Replace full agent listing with semantic search shortlisting.
- Add a cross-encoder reranker before LLM selection.
- Test a smaller selection model against a larger baseline.
- Validate on production traffic before rollout.
- **Trap / anti-pattern:** List all sub-agents in the prompt or function-calling interface at scale.
- **Trap / anti-pattern:** Assume fine-tuned retrieval is deployment-ready without checking data and trace requirements.
- **Ask on scoping call:** How many sub-agents must the router handle?
- **Ask on scoping call:** What accuracy, latency, and cost limits apply?
- **Ask on scoping call:** Is production traffic available to build a routing dataset?

## Key takeaways

- A training-free three-stage router can balance accuracy, latency, and cost.

- A smaller model can match a larger model when retrieval and reranking narrow the choice.

- Full agent listing does not scale.

## Evidence

**T2** — Named AWS Support authors report first-hand production routing dataset and results; arXiv preprint, not peer-reviewed.

## Source

[Yue Zhang, Nhan Nguyen, Radhika Bhargava](https://arxiv.org/abs/2612.45484v1) · AWS Support · 2026-12-28
