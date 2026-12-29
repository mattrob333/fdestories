---
id: "llm-features-in-multi-tenant-saas-capacity-schema-drift"
title: "LLM features in multi-tenant SaaS: capacity, schema drift, and caching gaps"
author: "Pedro Trindade"
organization: "ubbin.com"
date: "2026-05-07"
url: "https://ubbin.com/why-your-agent-works-on-tuesday-notes-from-a-small-team-building-llm-features-into-a-multi-tenant-saas/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise", "retail-ecommerce", "financial-services", "life-sciences"]
problem_types: ["latency-cost", "production-monitoring-drift", "evaluation-measurement", "dependency-lock-in", "security-compliance-rbac"]
software_types: ["agentic-workflow", "llm-caching", "llm-evaluation-harness", "prompt-regression-testing"]
platforms_used: ["datadog", "langchain", "n8n", "anthropic-claude", "mcp", "openai", "claude-code", "slack"]
engagement_phases: ["production-rollout", "evaluation-hardening", "security-governance", "data-integration"]
summary: "The team ships LLM features into GFoundry, a multi-tenant B2B SaaS for talent management. They report that provider capacity, tool schema drift, tenant boundaries, and prompt caching cause more production failures than model output quality. They add queueing and budgeting between the application and the model provider."
key_takeaways: ["Capacity errors, not hallucinations, dominate reported LLM production failures.", "Tool schemas act as contracts and need contract tests.", "Prompt caching determines whether long-running agents are economically feasible.", "Tenant isolation must cover prompts, cache, and observability.", "The team has not yet built schema contract tests or end-state evaluation."]
evidence_tier: "T2"
evidence_note: "Named author writes first-hand notes from shipping LLM features into GFoundry."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected the model to be the main failure source. In practice, capacity errors, schema changes, and cache behaviour broke features around the model."
---

## Context

The team ships LLM features into GFoundry, a multi-tenant B2B SaaS for talent management. They report that provider capacity, tool schema drift, tenant boundaries, and prompt caching cause more production failures than model output quality. They add queueing and budgeting between the application and the model provider.



- **Other tools mentioned:** GFoundry

## What went wrong

- **Model provider rate limits affect all tenants through one shared dependency.** — *Root cause:* All tenants pull on the same provider capacity with no tenant-level isolation at the provider.
- **Tool schema drift breaks agents after workflow engine upgrades.** — *Root cause:* Tool schemas changed across n8n versions 2.4.7 through 2.6.3 without contract tests.
- **Prompt cache misses increase cost and drain rate limits faster.** — *Root cause:* Cache behaviour was not understood and not monitored as a first-class signal.
- **Observability is adopted ahead of evaluations.** — *Root cause:* Teams instrument agents before defining assertions for correct behaviour.

## How to respond

- **Put queueing and budgeting between the application and the model provider.** — It isolates tenant load from direct provider calls. Trade-off: Adds backpressure and latency controls inside the system.
- **Hand-author tool schemas until generation is trusted.** — It held up so far and avoids untested generated schemas. Trade-off: Hand-authoring does not scale to a large tool catalogue.
- **Design prompts so the cache survives normal product changes.** — Cache hit rate determines agent economics. Trade-off: Requires prompt design discipline on every change.
- **Treat tenant isolation as a property of prompt, cache, and observability layers, not only the database.** — Prevents cross-tenant leakage outside data storage. Trade-off: Requires isolation checks at more layers.

## Measured outcomes and stack

- **LLM span error rate in Datadog customer base, March 2026**: around 2% *(vendor-claimed)*
- **Share of LLM errors from rate limits**: almost a third *(vendor-claimed)*
- **Rate limit errors in one month**: 8.4 million *(vendor-claimed)*
- **Teams with agents in production, LangChain survey**: 57% *(vendor-claimed)*
- **Observability vs evaluations adoption**: 89% vs 52% *(vendor-claimed)*
- **Stack:** models=Anthropic Claude | orchestration/RAG=n8n workflow engine, MCP | enterprise=GFoundry multi-tenant SaaS

## Playbook steps

- Treat the LLM provider as an unstable, capacity-limited external dependency.
- Add queueing and budgeting between the application and the provider.
- Hand-author tool schemas and require approval for changes.
- Plan a contract test that round-trips schemas through every provider validator in CI.
- Design prompts to preserve prompt cache across normal product changes.
- Monitor cache hit rate and alert on drops.
- **Trap / anti-pattern:** Instrumenting agents before defining what to assert against.
- **Trap / anti-pattern:** Assuming a demo success predicts Tuesday-morning behaviour under load.
- **Trap / anti-pattern:** Relying on hand-authored schemas without a plan for scale.
- **Trap / anti-pattern:** Adding multi-provider failover without handling different tool formats and cache semantics.
- **Trap / anti-pattern:** Treating tenant isolation as a database-only property.
- **Ask on scoping call:** What provider capacity and rate limits apply per tenant?
- **Ask on scoping call:** Which tenants have different data shapes that need separate evaluation?
- **Ask on scoping call:** How many tools need schemas, and who approves schema changes?
- **Ask on scoping call:** What cache hit rate is required for the feature economics to work?
- **Ask on scoping call:** What end-state evaluation will prove the agent works for each tenant type?

## Key takeaways

- Capacity errors, not hallucinations, dominate reported LLM production failures.

- Tool schemas act as contracts and need contract tests.

- Prompt caching determines whether long-running agents are economically feasible.

- Tenant isolation must cover prompts, cache, and observability.

- The team has not yet built schema contract tests or end-state evaluation.

## Evidence

**T2** — Named author writes first-hand notes from shipping LLM features into GFoundry.

## Source

[Pedro Trindade](https://ubbin.com/why-your-agent-works-on-tuesday-notes-from-a-small-team-building-llm-features-into-a-multi-tenant-saas/) · ubbin.com · 2026-05-07
