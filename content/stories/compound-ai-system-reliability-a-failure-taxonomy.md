---
id: "compound-ai-system-reliability-a-failure-taxonomy"
title: "A failure taxonomy for compound AI systems from 150 production incident reports"
author: "Rudrendu Kumar Paul, Sourav Nandy"
organization: "Boston University"
date: "2026-10-01"
url: "https://arxiv.org/html/2610.02503v1"
source_type: "research-paper"
industries: ["horizontal-enterprise"]
problem_types: ["production-monitoring-drift", "workflow-orchestration", "hallucination-reliability", "evaluation-measurement"]
software_types: ["agentic-workflow", "rag-enterprise-search"]
platforms_used: []
engagement_phases: ["production-rollout", "handoff-maintenance", "evaluation-hardening"]
summary: "The authors analyzed 150 incident reports and defined 23 failure modes across five categories in compound AI systems. Resilience patterns were measured through fault injection on a six-component system."
key_takeaways: ["Monitor relationships between components, since per-component health checks can all pass while answers are wrong.", "Put circuit breakers, output quality gates and component isolation at boundaries.", "Treat reported effect sizes as fault-injection results, not production guarantees."]
evidence_tier: "T2"
evidence_note: "An arXiv preprint combining incident analysis with controlled fault injection. The effectiveness figures come from one test system."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

The paper studies compound AI systems that combine retrievers, generators, tools and orchestrators. Its incident set draws on open-source projects and anonymized enterprise deployments. The authors group 23 failure modes into retrieval, generation, tool, orchestration and integration categories.

## What went wrong

Errors cascade across boundaries, quality degrades without standard monitoring noticing, and individually correct parts can produce wrong collective behavior. The paper's opening example is a retrieval pipeline whose answer quality fell from 0.82 to 0.59 F1 over an unnoticed eleven days: an index rebuild changed embedding normalization, so 40% of top results were irrelevant while every health check passed and the generator kept writing fluent answers. Component monitors track latency, error rate and uptime in isolation, so none of them fired.

## Response and open gaps

The authors propose a catalog of resilience patterns and measure them with controlled fault injection. They report that circuit breakers reduce cascade propagation by 89%, output quality gates catch 73% of silent degradation before user impact, and component isolation reduces blast radius by 64%. Systems with three or more patterns cut mean time to recovery by 71% against unstructured monitoring baselines. These results describe experiments on a representative system; the text does not report that the originating deployments adopted the patterns.

## Key takeaways

- Monitor relationships between components, since per-component health checks can all pass while answers are wrong.
- Put circuit breakers, output quality gates and component isolation at boundaries.
- Treat reported effect sizes as fault-injection results, not production guarantees.

## Evidence

**T2** — An arXiv preprint combining incident analysis with controlled fault injection. The effectiveness figures come from one test system.

## Source

[Rudrendu Kumar Paul, Sourav Nandy](https://arxiv.org/html/2610.02503v1) · Boston University · 2026-10-01
