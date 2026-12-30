---
id: "notion-scaled-vector-search-10x-and-cut-costs-90-over-two"
title: "Notion scaled vector search 10x and cut costs 90% over two years"
author: "The Dev Dispatch"
organization: "Notion"
date: "2026-07-22"
url: "https://php-net.pro/en/news/notion-engineers-detail-two-year-overhaul-of-vector-search-behind-notion-ai-q-a"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["latency-cost", "data-quality-silos", "production-monitoring-drift", "evaluation-measurement"]
software_types: ["rag-enterprise-search"]
platforms_used: ["postgres", "kafka", "airflow", "notion-ai"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "Notion scaled Notion AI Q&A vector search 10x since November 2023. The team cut costs 90% over two years. Changes included generation-based sharding, a serverless migration, a move to turbopuffer, incremental re-indexing, and a move to Ray for embeddings."
key_takeaways: ["Generation-based routing avoided re-shard downtime during rapid onboarding.", "Serverless storage-compute separation cut peak costs by 50%.", "Span-level hashing cut redundant re-embedding data volume by 70%.", "Self-hosting embeddings on Ray targets a 90%+ infrastructure cost reduction."]
evidence_tier: "T5"
evidence_note: "Secondary summary of a Notion engineering retrospective."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected Postgres-style incremental re-sharding to handle growth. Instead, indexes neared capacity within a month, so the team used generation IDs to avoid re-shard downtime."
---

## Context

Notion scaled Notion AI Q&A vector search 10x since November 2023. The team cut costs 90% over two years. Changes included generation-based sharding, a serverless migration, a move to turbopuffer, incremental re-indexing, and a move to Ray for embeddings.



- **Other tools mentioned:** Apache Spark, AWS EMR, turbopuffer, Ray, Anyscale, DynamoDB, xxHash, Ray Serve

## What went wrong

- **Indexes neared capacity within a month of launch from multi-million-workspace waitlist demand.** — *Root cause:* Pod clusters sharded by workspace ID required re-sharding similar to Postgres.
- **Any page edit, even metadata like permissions, triggered full re-chunking and re-embedding.** — *Root cause:* No span-level change detection separated text changes from metadata changes.
- **Near real-time embeddings pipeline paid for both Spark preprocessing and per-token embedding API fees.** — *Root cause:* Spark/EMR preprocessing was separate from third-party embedding APIs with rate limits.

## How they fixed it

- **Introduced generation IDs. When a shard set neared capacity, a new set was provisioned and new workspaces routed there.** — Avoided re-shard downtime while onboarding continued. Trade-off: Added generation management instead of re-sharding.
- **Migrated in May 2024 from pod-based architecture to a serverless one decoupling storage and compute.** — Cut costs 50% from peak and removed capacity-provisioning bottlenecks. Trade-off: Required architecture migration.
- **Migrated between May 2024 and January 2025 to turbopuffer with a full re-index and generation-by-generation cutover.** — Removed sharding and generation logic and lowered search-engine spend. Trade-off: Full re-index and upgraded embeddings model during migration.
- **Stored two 64-bit xxHash values per span in DynamoDB for text and metadata. Pure text changes re-embed only changed spans. Pure metadata changes skip embedding and issue a PATCH.** — Cut data volume by 70% and lowered embeddings API and vector DB write costs. Trade-off: Added hash storage and comparison on each edit.
- **Migrated near-real-time embeddings from Spark/EMR to Ray on Anyscale to self-host open-source embedding models.** — Unified preprocessing and inference on one compute layer with GPU/CPU pipelining. Trade-off: Migration still in progress.

## Measured outcomes and stack

- **Scale growth and cost reduction since November 2023**: 10x scale, 90% cost reduction *(vendor-claimed)*
- **Daily onboarding capacity**: 600x increase *(vendor-claimed)*
- **Active workspaces**: 15x growth *(vendor-claimed)*
- **Vector DB capacity**: 8x expansion *(vendor-claimed)*
- **Cost after serverless migration**: Peak → 50% lower *(vendor-claimed)*
- **Search-engine spend after turbopuffer migration**: 60% lower *(vendor-claimed)*
- **Stack:** models=Upgraded embeddings model, Open-source embedding models self-hosted on Ray | orchestration/RAG=Apache Spark batch pipeline for chunking and embedding, Kafka-based online path for near real-time page edits, Airflow scheduling, Ray and Ray Serve for embeddings | enterprise=Postgres, DynamoDB, AWS EMR

## Playbook steps

- Use generation IDs to add shard sets without re-sharding existing workspaces.
- Tune Airflow scheduling and Spark to raise daily onboarding capacity.
- Decouple storage and compute before adding more capacity.
- Migrate vector DB by generation with a full re-index and upgraded embeddings model.
- Hash text and metadata per span to re-embed only changed text spans.
- Self-host embedding models on Ray to unify preprocessing and inference.
- **Trap / anti-pattern:** Re-embedding full pages for metadata-only edits like permission updates.
- **Trap / anti-pattern:** Paying separately for Spark preprocessing and per-token embedding API fees.
- **Trap / anti-pattern:** Building custom pipelining to work around third-party embedding API rate limits.
- **Trap / anti-pattern:** Re-sharding production indexes under waitlist demand.
- **Ask on scoping call:** How fast will workspace growth push current shards to capacity?
- **Ask on scoping call:** Can text changes be separated from metadata changes at span level?
- **Ask on scoping call:** What share of embedding cost comes from preprocessing versus API fees?
- **Ask on scoping call:** Does the vector DB support namespace-level indexes without custom sharding?

## Key takeaways

- Generation-based routing avoided re-shard downtime during rapid onboarding.

- Serverless storage-compute separation cut peak costs by 50%.

- Span-level hashing cut redundant re-embedding data volume by 70%.

- Self-hosting embeddings on Ray targets a 90%+ infrastructure cost reduction.

## Evidence

**T5** — Secondary summary of a Notion engineering retrospective.

## Source

[The Dev Dispatch](https://php-net.pro/en/news/notion-engineers-detail-two-year-overhaul-of-vector-search-behind-notion-ai-q-a) · Notion · 2026-07-22
