---
id: "bridging-protocol-and-production-design-patterns"
title: "Bridging Protocol and Production: Design Patterns for Deploying AI Agents with Model Context Protocol"
author: "Vasundra Srinivasan"
organization: "arxiv.org"
date: "2026-03-12"
url: "https://arxiv.org/html/2603.13417"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["security-compliance-rbac", "latency-cost", "prompt-injection-exfiltration", "production-monitoring-drift", "workflow-orchestration"]
software_types: ["agentic-workflow", "agent-security-guardrails", "llm-evaluation-harness"]
platforms_used: ["mcp", "anthropic-claude", "cursor", "replit"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "MCP standardizes tool discovery and invocation for AI agents. The paper states MCP does not standardize safe production operation. It proposes CABP for identity propagation, ATBA for timeout budgeting, and SERF for structured error recovery."
key_takeaways: ["MCP solves discovery and invocation, not production safety.", "Identity, timeout budgeting, and error semantics need infrastructure beyond the spec.", "Tool metadata is the effective contract between server and agent planner."]
evidence_tier: "T2"
evidence_note: "Named author reports field lessons from a redacted enterprise deployment."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected MCP standardization to cover production tool operation. In practice, identity propagation, adaptive tool budgeting, and structured error semantics remained missing."
---

## Context

MCP standardizes tool discovery and invocation for AI agents. The paper states MCP does not standardize safe production operation. It proposes CABP for identity propagation, ATBA for timeout budgeting, and SERF for structured error recovery.



- **Other tools mentioned:** ChatGPT, VS Code, JSON-RPC 2.0

## What went wrong

- **MCP lacks identity propagation for safe tool operation at production scale.** — *Root cause:* Protocol does not standardize how user context moves through JSON-RPC tool calls.
- **Sequential tool chains exceed turn timeout budgets.** — *Root cause:* Each agent turn has a timeout window and chain calls consume the budget additively.
- **Agent self-correction is not deterministic after tool failures.** — *Root cause:* MCP lacks structured error semantics and machine-readable failure taxonomies.
- **Broker-layer threats include prompt injection via tool responses and privilege escalation through tool chaining.** — *Root cause:* Tool responses and chained calls require response sanitization and tool-level controls.

## How to respond

- **Propose CABP as a six-stage broker pipeline that extends JSON-RPC with identity-scoped request routing.** — Formalizes the broker/gateway pattern with verifiable security properties. Trade-off: Adds broker infrastructure between agent and MCP servers.
- **Propose ATBA to frame sequential tool invocation as budget allocation over heterogeneous latency distributions.** — Distributes planner timeout budgets across sequential tool chains instead of fixed timeouts. Trade-off: Requires latency data per tool to allocate budgets dynamically.
- **Propose SERF with machine-readable failure semantics to enable deterministic agent self-correction.** — Agents can act on error type instead of parsing unstructured failure text. Trade-off: Requires servers to return structured error taxonomies.

## Measured outcomes and stack

- **Active MCP servers in production**: over 10,000 *(unverified)*
- **Monthly SDK downloads**: 97 million *(unverified)*
- **MCP clients across major platforms**: more than 500 *(unverified)*
- **Stack:** models=n/a | orchestration/RAG=MCP client, Concurrent multi-agent orchestration, Context-Aware Broker Protocol (CABP), Adaptive Timeout Budget Allocation (ATBA), Structured Error Recovery Framework (SERF) | enterprise=Major cloud provider MCP servers

## Playbook steps

- Inventory MCP servers and treat tools/list name and description as the API contract.
- Add a broker layer for identity-scoped routing and response sanitization.
- Allocate timeout budgets dynamically across sequential tool chains.
- Require structured, machine-readable errors for agent self-correction.
- Organize failure review by server contracts, user context, timeouts, errors, and observability.
- Use the production readiness checklist before rollout.
- **Trap / anti-pattern:** Assume MCP standardization covers safe production operation.
- **Trap / anti-pattern:** Use fixed per-tool timeouts for dependent sequential chains.
- **Trap / anti-pattern:** Let agents parse unstructured tool errors for recovery.
- **Trap / anti-pattern:** Trust tool descriptions without integrity checks.
- **Ask on scoping call:** Which MCP servers and tools will the agent invoke in production?
- **Ask on scoping call:** How will user identity propagate through each JSON-RPC call?
- **Ask on scoping call:** What is the turn timeout and expected latency per tool in the chain?
- **Ask on scoping call:** What structured error codes will servers return?
- **Ask on scoping call:** How will tool responses be sanitized before the agent reads them?

## Key takeaways

- MCP solves discovery and invocation, not production safety.

- Identity, timeout budgeting, and error semantics need infrastructure beyond the spec.

- Tool metadata is the effective contract between server and agent planner.

## Evidence

**T2** — Named author reports field lessons from a redacted enterprise deployment.

## Source

[Vasundra Srinivasan](https://arxiv.org/html/2603.13417) · arxiv.org · 2026-03-12
