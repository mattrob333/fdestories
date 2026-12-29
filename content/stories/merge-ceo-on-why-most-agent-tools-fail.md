---
id: "merge-ceo-on-why-most-agent-tools-fail"
title: "Merge CEO on why most agent tools fail"
author: "Shensi Ding"
organization: "exa.ai"
date: "2026-10-22"
url: "https://exa.ai/library/podcast/lrn4gjq823w/episode/81bhnbf8djc"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["agent-excessive-agency", "security-compliance-rbac", "model-routing-cost", "evaluation-measurement"]
software_types: ["agentic-workflow", "model-routing", "agent-security-guardrails"]
platforms_used: ["mcp", "openai", "zapier", "openai-codex"]
engagement_phases: ["discovery-scoping", "evaluation-hardening", "security-governance", "production-rollout"]
summary: "Merge provides integrations, agentic tooling, and LLM routing for AI products. The guest argues most agent tools fail when agents receive too many tools and no data-loss-prevention layer. He reports scoped tool access and tool search improve context control and security."
key_takeaways: ["Tool scoping matters more than tool count.", "Tool search reduces context load and improves selection.", "Governance requires auditable integrations first.", "Coding agents drive a heavy share of internal AI spend."]
evidence_tier: "T3"
evidence_note: "Named podcast guest, Merge CEO, speaking first-hand about customer patterns."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The guest expected most AI cost to sit in product COGS. Customer talks showed heavy spend concentrated in coding agents inside companies."
---

## Context

Merge provides integrations, agentic tooling, and LLM routing for AI products. The guest argues most agent tools fail when agents receive too many tools and no data-loss-prevention layer. He reports scoped tool access and tool search improve context control and security.



- **Other tools mentioned:** Merge, MuleSoft, SnapLogic, Workato, Tray, Perplexity

## What went wrong

- **Agents given thousands of tools may call the wrong tool and create security risk.** — *Root cause:* Unscoped tool access increases context load and exposure.
- **Public MCP servers showed lower success rates than Merge tools in benchmarking.**
- **AI use without a DLP layer exposes data risk.** — *Root cause:* Agents connect directly to enterprise systems without governance controls.

## How to respond

- **Scope tools by use case, such as read-only, write-only, or specific workflows.** — Customers scoped access more heavily for most use cases.
- **Use a search tools function that returns ranked best-fit tools for an intent.** — It reduced unnecessary context and helped tool selection.
- **Add Merge for Workforce to control team and user access to connectors, skills, context, and models.** — It centralizes governance across harness and LLM choices.

## Measured outcomes and stack

- **Tool success rate, Merge tools vs public MCP servers**: 60% on average → 99.999% *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=MCP, tool search, LLM routing | enterprise=third-party SaaS systems

## Playbook steps

- Scope agent tools by workflow and read or write access.
- Add a tool search function that ranks tools by intent.
- Place a DLP and governance layer between agents and enterprise systems.
- Control connector, skill, context, and model access per team and user.
- Route models by team need and data restrictions.
- **Trap / anti-pattern:** Giving an agent access to thousands of tools by default.
- **Trap / anti-pattern:** Using AI without a DLP layer.
- **Trap / anti-pattern:** Assuming AI spend is mainly product COGS.
- **Ask on scoping call:** Which workflows need read-only, write-only, or full access?
- **Ask on scoping call:** Which teams need premium models versus open-source models?
- **Ask on scoping call:** Which data destinations must agents never route to?
- **Ask on scoping call:** How will tool success be benchmarked against public MCP servers?

## Key takeaways

- Tool scoping matters more than tool count.

- Tool search reduces context load and improves selection.

- Governance requires auditable integrations first.

- Coding agents drive a heavy share of internal AI spend.

## Evidence

**T3** — Named podcast guest, Merge CEO, speaking first-hand about customer patterns.

## Source

[Shensi Ding](https://exa.ai/library/podcast/lrn4gjq823w/episode/81bhnbf8djc) · exa.ai · 2026-10-22
