---
id: "build-enterprise-ai-agents-around-scope-data-access-and"
title: "Build enterprise AI agents around scope, data access, and governed runtime"
author: "@mardehaym"
organization: "X (@mardehaym)"
date: "2026-12-20"
url: "https://x.com/mardehaym/status/2134596422758781378"
source_type: "playbook"
industries: ["horizontal-enterprise", "healthcare"]
problem_types: ["data-quality-silos", "legacy-integration", "hallucination-reliability", "evaluation-measurement", "security-compliance-rbac"]
software_types: ["agentic-workflow", "llm-evaluation-harness", "agent-security-guardrails", "finance-ap-automation"]
platforms_used: ["azure", "postgres", "docker", "git", "aws-bedrock", "confluence", "slack"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "The post states 95% of an enterprise AI agent has nothing to do with AI. It gives an 18-step build order covering scope, data access, build, guardrails, and rollout. The core claim is that a governed runtime matters more than wiring an agent loop."
key_takeaways: ["Scope and ownership come before prompts.", "Deterministic code should handle calculations, routing, permissions, and side effects.", "Evals, gateway, sandbox, and traces form a reusable harness.", "Shadow mode and human-in-the-loop precede autonomy."]
evidence_tier: "T4"
evidence_note: "Unnamed X author presents prescriptive build order without independent verification."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams may assume the model loop is the main work. The post argues scope, access, deterministic code, evals, and controls consume most effort."
---

## Context

The post states 95% of an enterprise AI agent has nothing to do with AI. It gives an 18-step build order covering scope, data access, build, guardrails, and rollout. The core claim is that a governed runtime matters more than wiring an agent loop.

- **Other tools mentioned:** LiteLLM, Langfuse, ClickHouse, gVisor, Fargate, GCP

## What went wrong

- **LLM hallucinates joins when pointed directly at undocumented ERP tables.** — *Root cause:* No certified semantic layer or gold-tier view between agent and systems of record.
- **Agent dies when its builder leaves.** — *Root cause:* No named business owner and no technical owner carrying the pager.
- **Stuck loop can burn spend over a weekend.** — *Root cause:* No circuit breakers, kill switch, retry caps, runtime caps, or dollar caps.
- **Retry or ERP timeout can double-post a transaction.** — *Root cause:* State kept in context window without deterministic idempotency keys.
- **Agent self-reporting checks passed does not verify side effects.** — *Root cause:* Agent owns database writes, API pushes, and PRs.

## How to respond

- **Pick one boring, high-volume loop tied to a CFO-tracked number.**
- **Sit with operators and write a stop list before writing prompts.**
- **Split deterministic code from LLM judgment and unit-test calculations and gates.**
- **Build a golden eval set from 50 to 100 real past cases and block CI changes that fail regression.**
- **Run shadow mode for two to four weeks, then human-in-the-loop before autonomy.**
- **Route all model calls through one gateway with RPM/TPM caps, PII redaction, and spend limits.**

## Measured outcomes and stack

- **Stack:** models=n/a | orchestration/RAG=Certified semantic layer or Knowledge Graph between agent and systems of record, Self-hosted gateway with virtual keys and spend limits, Ephemeral isolated sandbox per job | enterprise=ERP, Postgres for queues, checkpoints, and run history, AWS, Azure, or GCP VPC

## Playbook steps

- Pick one boring, high-volume loop tied to a CFO-tracked number.
- Name one business owner and one technical owner before code.
- Observe operators and write the stop list before prompts.
- Baseline last month volume, cycle time, error rate, and cost per case.
- Host inside your own cloud VPC from day one.
- Put a certified semantic layer or Knowledge Graph between agent and systems of record.
- **Trap / anti-pattern:** Point an LLM straight at 400 undocumented ERP tables.
- **Trap / anti-pattern:** Mount API keys or secrets in the sandbox shell.
- **Trap / anti-pattern:** Let the agent own database writes, API pushes, and PRs.
- **Trap / anti-pattern:** Treat direct model vendor calls as acceptable.
- **Trap / anti-pattern:** Use Confluence SOP instead of observing operators.
- **Ask on scoping call:** Which boring, high-volume loop ties to a number the CFO already tracks?
- **Ask on scoping call:** Who is the business owner and who carries the pager?
- **Ask on scoping call:** What are the stop list items: disputes, legal threats, dollar caps?
- **Ask on scoping call:** What were last month's volume, cycle time, error rate, and cost per case?
- **Ask on scoping call:** Which semantic layer or Knowledge Graph sits between agent and systems of record?

## Key takeaways

- Scope and ownership come before prompts.

- Deterministic code should handle calculations, routing, permissions, and side effects.

- Evals, gateway, sandbox, and traces form a reusable harness.

- Shadow mode and human-in-the-loop precede autonomy.

## Evidence

**T4** — Unnamed X author presents prescriptive build order without independent verification.

## Source

[@mardehaym](https://x.com/mardehaym/status/2134596422758781378) · X (@mardehaym) · 2026-12-20
