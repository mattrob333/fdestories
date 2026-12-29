---
id: "oracle-19c-to-sql-server-2022-migration-preprocessing"
title: "Oracle 19c to SQL Server 2022 Migration Preprocessing With Claude Code and No Real Data"
author: "Hideyuki Chinda"
organization: "BESTNET LLC"
date: "unknown"
url: "https://bestnetllc.co.jp/en/docs/oracle19c-sqlserver2022-ai-preprocessing-en/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["legacy-integration", "security-compliance-rbac", "evaluation-measurement", "handoff-maintainability"]
software_types: ["code-engineering-ai", "legacy-code-modernization"]
platforms_used: ["claude-code", "oracle", "anthropic-claude"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "The team used Claude Code to prepare an Oracle 19c to SQL Server 2022 migration without handing over real data. The AI received only DDL, error logs, and execution metadata. The team verified conversions on the target machine with synthetic data and human approval gates."
key_takeaways: ["DDL and synthetic data can support migration preprocessing without real data.", "Explicit type mappings prevent Unicode, time, and precision loss.", "Expected values should be fixed before tool output is reviewed.", "Human approval gates and guardrails remain necessary."]
evidence_tier: "T2"
evidence_note: "Named author reports first-hand field work on a verification environment."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected external AI use to require real production data. Instead, DDL and synthetic data allowed verification. The AI safety guardrail still blocked dangerous operations twice."
---

## Context

The team used Claude Code to prepare an Oracle 19c to SQL Server 2022 migration without handing over real data. The AI received only DDL, error logs, and execution metadata. The team verified conversions on the target machine with synthetic data and human approval gates.



- **Other tools mentioned:** SQL Server 2022, SSMA

## What went wrong

- **Unicode text could garble into question marks or lose Japanese characters.** — *Root cause:* VARCHAR2 to non-Unicode SQL Server types and non-Japanese collation.
- **Oracle DATE mapped to SQL Server DATE would lose time values.** — *Root cause:* Type mapping did not preserve seconds-level time.
- **Precision-less Oracle NUMBER could become a floating-point type.** — *Root cause:* Default conversion risked rounding error in amounts and quantities.
- **Empty string and NULL handling differs between Oracle and SQL Server.** — *Root cause:* Oracle treats empty string as NULL; SQL Server treats it separately.
- **CONNECT BY hierarchical queries and materialized views have no direct equivalent.** — *Root cause:* SQL Server requires recursive CTE rewrites and alternative designs.
- **AI safety guardrail blocked dangerous operations twice.** — *Root cause:* Guardrail controls prevented unsafe actions during operation.

## How to respond

- **Use only DDL, error logs, and execution-result metadata. Use synthetic dummy data for verification.** — The team met control limits while still testing schema conversions. Trade-off: Verification does not prove behavior on real production data.
- **Specify NVARCHAR and NVARCHAR(MAX) explicitly for text.** — Unicode handling was included in verified conversions. Trade-off: Requires explicit type decisions instead of default conversion.
- **Map time-retaining DATE columns to DATETIME2(0) and date-only columns to DATE.** — Preserved order times and audit timestamps. Trade-off: Each column needs a business judgment on time retention.
- **Map integer NUMBER to BIGINT and NUMBER(p,s) to DECIMAL(p,s).** — Avoided FLOAT-ification and rounding error. Trade-off: Requires explicit precision decisions.
- **Rewrite CONNECT BY queries to recursive CTEs.** — Provided an equivalent hierarchical query implementation. Trade-off: Manual rewrite effort remains.
- **Fix expected conversion values in an acceptance criteria document before reviewing tool output.** — Each conversion carried a reason comment for review. Trade-off: Adds upfront design work.

## Measured outcomes and stack

- **Application batches to target machine**: 29 batches with zero errors *(first-hand)*
- **AI safety guardrail blocks**: 2 blocks *(first-hand)*
- **Synthetic verification data scale**: Over one million rows total *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=Claude Code | enterprise=Oracle 19c, SQL Server 2022

## Playbook steps

- Build a verification Oracle schema with known compatibility problems.
- Share only DDL, error logs, and execution metadata with the AI.
- Generate synthetic data with parameterized row counts.
- Write expected conversion values before reviewing migration tool output.
- Apply batches to the actual target machine with human approval gates.
- Rotate temporary remote connection information after work.
- **Trap / anti-pattern:** Do not hand real row data or personal information to an external AI when control rules forbid it.
- **Trap / anti-pattern:** Do not rely on default type mappings for Unicode, DATE, or NUMBER.
- **Trap / anti-pattern:** Do not assume empty string and NULL behave the same in both databases.
- **Trap / anti-pattern:** Do not treat the process as fully automated; keep human approval gates.
- **Ask on scoping call:** Which Oracle features exist in the source schema: SEQUENCE, PL/SQL, CONNECT BY, ROWNUM, materialized views?
- **Ask on scoping call:** Which columns retain time and which are date-only?
- **Ask on scoping call:** What is the normalization policy for empty strings versus NULL?
- **Ask on scoping call:** What synthetic row counts are needed to test performance and logic?
- **Ask on scoping call:** Who approves each batch before it reaches the target machine?

## Key takeaways

- DDL and synthetic data can support migration preprocessing without real data.

- Explicit type mappings prevent Unicode, time, and precision loss.

- Expected values should be fixed before tool output is reviewed.

- Human approval gates and guardrails remain necessary.

## Evidence

**T2** — Named author reports first-hand field work on a verification environment.

## Source

[Hideyuki Chinda](https://bestnetllc.co.jp/en/docs/oracle19c-sqlserver2022-ai-preprocessing-en/) · BESTNET LLC · unknown
