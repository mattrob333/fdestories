---
id: "proving-a-12-3-million-record-migration-correct"
title: "Proving a 12.3 Million Record Migration Correct"
author: "Advait Trivedi"
organization: "exa.ai"
date: "2026-10-11"
url: "https://exa.ai/library/podcast/p96jq3yb6pz/episode/vzgt34v1vhl"
source_type: "interview-podcast"
industries: ["insurance"]
problem_types: ["data-quality-silos", "legacy-integration", "evaluation-measurement"]
software_types: ["legacy-code-modernization"]
platforms_used: ["oracle", "postgres", "snowflake", "kafka"]
engagement_phases: ["discovery-scoping", "data-integration", "evaluation-hardening", "production-rollout"]
summary: "The team migrated data from a legacy Oracle monolith to microservices backed by PostgreSQL. Initial comparison matched only 86% of records on the critical field. The final run matched 99.994% of 12.3 million records, with every remaining record explained."
key_takeaways: ["Verification work, not data movement, closed the gap from 86% to 99.994%.", "Count first, then sample records from each pile.", "A mismatch count should go to zero or two, explained, not just smaller.", "For customer choice, the most restrictive value wins when order is unclear."]
evidence_tier: "T3"
evidence_note: "Named podcast guest recounting first-hand migration work."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected a green checkmark from comparison reports to prove correctness. The same team wrote the migration and the checks, so shared mistakes produced false agreement."
---

## Context

The team migrated data from a legacy Oracle monolith to microservices backed by PostgreSQL. Initial comparison matched only 86% of records on the critical field. The final run matched 99.994% of 12.3 million records, with every remaining record explained.



- **Other tools mentioned:** Google Cloud data validation tool, data diff, AI coding agent

## What went wrong

- **Comparison reports shared the migration team's assumptions and missed errors.** — *Root cause:* The same team wrote both the migration and the verification logic.
- **Warehouse copies differed from the system of record.** — *Root cause:* Copies could miss messages or use older logic.
- **Identical values had opposite meanings across systems.** — *Root cause:* A Y opt-in field in the old system matched a Y do-not-contact field in the new system.
- **Timestamps used different time zones and duplicate newest timestamps lacked a tiebreaker.** — *Root cause:* The old database stored Pacific time and the new system stored UTC.

## How to respond

- **Loaded source and migrated data into one staging environment and sorted keys into Match, Mismatch, Missing, and Target newer piles.** — Counts showed the shape of the problem before record-level investigation. Trade-off: Requires staging both datasets in one place.
- **Compared against the named system of record, not a warehouse copy.** — It removed copy-related losses from the comparison. Trade-off: Direct access to the source database is required.
- **Explained every mismatch and confirmed value meanings before fixing anything.** — It prevented overwriting correct new values with wrong source values. Trade-off: Slower than running cleanup scripts.
- **Used an AI coding agent to read legacy access code, draft matching queries, and drill from counts to records, with humans keeping plan, rules, and verdict.** — Query cycles took minutes instead of hours. Trade-off: Human review remains required.
- **Applied a business tiebreaker for duplicate newest timestamps, preferring the most restrictive value for safety, compliance, or customer choice.** — It made results repeatable and aligned with customer choice. Trade-off: Requires a business decision for each ambiguous case.

## Measured outcomes and stack

- **Records matched on critical field, initial run**: 86% *(first-hand)*
- **Query cycle time with AI coding agent**: hours per cycle → minutes *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=n/a | enterprise=Oracle monolith, PostgreSQL microservices, Snowflake staging, Kafka event stream

## Playbook steps

- Define correct as complete, faithful, and repeatable before opening tools.
- Start testing early on a small data slice.
- Load both sides into one staging environment and count Match, Mismatch, Missing, and Target newer first.
- Name the true system of record for each dataset and compare against it.
- Explain every mismatch and confirm value meanings before fixing.
- Trace at least one real record end to end.
- **Trap / anti-pattern:** Accepting a green checkmark from the same team that wrote the migration.
- **Trap / anti-pattern:** Comparing against a warehouse copy instead of the system of record.
- **Trap / anti-pattern:** Treating the old system as truth and overwriting the new system.
- **Trap / anti-pattern:** Letting a mismatch count shrink through cleanup scripts without explanation.
- **Trap / anti-pattern:** Using a row ID tiebreaker without a business decision.
- **Ask on scoping call:** Which field decides correctness, such as the latest consent timestamp?
- **Ask on scoping call:** What is the named system of record for each dataset?
- **Ask on scoping call:** What does each value mean on each side, not just what it looks like?
- **Ask on scoping call:** How many keys have more than one record at the newest timestamp?
- **Ask on scoping call:** Which time zone does each system store?

## Key takeaways

- Verification work, not data movement, closed the gap from 86% to 99.994%.

- Count first, then sample records from each pile.

- A mismatch count should go to zero or two, explained, not just smaller.

- For customer choice, the most restrictive value wins when order is unclear.

## Evidence

**T3** — Named podcast guest recounting first-hand migration work.

## Source

[Advait Trivedi](https://exa.ai/library/podcast/p96jq3yb6pz/episode/vzgt34v1vhl) · exa.ai · 2026-10-11
