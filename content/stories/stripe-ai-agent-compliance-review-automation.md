---
id: "stripe-ai-agent-compliance-review-automation"
title: "Stripe AI Agent Compliance Review Automation"
author: "Hassan Tariq, Chrissy, Christopher"
organization: "zenml.io"
date: "unknown"
url: "https://www.zenml.io/llmops-database/ai-agent-powered-compliance-review-automation-for-financial-services"
source_type: "case-study"
industries: ["financial-services"]
problem_types: ["audit-evidence-governance", "evaluation-measurement", "data-quality-silos", "security-compliance-rbac"]
software_types: ["agentic-workflow", "kyc-aml-screening"]
platforms_used: ["aws-bedrock", "stripe", "mcp"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "Stripe built ReAct agents on Amazon Bedrock to automate research for Enhanced Due Diligence reviews. The team split reviews into small tasks in a directed acyclic graph. Human analysts kept decision control and received full audit trails."
key_takeaways: ["Bounded research agents can scale reviews without linear headcount growth.", "Small tasks make evaluation and incremental improvement possible.", "Human quality control drives adoption in regulated work."]
evidence_tier: "T3"
evidence_note: "ZenML summary of a named Stripe presentation with first-hand presenters."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected end-to-end automation would not work. They used bounded agents for research only and kept humans in the decision loop."
---

## Context

Stripe built ReAct agents on Amazon Bedrock to automate research for Enhanced Due Diligence reviews. The team split reviews into small tasks in a directed acyclic graph. Human analysts kept decision control and received full audit trails.

## What went wrong

- **Reviewers spent time gathering information instead of deciding.** — *Root cause:* Information was fragmented across systems.
- **Jurisdiction switching increased errors and load.** — *Root cause:* Risk rules and thresholds varied by jurisdiction.
- **Unbounded agents could rabbit-hole on low-priority areas.** — *Root cause:* Agents lacked structure to cover all regulatory requirements.

## How to respond

- **Decomposed reviews into bite-sized DAG tasks with rails.** — Tasks fit agent working memory and enabled human evaluation. Trade-off: Requires task design and orchestration.
- **Used ReAct thought-action-observation loops with tool calling.** — Agents could access many signals across jurisdictions. Trade-off: Needs tool governance and audit logging.
- **Centralized LLM access through a dedicated Agent Service proxy.** — Prevented noisy-neighbor effects and enabled routing and fallbacks. Trade-off: Adds central infrastructure to build and run.
- **Kept human evaluators for final quality decisions.** — Built reviewer trust in a regulated setting. Trade-off: Slower than LLM-as-judge alone.

## Measured outcomes and stack

- **Reviewer helpfulness rating**: 96% *(vendor-claimed)*
- **Average handling time reduction**: 26% reduction *(vendor-claimed)*
- **Stack:** models=Amazon Bedrock models | orchestration/RAG=ReAct agents, directed acyclic graph | enterprise=Stripe compliance systems, multiple data sources

## Playbook steps

- Split the review into small, judgeable tasks.
- Put agents inside a DAG with defined rails.
- Give agents tool access to relevant data sources.
- Log every tool call and result for audit.
- Use human evaluation to set the ship quality bar.
- Centralize model access for routing, caching, and fallbacks.
- **Trap / anti-pattern:** Do not attempt full end-to-end automation first.
- **Trap / anti-pattern:** Do not let agents run without structural rails.
- **Trap / anti-pattern:** Do not ship below a high helpfulness bar or reviewers stop trusting the system.
- **Ask on scoping call:** Which research tasks can agents handle without decision authority?
- **Ask on scoping call:** What audit trail does regulation require for each tool call?
- **Ask on scoping call:** How do rules differ by jurisdiction?
- **Ask on scoping call:** What helpfulness threshold will reviewers accept?

## Key takeaways

- Bounded research agents can scale reviews without linear headcount growth.

- Small tasks make evaluation and incremental improvement possible.

- Human quality control drives adoption in regulated work.

## Evidence

**T3** — ZenML summary of a named Stripe presentation with first-hand presenters.

## Source

[Hassan Tariq, Chrissy, Christopher](https://www.zenml.io/llmops-database/ai-agent-powered-compliance-review-automation-for-financial-services) · zenml.io · unknown
