---
id: "doordash-ask-doordash-platform-for-domain-agents"
title: "DoorDash Ask DoorDash Platform for Domain Agents"
author: "Fabio Flores, Lucas Arango"
organization: "DoorDash"
date: "2026-07-24"
url: "https://careersatdoordash.com/blog/building-ask-doordash-part-four-a-platform-for-building_and_evolving_agents/"
source_type: "engineering-blog"
industries: ["logistics-supply-chain"]
problem_types: ["latency-cost", "evaluation-measurement", "workflow-orchestration", "handoff-maintainability"]
software_types: ["agentic-workflow", "llm-evaluation-harness"]
platforms_used: ["mcp"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "DoorDash built a shared platform for domain agents. The Gateway handles authentication and streaming. The Orchestrator routes turns to Restaurant, Grocery, and Reservations agents. Domain teams own instructions, skills, tools, and evaluation criteria."
key_takeaways: ["Shared execution with domain-owned behavior reduced duplication.", "Pinning and dynamic skills bounded routing and context cost.", "Shared evaluation enabled fast model upgrades without quality drops."]
evidence_tier: "T2"
evidence_note: "Named DoorDash engineers describe first-hand platform design and results."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected one general agent or fully independent stacks to work. A single agent became hard to test and forced shared release cycles. Independent stacks duplicated infrastructure and created inconsistent experiences."
---

## Context

DoorDash built a shared platform for domain agents. The Gateway handles authentication and streaming. The Orchestrator routes turns to Restaurant, Grocery, and Reservations agents. Domain teams own instructions, skills, tools, and evaluation criteria.



- **Other tools mentioned:** Google Agent Development Kit (ADK), Agent2Agent (A2A), Vercel AI SDK

## What went wrong

- **Single-agent design grew hard to reason about and test.** — *Root cause:* Restaurant, Grocery, and Reservations use different tools, policies, and evaluation criteria.
- **Orchestrator routing added latency and input tokens on follow-up turns.** — *Root cause:* Each turn required a routing step even within the same domain.
- **New features increased input-token cost and confused agents.** — *Root cause:* Instructions and tools loaded on every turn, even when unused.
- **Client gateways expected complete responses quickly.** — *Root cause:* Agents stream partial text and call tools before the final response.

## How to respond

- **Use specialized domain agents behind one Orchestrator.** — Each domain kept its own tools, policies, and release cycle. Trade-off: Routing adds latency and tokens.
- **Pin follow-up turns to the selected domain agent.** — Follow-up turns avoided another routing step. Trade-off: The agent must detect out-of-scope messages and return control.
- **Load skills dynamically per turn.** — Agents loaded only relevant instructions and tools. Trade-off: Skill selection must avoid loading unrelated context.
- **Centralize Gateway, tracing, evaluation, and rollout controls.** — New agents reused authentication, streaming, and observability. Trade-off: Shared changes require common quality checks.

## Measured outcomes and stack

- **Initial launch time**: roughly two months *(first-hand)*
- **Conversations handled**: more than two million *(first-hand)*
- **Reservations domain build time**: one week *(first-hand)*
- **Domain build speed vs initial agents**: roughly 10x faster *(first-hand)*
- **p50 turn latency after first model upgrade**: 35% lower *(first-hand)*
- **p50 turn latency after subsequent upgrade**: another 40% lower *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=Orchestrator, Gateway, MCP tools, Skills | enterprise=DoorDash services

## Playbook steps

- Centralize only capabilities shared by multiple domains.
- Keep instructions, skills, tools, and evaluation criteria with domain teams.
- Route turns through an Orchestrator to specialized domain agents.
- Pin follow-up turns to the selected agent.
- Load skills dynamically for each turn.
- Require shared evaluation and rollout controls for platform changes.
- **Trap / anti-pattern:** Do not force all domains onto one agent and one release cycle.
- **Trap / anti-pattern:** Do not duplicate infrastructure for each independent agent stack.
- **Trap / anti-pattern:** Do not load all instructions and tools on every turn.
- **Trap / anti-pattern:** Do not let shared code changes ship without common quality checks.
- **Ask on scoping call:** Which capabilities do multiple domains truly share?
- **Ask on scoping call:** Which tools, policies, and evaluation criteria differ by domain?
- **Ask on scoping call:** How will follow-up turns avoid repeated routing cost?
- **Ask on scoping call:** How will skill selection be evaluated?

## Key takeaways

- Shared execution with domain-owned behavior reduced duplication.

- Pinning and dynamic skills bounded routing and context cost.

- Shared evaluation enabled fast model upgrades without quality drops.

## Evidence

**T2** — Named DoorDash engineers describe first-hand platform design and results.

## Source

[Fabio Flores, Lucas Arango](https://careersatdoordash.com/blog/building-ask-doordash-part-four-a-platform-for-building_and_evolving_agents/) · DoorDash · 2026-07-24
