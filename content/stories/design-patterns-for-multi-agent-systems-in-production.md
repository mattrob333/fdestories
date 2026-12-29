---
id: "design-patterns-for-multi-agent-systems-in-production"
title: "Design Patterns for Multi-Agent Systems in Production"
author: "Chen Qi, Xiaoying Qiao"
organization: "doi.org"
date: "2026-05-08"
url: "https://doi.org/10.1109/isac69835.2026.11567506"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["workflow-orchestration", "latency-cost", "evaluation-measurement"]
software_types: ["agentic-workflow"]
platforms_used: ["kafka"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "The paper proposes design patterns for production multi-agent systems. Patterns cover agent roles, message routing, orchestration, state management, and error handling. A case study on an Agent Orchestration Platform tested a three-step task under the same load."
key_takeaways: ["Structural constraints reduce instability from heterogeneous models.", "State separation enables task migration with only a state identifier.", "Combined routing and exception handling reduced retries in the test.", "Reliability controls add long-term operating cost."]
evidence_tier: "T2"
evidence_note: "Named authors describe first-hand design experience and a case study, with no independent verification stated."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected prototypes to scale with added agents and interaction chains. Production instead showed coordination breakdown, congestion, dependency failure, and non-deterministic outputs."
---

## Context

The paper proposes design patterns for production multi-agent systems. Patterns cover agent roles, message routing, orchestration, state management, and error handling. A case study on an Agent Orchestration Platform tested a three-step task under the same load.



- **Other tools mentioned:** Redis

## What went wrong

- **Coordination breakdown from heterogeneous roles and complex interaction chains.** — *Root cause:* Unconstrained cross-role invocation and non-deterministic reasoning.
- **Production congestion, dependency failure, and non-deterministic outputs.** — *Root cause:* Cascading propagation of failures and unstable multi-step reasoning.
- **State conflicts and task migration cost across nodes.** — *Root cause:* Shared execution state without version control or separated scheduling.

## How to respond

- **Map each agent to a separable role with defined input, parameters, and output.** — Limits cross-role invocation paths and isolates accountability. Trade-off: Requires continuous governance of interface schemas and routing rules as roles expand.
- **Use semantic routing to select the target agent by embedding similarity.** — Avoids fixed-path resource waste and enables dynamic dispatch. Trade-off: Adds routing precision measurement and label maintenance.
- **Separate short-term context in Redis from long-term semantic memory in a vector database.** — Controls access latency and separates task context from execution units. Trade-off: Adds replica synchronization and state reloading cost.
- **Add timeouts, heartbeats, circuit breakers, retries, and backup nodes.** — Isolates failed nodes and prevents upstream failure propagation. Trade-off: Increases computing consumption, storage pressure, and middleware maintenance.

## Measured outcomes and stack

- **Average waiting time**: 420 ms → 290 ms *(first-hand)*
- **Task completion rate**: 91.3% → 96.8% *(first-hand)*
- **Retries**: 1.8 → 0.7 *(first-hand)*
- **Routing precision**: 84.6% → 93.5% *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=role modeling, semantic routing, orchestration control, distributed state management, fault-tolerant execution | enterprise=n/a

## Playbook steps

- Define separable agent roles with explicit input and output contracts.
- Route messages by semantic similarity instead of fixed paths.
- Model multi-step execution as state transitions with branching conditions.
- Separate short-term state from long-term semantic memory.
- Add version checks before state writes.
- Add timeouts, heartbeats, circuit breakers, retries, and backup nodes.
- **Trap / anti-pattern:** Allow chaotic cross-role invocation without structural constraints.
- **Trap / anti-pattern:** Store task context inside execution units.
- **Trap / anti-pattern:** Add reliability controls without budgeting compute, storage, and maintenance cost.
- **Trap / anti-pattern:** Replace a model without retesting schemas, routing labels, state loading, and exception handling.
- **Ask on scoping call:** Which agent roles are functionally separable?
- **Ask on scoping call:** What state must persist across nodes and failures?
- **Ask on scoping call:** What latency targets apply to short-term and long-term memory?
- **Ask on scoping call:** What failure rate triggers circuit breaking or node isolation?

## Key takeaways

- Structural constraints reduce instability from heterogeneous models.

- State separation enables task migration with only a state identifier.

- Combined routing and exception handling reduced retries in the test.

- Reliability controls add long-term operating cost.

## Evidence

**T2** — Named authors describe first-hand design experience and a case study, with no independent verification stated.

## Source

[Chen Qi, Xiaoying Qiao](https://doi.org/10.1109/isac69835.2026.11567506) · doi.org · 2026-05-08
