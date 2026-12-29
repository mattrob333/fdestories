---
id: "doordash-company-wide-genai-platform-with-gateways-and"
title: "DoorDash Company-Wide GenAI Platform with Gateways and Open Models"
author: "ZenML Editorial"
organization: "ZenML"
date: "unknown"
url: "https://www.zenml.io/llmops-database/scaling-a-company-wide-genai-platform-with-gateways-open-models-and-agent-infrastructure"
source_type: "case-study"
industries: ["retail-ecommerce"]
problem_types: ["latency-cost", "stakeholder-alignment", "evaluation-measurement", "security-compliance-rbac", "production-monitoring-drift"]
software_types: ["agentic-workflow", "llm-evaluation-harness", "model-routing"]
platforms_used: ["mcp", "openai", "anthropic-claude", "slack", "jira", "github", "google-gemini", "azure", "aws-bedrock", "vllm"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "DoorDash built an internal GenAI platform for thousands of employees. The platform started as an API-first LLM Gateway. It later added open-model serving and an Agent Gateway with MCP support. The gateway centralizes identity, cost, logging, routing, and access policy while teams choose models and tools."
key_takeaways: ["Centralize identity, cost, logging, and routing without removing model choice.", "Start vendor-first, then build in-house where workflows or economics justify it.", "Open-model savings depend on selective migration after product fit."]
evidence_tier: "T3"
evidence_note: "ZenML summary of a named company presentation; figures are company-reported."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected ML platform workflows such as notebooks and GPU access to fit users. Actual users were software engineers and non-engineers who needed APIs, SDKs, and self-service onboarding."
---

## Context

DoorDash built an internal GenAI platform for thousands of employees. The platform started as an API-first LLM Gateway. It later added open-model serving and an Agent Gateway with MCP support. The gateway centralizes identity, cost, logging, routing, and access policy while teams choose models and tools.

- **Other tools mentioned:** Qwen3, Qwen3 Embeddings, Wolt, Deliveroo, SevenRooms

## What went wrong

- **Provider quota shortages could take down production services.** — *Root cause:* Direct dependence on single provider integrations.
- **Shared API key prevented governance and cost accountability.** — *Root cause:* No team or department attribution for usage.
- **Vendor evaluation tools did not fit custom tracing and image annotation workflows.** — *Root cause:* Vendor assumptions differed from DoorDash workflows.
- **Agent Gateway is stateless and long-running agent recovery is unresolved.** — *Root cause:* Session, history, and runtime management left to user teams.

## How they fixed it

- **Built an API-first LLM Gateway with provider abstraction and fallbacks.** — Teams could switch providers and compare latency and cost. Trade-off: Routing algorithm and latency targets were not specified.
- **Added workspaces to associate usage with teams and departments.** — Usage, model selection, consumption, and budgets became visible. Trade-off: Log retention, redaction, and access controls were not described.
- **Added self-hosted open-weight model serving for selected workloads.** — Some teams reported higher accuracy and lower cost. Trade-off: Open models fit best after market fit and stable requirements.
- **Built an Agent Gateway supporting MCP, identity, authorization, rate limits, tool discovery, and streaming.** — Tool access became centralized and secure. Trade-off: Guardrails remain opt-in and agent state remains decentralized.

## Measured outcomes and stack

- **Internal users onboarded**: more than 5,000 *(vendor-claimed)*
- **New users onboarding daily**: approximately 45 *(vendor-claimed)*
- **Non-engineering share of users**: about 40% *(vendor-claimed)*
- **MCP servers**: more than 50 *(vendor-claimed)*
- **Daily tool calls**: approximately 300,000 *(vendor-claimed)*
- **Cost reduction in some open-model migrations**: approximately 20-times lower cost *(vendor-claimed)*
- **Stack:** models=commercial frontier models, Qwen3, Qwen3 Embeddings | orchestration/RAG=LLM Gateway, Agent Gateway, MCP | enterprise=n/a

## Playbook steps

- Start with vendor APIs to learn user needs quickly.
- Place provider access behind a portable gateway.
- Add workspaces for cost and usage attribution as adoption grows.
- Centralize logging and observability in the gateway.
- Add open-model serving only for stable workloads where cost or latency limits value.
- Extend gateway principles to agents with MCP, identity, and rate limits.
- **Trap / anti-pattern:** Do not assume notebooks and GPU access fit all users.
- **Trap / anti-pattern:** Do not rely on a shared API key for governance.
- **Trap / anti-pattern:** Do not assume vendor evaluation tools fit custom workflows.
- **Trap / anti-pattern:** Do not treat guardrails as enforced when they are opt-in.
- **Trap / anti-pattern:** Do not assume open models beat frontier models for all workloads.
- **Ask on scoping call:** Which users need APIs versus notebooks?
- **Ask on scoping call:** Which workloads have stable requirements for open models?
- **Ask on scoping call:** Who owns agent session state and recovery?
- **Ask on scoping call:** What log retention and redaction rules apply?
- **Ask on scoping call:** Which guardrails must be enforced versus opt-in?

## Key takeaways

- Centralize identity, cost, logging, and routing without removing model choice.

- Start vendor-first, then build in-house where workflows or economics justify it.

- Open-model savings depend on selective migration after product fit.

## Evidence

**T3** — ZenML summary of a named company presentation; figures are company-reported.

## Source

[ZenML Editorial](https://www.zenml.io/llmops-database/scaling-a-company-wide-genai-platform-with-gateways-open-models-and-agent-infrastructure) · ZenML · unknown
