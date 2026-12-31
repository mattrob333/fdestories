---
id: "compound-ai-reliability-23-failure-modes-and-resilience"
title: "Compound AI Reliability: 23 Failure Modes and Resilience Patterns from 150 Incidents"
author: "Rudrendu Kumar Paul, Sourav Nandy"
organization: "Boston University"
date: "2026-10-01"
url: "https://arxiv.org/abs/2610.02503"
source_type: "research-paper"
industries: ["horizontal-enterprise"]
problem_types: ["production-monitoring-drift", "hallucination-reliability", "workflow-orchestration", "data-quality-silos", "latency-cost", "evaluation-measurement"]
software_types: ["rag-enterprise-search", "agentic-workflow", "llm-evaluation-harness"]
platforms_used: ["qdrant", "langgraph", "openai", "langchain", "llamaindex", "autogen", "crewai", "dspy", "haystack"]
engagement_phases: ["discovery-scoping", "evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "The paper analyzes 150 production incident reports from compound AI systems, drawing on open-source projects and anonymized enterprise deployments. It defines 23 failure modes in five categories: retrieval, generation, tool, orchestration, and integration. Resilience patterns were measured through controlled fault injection on a representative six-component system, showing that circuit breakers, quality gates, isolation, semantic validators, and typed interfaces reduce cascades and silent degradation."
key_takeaways: ["Most harm comes from boundary failures, not single-model failures.", "Quality gates catch silent degradation that health checks miss.", "Three or more resilience patterns cut MTTR by 71% in the reported tests."]
evidence_tier: "T2"
evidence_note: "arXiv preprint by named authors combining analysis of 150 incident reports with controlled fault injection on one six-component test system. Reported effect sizes are test-system results, not production guarantees."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected per-component health checks to catch failures. In reality, failures at component boundaries passed health checks while answer quality dropped."
---

## Context

The paper analyzes 150 production incident reports from compound AI systems, drawing on open-source projects and anonymized enterprise deployments. It defines 23 failure modes in five categories: retrieval, generation, tool, orchestration, and integration. Resilience patterns were measured through controlled fault injection on a representative six-component system, showing that circuit breakers, quality gates, isolation, semantic validators, and typed interfaces reduce cascades and silent degradation.



- **Other tools mentioned:** Llama-3.1-8B

## What went wrong

- **Silent quality degradation evaded standard monitoring.** — *Root cause:* Health checks measured latency, error rate, and uptime per component, not semantic relationships between components.
- **Cascading errors propagated across component boundaries.** — *Root cause:* A failure in one component amplified through downstream components.
- **Index drift changed embedding normalization and shifted similarity distributions.** — *Root cause:* An index rebuild changed embedding normalization, so top-k results contained 40% irrelevant documents and answer quality fell from 0.82 to 0.59 F1 over an unnoticed 11 days while every health check passed and the generator kept writing fluent answers.

## How to respond

- **Add circuit breakers to stop cascade propagation.** — Fault injection measured an 89% reduction in cascade propagation.
- **Add output quality gates before user impact.** — Fault injection measured 73% of silent degradation caught.
- **Isolate components to limit blast radius.** — Fault injection measured a 64% reduction in blast radius.
- **Use semantic validators and typed interfaces at boundaries.** — Semantic validators caught 81% of semantic errors. Typed interfaces reduced integration failures by 92%.

These effect sizes come from controlled fault-injection experiments on one six-component test system; the paper does not report that the originating deployments adopted the patterns.

## Measured outcomes and stack

- **Cascade propagation with circuit breakers**: -89% *(first-hand)*
- **Silent degradation caught by output quality gates**: 73% *(first-hand)*
- **Blast radius with component isolation**: -64% *(first-hand)*
- **Mean-time-to-recovery with three or more patterns**: unstructured monitoring baselines → -71% *(first-hand)*
- **Answer quality in example RAG pipeline**: 0.82 F1 → 0.59 F1 *(first-hand)*
- **Stack:** models=GPT-4o-mini, Llama-3.1-8B | orchestration/RAG=LangGraph, Qdrant vector retriever, reranker | enterprise=4 API tools

## Playbook steps

- Map failure modes at component boundaries, not only inside models.
- Instrument semantic relationships between retriever, generator, tools, and orchestrator.
- Add circuit breakers to limit cascade depth.
- Add output quality gates to catch silent degradation.
- Isolate components to limit blast radius.
- Use typed interfaces and semantic validators at boundaries.
- **Trap / anti-pattern:** Rely only on per-component latency, error rate, and uptime checks.
- **Trap / anti-pattern:** Assume individually correct components produce correct collective behavior.
- **Trap / anti-pattern:** Assume structurally valid output is semantically correct.
- **Ask on scoping call:** Which component boundaries carry semantic risk?
- **Ask on scoping call:** What quality signal fires when retrieval context degrades?
- **Ask on scoping call:** What stops a single tool timeout from cascading?
- **Ask on scoping call:** How many resilience patterns will the system implement?

## Key takeaways

- Most harm comes from boundary failures, not single-model failures.

- Quality gates catch silent degradation that health checks miss.

- Three or more resilience patterns cut MTTR by 71% in the reported tests.

## Evidence

**T2** — arXiv preprint by named authors combining analysis of 150 incident reports with controlled fault injection on one six-component test system. Reported effect sizes are test-system results, not production guarantees.

## Source

[Rudrendu Kumar Paul, Sourav Nandy](https://arxiv.org/abs/2610.02503) · Boston University · 2026-10-01
