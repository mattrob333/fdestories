---
id: "rippling-built-multi-agent-ai-across-hr-it-payroll"
title: "Rippling built multi-agent AI across HR, IT, payroll, and finance in 6 months"
author: "Sofia Sulikowski"
organization: "langchain.com"
date: "2026-06-01"
url: "https://www.langchain.com/blog/how-rippling-went-ai-native-across-every-product-in-6-months-with-deep-agents-and-langsmith"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["semantic-business-logic", "hallucination-reliability", "evaluation-measurement", "production-monitoring-drift", "data-quality-silos"]
software_types: ["agentic-workflow", "rag-enterprise-search", "copilot-assistant"]
platforms_used: ["langchain", "langsmith", "salesforce", "github"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "Rippling built Rippling AI as a supervisor agent coordinating 5 to 7 specialized Deep Agents. Read agents query structured data. RAG agents retrieve documents. Action agents execute writes. The team shipped production AI in roughly 6 months. LangSmith provides tracing, layered evals, and a semi-automated self-healing loop."
key_takeaways: ["Domain-scoped skill injection reduced context by 100 to 500x.", "Code execution separated what to do from how to format data.", "Variable pinning reduced ID hallucination across agent steps.", "Layered evals plus a human-reviewed self-healing loop supported production quality."]
evidence_tier: "T3"
evidence_note: "Vendor blog with named Rippling product owner and principal engineer quoted first-hand."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected schema chunks passed to an LLM could handle cross-domain questions. In reality, thousands of tables and overlapping entity names caused context bloat and ambiguity. They needed domain-scoped skill injection and deterministic code execution."
---

## Context

Rippling built Rippling AI as a supervisor agent coordinating 5 to 7 specialized Deep Agents. Read agents query structured data. RAG agents retrieve documents. Action agents execute writes. The team shipped production AI in roughly 6 months. LangSmith provides tracing, layered evals, and a semi-automated self-healing loop.



- **Other tools mentioned:** Deep Agents, Carta

## What went wrong

- **Ambiguous questions across domains with shared names, such as balance for health savings, credit card, contractor payment, or time-off.** — *Root cause:* Thousands of tables and overlapping entity names across HR, IT, payroll, and finance.
- **Context bloat when schema chunks were passed to the LLM.** — *Root cause:* Conflicting entities did not fit the context window in expected response time.
- **LLMs hallucinated when reciting long alphanumeric IDs across tool calls.** — *Root cause:* Raw entity strings passed between agent steps.
- **Production regressions needed detection and repair at scale.** — *Root cause:* Multi-agent system across many domains and products.

## How to respond

- **Used dynamic skill injection. A search step identified the domain first, then injected a domain-scoped skill.** — Reduced context size by 100 to 500x. Trade-off: Requires a semantic layer and re-rankers to prune context.
- **Used sandboxed code execution for write operations to normalize inputs into internal tool formats.** — Kept data normalization reliable and auditable. Trade-off: Separates LLM reasoning from deterministic formatting code.
- **Used variable pinning via a REPL runtime variable store between agent steps.** — Reduced hallucination on long alphanumeric IDs. Trade-off: Agent refers to named variables instead of raw entity strings.
- **Built a semi-automated self-healing loop. Failing traces were pulled, an agent proposed fixes, evals re-ran, and a human reviewed and merged PRs.** — Closed regressions through a repeatable loop on LangSmith APIs. Trade-off: Human review remains required before merge.

## Measured outcomes and stack

- **Time to production**: roughly 6 months *(vendor-claimed)*
- **Context size reduction**: 100 to 500x *(vendor-claimed)*
- **Post-merge integration eval queries**: 300 to 400 queries *(vendor-claimed)*
- **Deploy-blocking eval scenarios**: ~10 critical scenarios *(vendor-claimed)*
- **Global users**: more than one million *(vendor-claimed)*
- **Stack:** models=n/a | orchestration/RAG=Deep Agents supervisor agent, specialized read, RAG, and action subagents, LangSmith tracing and evals | enterprise=Salesforce, Carta, GitHub, Rippling HR, IT, payroll, finance systems

## Playbook steps

- Build a supervisor agent that routes to specialized read, RAG, and action agents.
- Identify the domain first, then inject a domain-scoped skill.
- Prune context aggressively with re-rankers.
- Use sandboxed code execution for write normalization.
- Pin entity IDs in a REPL variable store instead of passing raw strings.
- Run offline, post-merge, deploy-blocking, and continuous evals in LangSmith.
- **Trap / anti-pattern:** Passing whole schema chunks to an LLM across overlapping domains.
- **Trap / anti-pattern:** Asking the LLM to manipulate data directly instead of using deterministic code.
- **Trap / anti-pattern:** Passing raw long alphanumeric IDs across tool calls.
- **Trap / anti-pattern:** Building siloed, vertical-specific models that cannot scale across domains.
- **Ask on scoping call:** Which domains share entity names and need disambiguation?
- **Ask on scoping call:** How many tables and fields must the AI reason across?
- **Ask on scoping call:** Which operations are reads, retrieval, and writes?
- **Ask on scoping call:** What eval set blocks deployment?
- **Ask on scoping call:** How will failing production traces be reviewed before fixes merge?

## Key takeaways

- Domain-scoped skill injection reduced context by 100 to 500x.

- Code execution separated what to do from how to format data.

- Variable pinning reduced ID hallucination across agent steps.

- Layered evals plus a human-reviewed self-healing loop supported production quality.

## Evidence

**T3** — Vendor blog with named Rippling product owner and principal engineer quoted first-hand.

## Source

[Sofia Sulikowski](https://www.langchain.com/blog/how-rippling-went-ai-native-across-every-product-in-6-months-with-deep-agents-and-langsmith) · langchain.com · 2026-06-01
