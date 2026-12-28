---
id: "dist-exa_podcasts_6213004081d3"
title: "Talking to Your Data: What MCP Doesn't Solve"
author: "Herman Poppleberry"
organization: "exa.ai"
date: "2026-10-08"
url: "https://exa.ai/library/podcast/2fcpbmjslqh/episode/tzqq85my709"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["semantic-business-logic", "evaluation-measurement", "hallucination-reliability", "data-quality-silos"]
software_types: ["text-to-sql-analytics", "llm-evaluation-harness"]
platforms_used: ["mcp", "dbt", "google-gemini", "openai", "openai-gpt-4", "anthropic-claude", "bigquery"]
engagement_phases: ["discovery-scoping", "data-integration", "evaluation-hardening"]
summary: "The episode states MCP standardizes tool access but does not define data semantics. It breaks text-to-SQL into schema ingestion, semantic grounding, query generation, execution with error feedback, and interpretation. It reports that a semantic layer produced higher accuracy than raw text-to-SQL for the same model."
key_takeaways: ["MCP standardizes access. It does not define what data means.", "Semantic grounding is the stage where most failures occur.", "A semantic layer changes failure from a plausible wrong answer to an error message.", "Production schemas differ from benchmarks in size and documentation."]
evidence_tier: "T5"
evidence_note: "AI-generated podcast episode citing third-party benchmarks and papers."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected MCP and general models to make talking to data work. The episode reports the main gap is semantic grounding: models infer meaning from table and column names without a guardrail between question and SQL."
---

## Context

The episode states MCP standardizes tool access but does not define data semantics. It breaks text-to-SQL into schema ingestion, semantic grounding, query generation, execution with error feedback, and interpretation. It reports that a semantic layer produced higher accuracy than raw text-to-SQL for the same model.

## What went wrong

- **Models infer table and column meaning from structural clues only.** — *Root cause:* No curated semantic definition of business terms before query generation.
- **Raw text-to-SQL can return plausible but incorrect answers.** — *Root cause:* No guardrail between the question and generated SQL.
- **Benchmark results may overstate production accuracy.** — *Root cause:* Benchmark schemas are built to be understood and documented, unlike production schemas.

## How to respond

- **Use a semantic layer so the agent reasons over curated definitions and emits a semantic query.** — The episode reports failure becomes an error message instead of a plausible wrong answer. Trade-off: Requires upfront work to define metrics and table meaning.
- **Translate the semantic query to dialect-specific SQL with a deterministic compiler.** — The episode reports 94.15% execution accuracy on Spider for a system using this pattern. Trade-off: Adds a compilation layer between model output and execution.
- **Use placeholders for identifiers and resolve them with a non-parametric memory module.** — The episode describes near complete suppression of URI hallucinations in a graph query system. Trade-off: Requires a separate resolution component for the real identifier space.

## Measured outcomes and stack

- **Accuracy through dbt semantic layer vs raw text-to-SQL**: 84% → 100% *(vendor-claimed)*
- **Execution accuracy on Spider with semantic layer mediation**: 94.15% *(unverified)*
- **Estimated annotation error rates in NL-to-SQL benchmarks**: 37% on Bird and 27% on Spider *(unverified)*
- **Stack:** models=GPT-5.3, Gemini 3 Pro | orchestration/RAG=MCP, semantic layer mediation, deterministic compiler | enterprise=dbt

## Playbook steps

- Separate schema ingestion, semantic grounding, query generation, execution, and interpretation.
- Define business terms and table meaning in a semantic layer before enabling queries.
- Route model output through a deterministic compiler or identifier resolver.
- Test on production-like schemas with undocumented columns, not only clean benchmarks.
- Treat a wrong number that looks right as a higher risk than an explicit error.
- **Trap / anti-pattern:** Assume MCP connectors solve semantic understanding.
- **Trap / anti-pattern:** Report benchmark accuracy without checking annotation errors.
- **Trap / anti-pattern:** Let the model guess column intent from names alone.
- **Trap / anti-pattern:** Ship raw text-to-SQL output to board decks or KPI dashboards without a guardrail.
- **Ask on scoping call:** Who owns the definitions of metrics and business terms?
- **Ask on scoping call:** How many tables and columns must the model interpret, and how documented are they?
- **Ask on scoping call:** What happens when the model cannot answer: error, escalation, or best guess?
- **Ask on scoping call:** Does the target include document stores or graph stores, not only SQL?

## Key takeaways

- MCP standardizes access. It does not define what data means.

- Semantic grounding is the stage where most failures occur.

- A semantic layer changes failure from a plausible wrong answer to an error message.

- Production schemas differ from benchmarks in size and documentation.

## Evidence

**T5** — AI-generated podcast episode citing third-party benchmarks and papers.

## Source

[Herman Poppleberry](https://exa.ai/library/podcast/2fcpbmjslqh/episode/tzqq85my709) · exa.ai · 2026-10-08
