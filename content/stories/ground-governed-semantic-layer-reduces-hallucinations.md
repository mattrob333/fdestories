---
id: "ground-governed-semantic-layer-reduces-hallucinations"
title: "GROUND: Governed Semantic Layer Reduces Hallucinations in Enterprise Text-to-SQL"
author: "Aravind Sasidharan Pillai"
organization: "Cox Automotive Inc"
date: "2026-07-06"
url: "https://arxiv.org/abs/2608.26157"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["hallucination-reliability", "security-compliance-rbac", "evaluation-measurement", "latency-cost", "semantic-business-logic"]
software_types: ["text-to-sql-analytics", "llm-evaluation-harness"]
platforms_used: ["anthropic-claude", "snowflake", "github", "bigquery", "oracle"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "security-governance"]
summary: "GROUND constrains LLM-generated SQL to a governed semantic layer. It supplies approved metrics and dimensions. It validates schema, metric, join, grain, filter, security, and cost rules before execution. It retries on violations and abstains when a request is unanswerable."
key_takeaways: ["Enforced validation prevents safety-critical filter and row-level security violations.", "Semantic definitions alone do not enforce access policy.", "Result accuracy still tracks raw model capability."]
evidence_tier: "T2"
evidence_note: "Named first-hand author and principal architect at Cox Automotive presenting a preprint evaluation."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected semantic definitions alone to ground analytics safely. Exact metric definitions without access policy still leaked data across tenant boundaries."
---

## Context

GROUND constrains LLM-generated SQL to a governed semantic layer. It supplies approved metrics and dimensions. It validates schema, metric, join, grain, filter, security, and cost rules before execution. It retries on violations and abstains when a request is unanswerable.



- **Other tools mentioned:** GROUND

## What went wrong

- **Ungoverned systems violated row-level security on many questions.** — *Root cause:* Schema or retrieved documentation did not enforce approved metrics, filters, or access policy.
- **Semantic-only grounding leaked data despite exact metric definitions.** — *Root cause:* No access policy was enforced.
- **Judgment-dependent behaviors remained fallible.** — *Root cause:* Refusing undefined metrics and choosing to clarify depend on model judgment, not enforcement.

## How to respond

- **Bind user intent to governed metrics and dimensions under grain and join constraints.** — GROUND was the only system free of measured hallucinations across all six evaluated categories. Trade-off: Adds validation and retry overhead.
- **Validate generated SQL against schema, metric, join, grain, filter, security, and cost rules before execution.** — Enforced filters and row-level security held with zero violations on every model tested. Trade-off: Costs roughly 5x tokens and 1.3x latency of the direct baseline.
- **Retry on violations and abstain when a request is unanswerable.** — Prevents execution of invalid or unauthorized queries.

## Measured outcomes and stack

- **Hallucinations across six evaluated categories**: zero measured hallucinations *(first-hand)*
- **Token cost vs direct baseline**: direct baseline → roughly 5x *(first-hand)*
- **Latency vs direct baseline**: direct baseline → 1.3x *(first-hand)*
- **Enforced filter and row-level security violations**: zero violations on every model *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=governed semantic retrieval, pre-execution SQL validation | enterprise=enterprise data warehouses

## Playbook steps

- Define approved metrics, dimensions, join paths, filters, and row-level security in a semantic layer.
- Retrieve governed definitions and bind user intent to approved metrics and dimensions.
- Validate generated SQL against schema, metric, join, grain, filter, security, and cost rules before execution.
- Retry on violations and abstain when a request is unanswerable.
- Evaluate hallucination types and governance compliance, not execution accuracy alone.
- **Trap / anti-pattern:** Treat retrieval as sufficient without validation and policy enforcement.
- **Trap / anti-pattern:** Assume metric fidelity replaces access policy.
- **Trap / anti-pattern:** Rely on model judgment for safety-critical filters and row-level security.
- **Ask on scoping call:** Which metrics, dimensions, join paths, grains, and filters are approved?
- **Ask on scoping call:** What row-level security rules apply per user or tenant?
- **Ask on scoping call:** What cost and latency budget allows validation and retry?

## Key takeaways

- Enforced validation prevents safety-critical filter and row-level security violations.

- Semantic definitions alone do not enforce access policy.

- Result accuracy still tracks raw model capability.

## Evidence

**T2** — Named first-hand author and principal architect at Cox Automotive presenting a preprint evaluation.

## Source

[Aravind Sasidharan Pillai](https://arxiv.org/abs/2608.26157) · Cox Automotive Inc · 2026-07-06
