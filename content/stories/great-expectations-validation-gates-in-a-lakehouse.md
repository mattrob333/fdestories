---
id: "great-expectations-validation-gates-in-a-lakehouse"
title: "Great Expectations validation gates in a lakehouse pipeline"
author: "TwiceData Engineering"
organization: "TwiceData"
date: "2026-05-21"
url: "https://www.twicedata.com/labs/data-validation-with-great-expectations"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["data-quality-silos", "production-monitoring-drift", "evaluation-measurement"]
software_types: ["agentic-workflow"]
platforms_used: ["postgres", "dbt", "airflow", "slack", "github"]
engagement_phases: ["data-integration", "evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "TwiceData places Great Expectations checks before bronze ingestion, after gold models, and on a schedule for drift. dbt tests run after models and catch broken state but do not prevent bad writes. The post pairs Great Expectations Core 1.x with Soda Core and documents Airflow integration patterns."
key_takeaways: ["Place validation at system seams, not only after dbt models.", "Use OSS Great Expectations for heavy validation and Soda Core for SQL-native observability.", "Separate reject, halt, and alert gates by checkpoint."]
evidence_tier: "T4"
evidence_note: "Vendor blog from TwiceData with named tool versions and cited sources, but no independent verification."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected dbt tests to cover data quality. In practice, dbt tests run after materialization and miss source-schema drift and pre-write contract failures."
---

## Context

TwiceData places Great Expectations checks before bronze ingestion, after gold models, and on a schedule for drift. dbt tests run after models and catch broken state but do not prevent bad writes. The post pairs Great Expectations Core 1.x with Soda Core and documents Airflow integration patterns.

- **Other tools mentioned:** Great Expectations, Soda Core, Pandera, Elementary, Apache Iceberg, Looker, CloudWatch, dbt-expectations

## What went wrong

- **Source schema drift was absorbed silently by dbt models.** — *Root cause:* Upstream type changes, such as numeric(18,4) widened to numeric(20,6), were implicitly cast downstream.
- **dbt tests ran only after models materialized.** — *Root cause:* dbt tests are post-build assertions and do not run pre-ingest.
- **GX Cloud sunset and dbt-expectations unmaintained.** — *Root cause:* GX Cloud shutdown announced May 2026; dbt-expectations last release September 2024.

## How to respond

- **Add Checkpoint A ingest gate before bronze to reject bad rows on schema, nullability, and value range.** — Rejects malformed rows at the seam instead of absorbing them. Trade-off: Adds validation latency before ingestion.
- **Add Checkpoint B gold gate to halt partition swap on business-rule failure.** — Prevents broken gold from reaching BI and AI chat consumers. Trade-off: Dashboards keep reading yesterday gold on failure.
- **Add Checkpoint C scheduled drift watch comparing gold distributions to a 30-day baseline.** — Catches slow distribution and freshness shifts between dbt runs. Trade-off: Alerts only; does not halt the pipeline.
- **Use Great Expectations OSS instead of GX Cloud.** — OSS Core 1.x remains Apache-2.0 and actively released. Trade-off: Loses managed cloud features.

## Measured outcomes and stack

- **Fluent API setup boilerplate vs v0 era**: v0 YAML/CLI workflow → about 86% reduction *(vendor-claimed)*
- **GX OSS GitHub stars and weekly PyPI downloads**: ~11,500 stars, ~7M weekly downloads *(unverified)*
- **Stack:** models=n/a | orchestration/RAG=Airflow, Great Expectations Core 1.x Fluent API, dbt | enterprise=Postgres vendor app DB, Looker, AI chat

## Playbook steps

- Define Checkpoint A expectations for schema, nullability, and value ranges at ingest.
- Reject bad rows before bronze writes.
- Define Checkpoint B business-rule expectations for gold tables.
- Halt the Airflow partition swap when Checkpoint B fails.
- Schedule Checkpoint C hourly or daily against a 30-day baseline.
- Emit versioned HTML Data Docs to S3 and link them from Looker.
- **Trap / anti-pattern:** Relying on dbt tests alone for pre-write enforcement.
- **Trap / anti-pattern:** Using dbt-expectations after its late 2024 unmaintained status.
- **Trap / anti-pattern:** Planning new work on GX Cloud after the May 2026 shutdown announcement.
- **Trap / anti-pattern:** Using overlapping S3 prefixes for validations and Data Docs.
- **Ask on scoping call:** Where do source schema changes enter the pipeline?
- **Ask on scoping call:** Which gold tables feed BI or AI chat consumers?
- **Ask on scoping call:** What row-count and distribution baselines define acceptable drift?
- **Ask on scoping call:** Should a failed gate reject rows, halt a partition swap, or only alert?

## Key takeaways

- Place validation at system seams, not only after dbt models.

- Use OSS Great Expectations for heavy validation and Soda Core for SQL-native observability.

- Separate reject, halt, and alert gates by checkpoint.

## Evidence

**T4** — Vendor blog from TwiceData with named tool versions and cited sources, but no independent verification.

## Source

[TwiceData Engineering](https://www.twicedata.com/labs/data-validation-with-great-expectations) · TwiceData · 2026-05-21
