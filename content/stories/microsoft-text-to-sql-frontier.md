---
id: "microsoft-text-to-sql-frontier"
title: "A SQL query can run and still answer the wrong question"
author: "Ashley Costigane"
organization: "Microsoft Frontier Company Engineering"
date: "2026-05-07"
url: "https://devblogs.microsoft.com/microsoft-frontier-company-engineering/llm-sql-query-generation"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["semantic-business-logic", "data-quality-silos", "evaluation-measurement", "legacy-integration"]
software_types: ["text-to-sql-analytics", "agentic-workflow"]
platforms_used: ["databricks", "azure-databricks", "databricks-genie", "microsoft-agent-framework", "github-copilot-cli", "azure"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "Microsoft describes testing natural-language queries against live schemas. The database can validate syntax without checking what the business means by a sale."
key_takeaways: ["Inspect the schema, run a bounded query and compare the result with a known business example.", "Include cancellations and refunds in the test data."]
evidence_tier: "T2"
evidence_note: "Microsoft used LiveSQLBench. The amount of metadata available to the model changed between experiments."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Microsoft Frontier Company Engineering evaluates natural-language-to-SQL agents on poorly documented, messy real-world databases (LiveSQLBench medium-complexity SELECT queries: 2–3 table joins, multiple WHERE conditions, 10+ tables, obscure names, JSON columns, denormalization, missing foreign keys). Three approaches were tested on a common evaluation framework derived from LiveSQLBench: GitHub Copilot CLI, a custom Microsoft Agent Framework implementation, and Azure Databricks AI/BI Genie. Best custom implementations reached approximately 75% accuracy.

## What went wrong

- **Schema knowledge is missing.** LLMs must understand table relationships, disambiguate terminology, apply correct joins, and handle obscure table/column names, unnormalized data, and key data buried in JSON columns.
- **Premature answering and reasoning loops.** Agents answered without sufficiently understanding available data, or got stuck in unproductive reasoning loops — the failure the RAISE paper (Reasoning Agent for Interactive SQL Exploration) guided them to avoid.
- **Business-logic errors dominate the remainder.** Queries executed successfully but returned incorrect results: incomplete cost aggregations (5 of 8 required fields, 46.00% underestimation), recomputing values instead of using pre-calculated columns, ambiguous interpretations (pattern-matching "ultra-low temperature" vs. a specific -70°C value).
- **Evaluation itself is tricky.** Structural differences (column counts, whitespace, semantic aliases) made functionally equivalent results look different; a few predictions outperformed ground truth.

## How they fixed it

- **Interactive data discovery with tools.** Agents had `get_db_schema()`, `get_tb_table_schema(name)`, `get_db_table_list()`, and `query_db(sql)` to explore actual data and validate SQL at runtime before producing the final result.
- **Metadata + domain hints.** Field-level metadata and documentation (what fields mean, how metrics are computed) lifted accuracy across all systems: Genie 9.50% (empty spaces) → 69.23% (column descriptions + domain instructions); Copilot CLI (Claude Sonnet 4.5) 66.70% → 80.77% with domain hints; Agent Framework (GPT-5 Mini) 55.60% → 69.23%.
- **Runtime validation is essential.** Removing the ability to query data collapsed Agent Framework accuracy to 38.46% — metadata alone was not enough; execution feedback mattered.
- **Production feedback loops.** Genie's feedback mechanism — storing SQL patterns and joins from 3 feedback iterations — improved accuracy by 19.27 percentage points (69.23% → 88.50%), though capture and reuse were largely manual.
- **Trial multiple models on the same setup.** Claude Sonnet 4.5 reached 80.77% vs. GPT-5 Mini 69.23% on identical datasets, prompts, and criteria; Gemini 3.0 Pro Preview scored 74.07% with different strengths (whitespace/temporal normalization) and gaps (join-path coverage, JSON field selection).
- **Evaluation designed early.** Flexible matching with floating-point tolerance, case-insensitive strings, and row-level bipartite matching recognized semantically equivalent results; the team tuned evaluation to the domain to avoid marking correct solutions as failures.

## Playbook steps

1. Start with schema documentation and runtime validation — the highest ROI for accuracy.
2. Give the agent tools to inspect schemas and execute trial queries; do not rely on schema-only generation.
3. Encode business formulas and constraints explicitly in prompts/knowledge stores instead of expecting models to infer them.
4. Build a feedback loop that stores corrected SQL patterns and learned joins and reuses them for repeated query types.
5. Design evaluation early (result-set comparison with tolerance, not string matching on column names) and tune it to the domain.
6. Budget for domain-expert review and continuous refinement; expect a remaining error rate (~25%) and decide whether it fits the use case.

## Key takeaways

- NL-to-SQL is now an engineering challenge with known solutions, not a research problem — but the remaining failures are semantic, not syntactic.
- Metadata and prompt optimization did not resolve business-logic errors; those require domain expertise, comprehensive test coverage, and iterative refinement.
- Model choice matters substantially (10–20 percentage points common); evaluate multiple models on your own schema, latency/cost constraints, and error tolerance.

## Evidence

**T2** — Microsoft used LiveSQLBench. The amount of metadata available to the model changed between experiments.

## Source

[Ashley Costigane](https://devblogs.microsoft.com/microsoft-frontier-company-engineering/llm-sql-query-generation) · Microsoft Frontier Company Engineering · 2026-05-07
