---
id: "data-contracts-that-enforce-schema-in-ci-slas"
title: "Data Contracts That Enforce: Schema in CI, SLAs in Production"
author: "Ankur Maloo"
organization: "Data Science Tech Brief By HackerNoon"
date: "2026-12-09"
url: "https://exa.ai/library/podcast/whywwwj957g/episode/v9jwlzbt9n1"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["data-quality-silos", "production-monitoring-drift", "evaluation-measurement", "handoff-maintainability"]
software_types: ["erp-data-foundation"]
platforms_used: ["dbt", "confluence", "snowflake", "github", "airflow"]
engagement_phases: ["discovery-scoping", "data-integration", "evaluation-hardening", "production-rollout"]
summary: "The guest states most data contracts are documentation only. He uses two contract types: dbt model contracts for shape in CI and an overall ODCS contract for freshness, volume, quality, and ownership. Three layers enforce the promise: shape in CI, behavior after load, and routing breaches to the producer."
key_takeaways: ["A contract must fail before bad data ships, detect post-ship data problems, and reach the producer.", "dbt contracts catch shape breaks; overall contracts catch lateness, volume collapse, and null rate changes.", "Tag tests to accuracy, completeness, consistency, timeliness, and validity with numeric thresholds.", "First breach should page the producer, not the data quality team."]
evidence_tier: "T3"
evidence_note: "Named podcast guest describes first-hand enforcement approach; no independent verification."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected a contract page or YAML section to prevent breakage. In practice, a producer could rename a column and break dashboards because nothing blocked the change."
---

## Context

The guest states most data contracts are documentation only. He uses two contract types: dbt model contracts for shape in CI and an overall ODCS contract for freshness, volume, quality, and ownership. Three layers enforce the promise: shape in CI, behavior after load, and routing breaches to the producer.



- **Other tools mentioned:** Great Expectations, Monte Carlo, ODCS, Data Contract CLI

## What went wrong

- **Producer renamed a column on Friday and dashboard broke on Monday.** — *Root cause:* Contract page was not updated and nothing stopped the rename from shipping.
- **Schema tests passed while volume, null rates, distributions, and freshness degraded.** — *Root cause:* Column type checks cannot detect behavior changes after load.
- **Early contract adoption on unstable models created workarounds.** — *Root cause:* Governance structure added maintenance and made rollbacks harder before models stabilized.

## How to respond

- **Enable dbt model contracts so build fails in CI on column drops or type changes.** — Producer cannot merge a change that breaks declared shape; fix stays a code review comment. Trade-off: Adds structure that can make rollbacks harder if adopted too early.
- **Run Great Expectations or Monte Carlo checks on every load for volume, null rates, drift, and freshness.** — Checks catch data degradation that schema tests cannot see. Trade-off: Requires separate behavior checks beyond dbt tests.
- **Write one ODCS contract per dataset referencing the dbt model for schema and adding SLA, quality rules, owner, and upstream dependencies.** — Avoids duplicate schema declarations and links SLA misses to upstream failures and owners. Trade-off: Requires consumer sign-off and versioning.
- **Contract stable, high-consumer products first and leave experimental models alone.** — Prevents workarounds that cause contracts to fail. Trade-off: Delays enforcement on unstable models.

## Measured outcomes and stack

- **Daily test pass target**: 99.9% of tests green every day *(unverified)*
- **Stack:** models=n/a | orchestration/RAG=dbt model contracts, Great Expectations checkpoints, Monte Carlo monitors | enterprise=warehouse

## Playbook steps

- Pick 5 most consumed datasets, not 50.
- Write one ODCS contract for each with schema reference, freshness SLA, quality rules with numbers, owner, consumers, and upstream dependencies.
- Turn on dbt model contracts for those 5 models.
- Add one Great Expectations or Monte Carlo check per contract for volume, null rate, or freshness.
- Wire breaches to the producer with agreed consequence written into the contract.
- Generate gap list from dbt YAML for products without contracts.
- **Trap / anti-pattern:** Treating a Confluence page or YAML section as an enforcing contract.
- **Trap / anti-pattern:** Declaring schema twice in dbt YAML and ODCS, creating two sources of truth.
- **Trap / anti-pattern:** Contracting unstable models before they settle.
- **Trap / anti-pattern:** Running behavior checks on a remembered schedule instead of every load.
- **Trap / anti-pattern:** Duplicating dbt shape tests in Great Expectations.
- **Ask on scoping call:** Which 5 datasets have the most consumers?
- **Ask on scoping call:** Which models are stable enough to contract first?
- **Ask on scoping call:** What freshness time and null rate ceiling define good for each dataset?
- **Ask on scoping call:** Which upstream jobs can cause an SLA miss, and who owns the fix?
- **Ask on scoping call:** What consequence was agreed when a breach occurs?

## Key takeaways

- A contract must fail before bad data ships, detect post-ship data problems, and reach the producer.

- dbt contracts catch shape breaks; overall contracts catch lateness, volume collapse, and null rate changes.

- Tag tests to accuracy, completeness, consistency, timeliness, and validity with numeric thresholds.

- First breach should page the producer, not the data quality team.

## Evidence

**T3** — Named podcast guest describes first-hand enforcement approach; no independent verification.

## Source

[Ankur Maloo](https://exa.ai/library/podcast/whywwwj957g/episode/v9jwlzbt9n1) · Data Science Tech Brief By HackerNoon · 2026-12-09
