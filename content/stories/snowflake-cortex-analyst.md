---
id: "snowflake-cortex-analyst"
title: "Why Snowflake gives a SQL assistant verified queries"
author: "Nipun Sehrawat"
organization: "Snowflake"
date: "2024-08-14"
url: "https://www.snowflake.com/en/blog/engineering/snowflake-cortex-analyst-behind-the-scenes"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["semantic-business-logic", "data-quality-silos", "hallucination-reliability", "evaluation-measurement", "security-compliance-rbac"]
software_types: ["text-to-sql-analytics", "agentic-workflow"]
platforms_used: ["snowflake", "snowflake-cortex"]
engagement_phases: ["data-integration", "evaluation-hardening", "production-rollout"]
summary: "Snowflake describes the business definitions behind Cortex Analyst. Physical column names leave room for several interpretations of a metric."
key_takeaways: ["Provide synonyms, metric definitions and approved example queries.", "Ask two differently worded questions that should return the same total."]
evidence_tier: "T4"
evidence_note: "Snowflake reports internal accuracy tests. Its examples use a prepared semantic model and verified queries."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Snowflake's engineering blog describes the architecture of Cortex Analyst, an agentic AI system that answers business users' data questions in natural language. The premise: trust and accuracy have to be at the core, because incorrect data insights can lead to severe business ramifications. The system uses a collection of state-of-the-art LLMs (including Meta's Llama and Mistral models) with guardrails at every step.

## What went wrong

- **Raw schemas lack semantic context.** An LLM alone is "a super-smart analyst who is new to your data organization." Raw schemas are messy, lack the semantic information needed for accurate analysis, and use ETL vocabulary while business users speak in business terms.
- **Ambiguous questions invite hallucination.** "What was the best product last year?" is ambiguous if multiple metrics could compute "best." Responding with a plausible guess is worse than rejecting.
- **Vocabulary gaps for values.** A user asks for profit growth "in USA" while the database stores "United States of America" — incorrect literal generation is a common text-to-SQL failure mode.
- **LLMs struggle with complex schemas and make mistakes.** Generated SQL needs syntactic and semantic correction, including hallucinations inventing nonexistent entities or functions.
- **Duplicate definitions.** Data teams are comprehensive: a raw table may include multiple versions of "sales," while end users want one version.

## How they fixed it

- **Semantic model as the missing context.** Data teams capture descriptive names, synonyms, freeform descriptions, and instructions on best use; expose only relevant columns; define common metrics and filtering conditions. The semantic model is what moves accuracy above 90%+ while letting enterprises customize the experience.
- **Classification agent first.** Incoming questions are categorized (ambiguous, non-data, non-SQL data, etc.). Only unambiguous, SQL-answerable questions proceed; others are rejected and the user is shown similar answerable questions — preventing users getting stuck on misleading answers.
- **Feature extraction + context enrichment.** Feature extraction identifies question types (time-series, period-over-period, rank) to tailor downstream prompts. Context enrichment retrieves relevant verified queries (human-analyst-verified examples from the semantic model) and relevant literals via semantic search.
- **SQL generation over a logical schema, then post-process.** Generation agents use different LLMs for different strengths, first construct a simpler logical schema over the physical schema, generate SQL against it, then post-process the SQL to be executable on the physical schema.
- **Error-correction agent.** Checks generated SQL for syntactic and semantic errors using Snowflake services such as the SQL compiler, runs an error-correction loop with the LLM, and catches invented entities/functions.
- **Synthesizer agent.** Receives multiple candidate SQLs plus literals and verified queries and generates the final query.
- **Benchmarking from day one.** A comprehensive internal benchmark suite representative of real-world BI-style questions; Cortex Analyst was close to 2x as accurate as single-shot SQL generation with GPT-4o and roughly 14% more accurate than another text-to-SQL solution in the market.

## Playbook steps

1. Invest in a semantic model (metrics, synonyms, verified queries, literal mappings) before tuning prompts — the model without semantic context is a new analyst.
2. Reject ambiguous questions upfront and offer answerable alternatives; a trustworthy "I cannot answer that reliably" beats a confident wrong number.
3. Retrieve human-verified example queries and value literals as context for every generation.
4. Simplify the schema the model sees (logical schema), then map back to the physical schema.
5. Add a dedicated error-correction loop using the database compiler, not just more prompting.
6. Benchmark against real-world business questions from day one; treat accuracy as a product gate.

## Key takeaways

- Working with a semantic model makes the task harder for the model (more information and instructions to follow correctly), so the architecture must be built around that complexity.
- Using multiple LLMs for different question strengths, with a synthesizer, is more robust than betting on one model.
- The accuracy bar for business users is behavioral, not technical: users will not rely on a tool that might provide inaccurate insights, no matter how good the demo.

## Evidence

**T4** — Snowflake reports internal accuracy tests. Its examples use a prepared semantic model and verified queries.

## Source

[Nipun Sehrawat](https://www.snowflake.com/en/blog/engineering/snowflake-cortex-analyst-behind-the-scenes) · Snowflake · 2024-08-14
