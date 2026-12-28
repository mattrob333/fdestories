---
id: "ai-agents-break-in-production-without-a-harness-for-data"
title: "AI Agents Break in Production Without a Harness for Data Work"
author: "Pradnesh Patil"
organization: "Data Science With Sam"
date: "2026-07-15"
url: "https://exa.ai/library/podcast/1qndgvvv3w3/episode/5frk5418ldp"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["hallucination-reliability", "evaluation-measurement", "latency-cost", "security-compliance-rbac", "production-monitoring-drift"]
software_types: ["agentic-workflow", "text-to-sql-analytics", "llm-evaluation-harness"]
platforms_used: ["snowflake", "snowflake-cortex", "cursor", "anthropic-claude", "mcp", "databricks-lakehouse", "slack", "github", "dbt"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "security-governance"]
summary: "The guest argues agents fail in data work because teams lack a harness. The harness routes deterministic checks away from the LLM. It also protects schema context during compaction and enforces cost and permission limits."
key_takeaways: ["Model quality alone does not fix agent failures in data work.", "A harness must route deterministic work away from the LLM.", "Schema context needs special protection during compaction.", "Agents need explicit cost and permission limits."]
evidence_tier: "T3"
evidence_note: "Named podcast guest, co-founder and CEO of Ultimate AI, speaking first-hand about his product."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected better models to fix agent work. In practice, work did not improve because context, routing, and validation were not configured."
---

## Context

The guest argues agents fail in data work because teams lack a harness. The harness routes deterministic checks away from the LLM. It also protects schema context during compaction and enforces cost and permission limits.

- **Other tools mentioned:** Ultimate AI, Ultimate Code, Cloud Code

## What went wrong

- **AI-generated queries compiled and ran but produced wrong results.** — *Root cause:* No deterministic validation of expected data results after LLM-generated code.
- **Context compaction removed schema information needed for later steps.** — *Root cause:* Generic compaction was not aware of data engineering tasks.
- **Agents ran expensive queries without human cost checks.** — *Root cause:* No combined governance layer for cost and permissions across tools.

## How to respond

- **Route validation of data pipeline results to deterministic harness tools instead of the LLM.** — Validation became a deterministic job rather than a model judgment. Trade-off: Requires defining expected results for each task.
- **Preserve schema and lineage information during context compaction for data tasks.** — Follow-on steps retained complete schema information. Trade-off: Context stays larger for longer-running tasks.
- **Add explicit cost and permission guardrails in an extendable open-source harness.** — Agents received limits that humans apply by common sense. Trade-off: Each enterprise must configure its own rules.

## Measured outcomes and stack

- **Share of AI-generated Snowflake Cortex queries that were wrong**: six in 10 *(unverified)*
- **Cost of a single Cortex AI query**: $5,000 *(unverified)*
- **Stack:** models=n/a | orchestration/RAG=Agentic harness with deterministic validation layer | enterprise=Snowflake

## Playbook steps

- Define expected data results before the agent writes pipeline code.
- Route result validation to deterministic tools, not the LLM.
- Mark schema and lineage as protected during context compaction.
- Set explicit query cost and runtime limits for agents.
- Apply one governance layer for permissions across tools.
- **Trap / anti-pattern:** Trusting queries that compile and run without error checks.
- **Trap / anti-pattern:** Letting generic context compaction remove schema information.
- **Trap / anti-pattern:** Relying on human common sense to stop expensive agent queries.
- **Ask on scoping call:** What deterministic checks prove a pipeline produced the expected data?
- **Ask on scoping call:** Which context must never be compacted for this task?
- **Ask on scoping call:** What query cost and runtime limits apply to agents?
- **Ask on scoping call:** Which permissions apply across all connected tools?

## Key takeaways

- Model quality alone does not fix agent failures in data work.

- A harness must route deterministic work away from the LLM.

- Schema context needs special protection during compaction.

- Agents need explicit cost and permission limits.

## Evidence

**T3** — Named podcast guest, co-founder and CEO of Ultimate AI, speaking first-hand about his product.

## Source

[Pradnesh Patil](https://exa.ai/library/podcast/1qndgvvv3w3/episode/5frk5418ldp) · Data Science With Sam · 2026-07-15 · Transcript via Exa Podcast Library
