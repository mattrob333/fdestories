---
id: "agent-control-planes-for-governance-observability"
title: "Agent control planes for governance, observability, and evals"
author: "Timothy Hwang"
organization: "exa.ai"
date: "2026-05-29"
url: "https://exa.ai/library/podcast/7j25nf93g6r/episode/551yw346h9v"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["production-monitoring-drift", "security-compliance-rbac", "evaluation-measurement", "handoff-maintainability"]
software_types: ["agentic-workflow", "llm-evaluation-harness"]
platforms_used: ["kubernetes", "langgraph", "mcp", "openai", "openai-codex", "servicenow", "docker"]
engagement_phases: ["production-rollout", "evaluation-hardening", "security-governance", "handoff-maintenance"]
summary: "IBM guests describe an agentic control plane modeled on Kubernetes. The control plane defines agent identity, policy, lifecycle, and observability. The data plane runs LLM and tool calls. Guests argue probabilistic agents need repeated evaluation, not single-run tests."
key_takeaways: ["Building an agent is easy. Managing it in production is hard.", "A control plane separates agent control from agent execution.", "Probabilistic agents need observability and repeated evaluation."]
evidence_tier: "T3"
evidence_note: "Named IBM guests discuss first-hand Agent Ops work on a podcast."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected agents to manage themselves after a prompt. In practice, agents spread without governance, observability, identity, or cost control."
---

## Context

IBM guests describe an agentic control plane modeled on Kubernetes. The control plane defines agent identity, policy, lifecycle, and observability. The data plane runs LLM and tool calls. Guests argue probabilistic agents need repeated evaluation, not single-run tests.



- **Other tools mentioned:** Watson X Orchestrate, Watson X Agentic Control Plane, A2A, OpenTelemetry

## What went wrong

- **Customers had 60 to 100 ungoverned AI agents across business units.** — *Root cause:* Agents moved from POC to production without central identity, policy, or observability.
- **Single-run testing did not predict agent behavior.** — *Root cause:* Agent components are probabilistic and vary between runs.
- **Costs spiraled and regulatory pressure increased.** — *Root cause:* No central control for deployment, security, or monitoring.

## How to respond

- **Borrow the Kubernetes control plane pattern for agents.** — It separates control functions from execution and adds lifecycle management. Trade-off: Requires central platform adoption across business units.
- **Run evaluations many times and measure expected behavior statistically.** — Repeated runs expose variance in probabilistic behavior. Trade-off: Evaluation costs more compute than one test run.
- **Support open standards and bring-your-own evals, metrics, and guardrails.** — Customers can keep existing agents and PII filtering approaches. Trade-off: Platform must integrate external tools instead of enforcing one stack.

## Measured outcomes and stack

- **Stack:** models=n/a | orchestration/RAG=LangGraph, MCP, A2A | enterprise=Watson X Orchestrate

## Playbook steps

- Inventory all agents across business units.
- Define agent identity, policy, and lifecycle in a control plane.
- Add observability for LLM calls, tool calls, and structured outputs.
- Replace single-run tests with repeated statistical evaluations.
- Support MCP, A2A, and OpenAI-compatible endpoints for existing agents.
- Allow custom evals, metrics, and guardrails such as PII filtering.
- **Trap / anti-pattern:** Deploying agents per business unit without governance or observability.
- **Trap / anti-pattern:** Treating nondeterministic agents as untestable.
- **Trap / anti-pattern:** Testing an agent once and assuming stable behavior.
- **Ask on scoping call:** How many agents exist, and who owns each one?
- **Ask on scoping call:** What identity, policy, and audit controls apply?
- **Ask on scoping call:** What evaluation threshold defines acceptable variance?
- **Ask on scoping call:** Which existing agents must connect via MCP or A2A?

## Key takeaways

- Building an agent is easy. Managing it in production is hard.

- A control plane separates agent control from agent execution.

- Probabilistic agents need observability and repeated evaluation.

## Evidence

**T3** — Named IBM guests discuss first-hand Agent Ops work on a podcast.

## Source

[Timothy Hwang](https://exa.ai/library/podcast/7j25nf93g6r/episode/551yw346h9v) · exa.ai · 2026-05-29
