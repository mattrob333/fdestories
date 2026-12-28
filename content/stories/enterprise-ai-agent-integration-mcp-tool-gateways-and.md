---
id: "enterprise-ai-agent-integration-mcp-tool-gateways-and"
title: "Enterprise AI Agent Integration: MCP Tool Gateways and Prompt Injection Controls"
author: "Romain Sestier"
organization: "StackOne"
date: "2026-10-27"
url: "https://exa.ai/library/podcast/xb1t1gg020r/episode/50vw0l2j1l8"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["prompt-injection-exfiltration", "agent-excessive-agency", "security-compliance-rbac", "legacy-integration", "workflow-orchestration"]
software_types: ["agentic-workflow", "agent-security-guardrails"]
platforms_used: ["mcp", "anthropic-claude", "salesforce", "sap-s4hana", "glean", "google-gemini", "workday", "oracle"]
engagement_phases: ["data-integration", "security-governance", "evaluation-hardening"]
summary: "StackOne builds a tool gateway so agents can connect to business systems through MCP. The gateway enforces deterministic policies on what records and fields an agent can access and whether it can write. Prompt injection is treated as a use-case-specific defense problem, not a generic filter problem."
key_takeaways: ["Agent risk is action risk, not just answer risk.", "A deterministic gateway is the control point for tool access.", "Prompt-injection defense needs use-case-specific data.", "Read-only is a fallback, not a complete security model."]
evidence_tier: "T3"
evidence_note: "Named podcast guest, StackOne co-founder and CEO, speaking first-hand about his company."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected a generic prompt-injection defense to work across cases. In practice, attacks take different shapes by company, industry, and use case, so StackOne trained small models on its own datasets for work-tool attacks."
---

## Context

StackOne builds a tool gateway so agents can connect to business systems through MCP. The gateway enforces deterministic policies on what records and fields an agent can access and whether it can write. Prompt injection is treated as a use-case-specific defense problem, not a generic filter problem.

- **Other tools mentioned:** StackOne

## What went wrong

- **Agents can take bad actions when manipulated, unlike chatbots that only give bad answers.** — *Root cause:* Agents execute tools on behalf of users, creating a larger blast radius.
- **Companies either block AI from tools entirely or allow access with no controls.** — *Root cause:* No middle layer defines which records, fields, and write actions an agent may use.
- **Prompt injection shapes vary by company, industry, and use case.** — *Root cause:* Generic defenses do not match enterprise work-tool attack patterns.
- **Each new system adds a new API, authentication model, and edge cases.** — *Root cause:* Integrations are fragmented and repetitive to build.

## How to respond

- **Place a deterministic tool gateway between agents and business systems.** — The gateway can govern access before tool execution. Trade-off: Policy enforcement must stay deterministic for enterprise adoption, limiting model flexibility.
- **Define exactly what an agent can do, which records and fields it can access, and under what conditions.** — It replaces blanket read-only blocks or uncontrolled access. Trade-off: Requires explicit scoping per use case.
- **Train small defense models on StackOne-created datasets for enterprise work tools.** — Use-case-specific models target the attack types seen in B2B enterprise tools. Trade-off: Datasets must be built for the specific tool types exposed.
- **Use a dedicated agent alignment team to detect when an agent strays from its intended task.** — It checks behavior during execution, not only at prompt time. Trade-off: Adds a separate monitoring function.

## Measured outcomes and stack

- **Series A funding**: $20 million *(vendor-claimed)*
- **Stack:** models=n/a | orchestration/RAG=MCP, Tool gateway | enterprise=n/a

## Playbook steps

- List every tool an agent can call and classify each as read or write.
- Define allowed records, fields, and conditions for each tool.
- Put a deterministic gateway in front of MCP tool calls.
- Build prompt-injection test data for the specific enterprise use case.
- Monitor agent behavior for drift from the intended task.
- **Trap / anti-pattern:** Blocking all tool access or allowing all tool access with no controls.
- **Trap / anti-pattern:** Assuming a generic prompt-injection filter fits every industry and use case.
- **Trap / anti-pattern:** Treating agent security as answer quality only, ignoring tool execution.
- **Trap / anti-pattern:** Adding an integration logo without bidirectional, real-time behavior.
- **Ask on scoping call:** Which records and fields can this agent access?
- **Ask on scoping call:** Can the agent write back, and under what conditions?
- **Ask on scoping call:** What attack examples exist for this specific use case?
- **Ask on scoping call:** Which tools are exposed through MCP?

## Key takeaways

- Agent risk is action risk, not just answer risk.

- A deterministic gateway is the control point for tool access.

- Prompt-injection defense needs use-case-specific data.

- Read-only is a fallback, not a complete security model.

## Evidence

**T3** — Named podcast guest, StackOne co-founder and CEO, speaking first-hand about his company.

## Source

[Romain Sestier](https://exa.ai/library/podcast/xb1t1gg020r/episode/50vw0l2j1l8) · StackOne · 2026-10-27 · Transcript via Exa Podcast Library
