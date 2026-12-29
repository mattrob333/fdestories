---
id: "datafold-diff-tool-for-sql-database-regression-testing"
title: "Datafold: Diff Tool for SQL Database Regression Testing"
author: "Gleb"
organization: "Datafold"
date: "2020-08-06"
url: "https://news.ycombinator.com/item?id=24071955"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "data-quality-silos"]
software_types: ["agentic-workflow"]
platforms_used: ["postgres", "snowflake", "bigquery", "redshift", "airflow", "github", "dbt", "azure", "git"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "Datafold diffs large datasets to support regression testing of SQL ETL changes. The tool compares production and branch outputs with summary statistics and side-by-side value views. It supports PostgreSQL, Snowflake, BigQuery, and Redshift, plus API and GitHub workflow automation."
key_takeaways: ["Dataset diffing catches data divergence that unit tests miss.", "Interactive diff views help engineers understand large SQL changes.", "Automation on pull requests makes regression checks repeatable.", "Sampling trades completeness for speed and lower compute cost on very large datasets."]
evidence_tier: "T2"
evidence_note: "Named founder first-hand account on Hacker News launch post."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected a small filtering change in a hotfix to be safe. The change corrupted data for all downstream pipelines and broke company dashboards."
---

## Context

Datafold diffs large datasets to support regression testing of SQL ETL changes. The tool compares production and branch outputs with summary statistics and side-by-side value views. It supports PostgreSQL, Snowflake, BigQuery, and Redshift, plus API and GitHub workflow automation.



- **Other tools mentioned:** Datafold, BigDiffy, Informatica, Talend

## What went wrong

- **A small SQL filtering change corrupted downstream data and dashboards.** — *Root cause:* No tool existed to quickly compare production code output with hotfix branch output.
- **Manual regression testing required custom SQL comparisons.** — *Root cause:* Custom comparisons could take 100+ lines of SQL and hours of work.
- **Unit tests could not verify all assumptions in large tables.** — *Root cause:* Primary key and interval checks were costly and incomplete for large tables.

## How to respond

- **Built a web interface with diff summary statistics and value-level side-by-side comparison.** — Interactive charts made complex data diffs easier to comprehend than plain-text CLI output.
- **Added an API for Airflow or other orchestrators and a GitHub workflow for pull requests.** — Automation fit existing ETL development workflows.
- **Added optional sampling for billion-row-scale datasets.** — Sampling kept compute costs low and returned results within a few minutes. Trade-off: Sampling may miss rare differences.

## Measured outcomes and stack

- **Diff result time on large datasets**: within a few minutes *(vendor-claimed)*
- **Stack:** models=n/a | orchestration/RAG=Airflow, GitHub workflow | enterprise=PostgreSQL, Snowflake, BigQuery, Redshift

## Playbook steps

- Compare production and branch dataset outputs before merging ETL changes.
- Review diff summary statistics by column before inspecting row-level differences.
- Run diffs on every pull request that changes ETL code.
- Use sampling for billion-row datasets to limit compute cost.
- Compare datasets across databases to validate transfers and CDC events.
- **Trap / anti-pattern:** Shipping SQL changes without comparing produced data.
- **Trap / anti-pattern:** Relying only on primary key uniqueness and interval unit tests for large tables.
- **Trap / anti-pattern:** Writing one-off custom SQL diff queries for each change.
- **Trap / anti-pattern:** Using SELECT * inspection for tables with 1M+ rows and 100+ columns.
- **Ask on scoping call:** Which databases must be compared, including cross-database transfers?
- **Ask on scoping call:** What dataset size and column count must the diff handle?
- **Ask on scoping call:** Should diffs run manually, via Airflow, or on every pull request?
- **Ask on scoping call:** Can sampling be used, or must every row be compared?

## Key takeaways

- Dataset diffing catches data divergence that unit tests miss.

- Interactive diff views help engineers understand large SQL changes.

- Automation on pull requests makes regression checks repeatable.

- Sampling trades completeness for speed and lower compute cost on very large datasets.

## Evidence

**T2** — Named founder first-hand account on Hacker News launch post.

## Source

[Gleb](https://news.ycombinator.com/item?id=24071955) · Datafold · 2020-08-06
