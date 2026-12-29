---
id: "postgres-text-search-vector-search-and-query-router"
title: "Postgres Text Search, Vector Search, and Query Router Benchmarks"
author: "Creston Jamison"
organization: "Scaling Postgres"
date: "2026-10-18"
url: "https://exa.ai/library/podcast/99wgzhpp1l3/episode/50h0zpmtm2x"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["latency-cost", "evaluation-measurement"]
software_types: ["rag-enterprise-search"]
platforms_used: ["postgres", "kubernetes", "bm25"]
engagement_phases: ["evaluation-hardening", "production-rollout"]
summary: "The episode compares ParadeDB and PlanetScale 10 for Postgres text search. It reports ParadeDB optimizations for visibility checks, DocID mapping, and common-term bitmaps. It also covers TigerData PRISM vector search and StackRes query routers for Citus."
key_takeaways: ["Visibility checks can dominate Postgres text search cost.", "Segment partitioning by page range reduced reported visibility page accesses sharply.", "Bitmaps helped dense posting lists for common terms.", "Query routers shifted CPU load off the Citus coordinator.", "PRISM reports fast builds and low latency but remains alpha."]
evidence_tier: "T5"
evidence_note: "Host summarizes vendor blog posts and benchmarks without independent testing."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The host expected text search performance to depend mainly on the search index. The reported results showed visibility checks and index design drove much of the difference."
---

## Context

The episode compares ParadeDB and PlanetScale 10 for Postgres text search. It reports ParadeDB optimizations for visibility checks, DocID mapping, and common-term bitmaps. It also covers TigerData PRISM vector search and StackRes query routers for Citus.


- **Other tools mentioned:** ParadeDB, PlanetScale 10, TigerData PG Vector Surge, StackRes, Citus, PRISM

## What went wrong

- **Visibility checking accounted for 80% of page accesses in ParadeDB profiling.** — *Root cause:* Segments contained random data, so visibility checks could not be skipped by page range.
- **Common terms created dense posting lists that slowed intersection and union.** — *Root cause:* BP128 encoding was inefficient for very common terms.
- **A single Citus coordinator saturated at about 400 clients.** — *Root cause:* Coordinator CPU reached 91% at about half a million transactions per second.
- **PRISM is in alpha and heavy churn can cause recall drift.** — *Root cause:* Inserts and updates work, but manual intervention is needed under heavy churn.

## How to respond

- **Partition LSM segments by CTID so each segment covers a Postgres page range.** — The range can be checked against the visibility map up front. Trade-off: Requires a new merging strategy based on the spooky LSM compaction paper.
- **Invert the DocID map into a compressed column mapping page numbers to first DocID.** — Visibility checks needed fewer buffer accesses.
- **Represent common-term posting lists as bitmaps instead of BP128 arrays.** — Bitmap operations reduced overhead for dense lists.
- **Add query router clusters in front of the Citus coordinator.** — Load moved from the coordinator to query routers. Trade-off: Scaling is not linear and client connections become a bottleneck.

## Measured outcomes and stack

- **ParadeDB visibility-related page accesses**: 1,382 → 30 *(vendor-claimed)*
- **ParadeDB buffer accesses after DocID map inversion**: over 7,500 → just under 400 *(vendor-claimed)*
- **ParadeDB filtered count vs 10**: 10 times faster *(vendor-claimed)*
- **ParadeDB top case search ordered by time vs 10**: 21.7 times faster *(vendor-claimed)*
- **PRISM query latency at 100 million vectors**: six millisecond *(vendor-claimed)*
- **PRISM index build speed**: 20 times faster *(vendor-claimed)*
- **Stack:** models=n/a | orchestration/RAG=n/a | enterprise=Postgres, Citus

## Playbook steps

- Profile visibility checks before tuning the text index.
- Partition segments by page range to allow visibility map checks up front.
- Use bitmaps for dense posting lists from common terms.
- Compare filtered count, filtered top-K, and ordered search separately.
- Add query routers before scaling client connections to a Citus coordinator.
- Treat PRISM as alpha and test recall under insert and update churn.
- **Trap / anti-pattern:** Trust benchmark claims without checking query type and version.
- **Trap / anti-pattern:** Assume 10 and ParadeDB optimize the same workload; 10 targets top-K by BM25 and counts.
- **Trap / anti-pattern:** Assume query router scaling is linear.
- **Trap / anti-pattern:** Use PRISM in production without testing recall drift under heavy churn.
- **Ask on scoping call:** Which queries dominate: count, filtered count, top-K by BM25, or ordered search?
- **Ask on scoping call:** What Postgres version and index version will be benchmarked?
- **Ask on scoping call:** How many clients connect to the coordinator?
- **Ask on scoping call:** What recall target applies under insert and update churn?

## Key takeaways

- Visibility checks can dominate Postgres text search cost.

- Segment partitioning by page range reduced reported visibility page accesses sharply.

- Bitmaps helped dense posting lists for common terms.

- Query routers shifted CPU load off the Citus coordinator.

- PRISM reports fast builds and low latency but remains alpha.

## Evidence

**T5** — Host summarizes vendor blog posts and benchmarks without independent testing.

## Source

[Creston Jamison](https://exa.ai/library/podcast/99wgzhpp1l3/episode/50h0zpmtm2x) · Scaling Postgres · 2026-10-18
