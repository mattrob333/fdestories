---
id: "safe-and-sufficient-caching-for-production-rag"
title: "Safe and Sufficient Caching for Production RAG"
author: "Akshay Verma, Siddharth Pillai, Sambit Das, Deepak Gupta"
organization: "Amazon"
date: "2026-01-01"
url: "https://doi.org/10.18653/2026.emnlp-industry.75"
source_type: "research-paper"
industries: ["horizontal-enterprise"]
problem_types: ["latency-cost", "security-compliance-rbac", "production-monitoring-drift", "evaluation-measurement", "data-quality-silos"]
software_types: ["rag-enterprise-search", "llm-caching"]
platforms_used: []
engagement_phases: ["evaluation-hardening", "production-rollout", "security-governance"]
summary: "Production RAG systems repeat queries over changing documents and access rules. Naive caching can serve stale or unauthorized evidence. SSC caches evidence chunks with provenance and checks authorization and freshness before reuse. The study evaluates the approach on WebQuestions, HotpotQA, and a proprietary InternalQA workload that includes document versions and role-based access control."
key_takeaways: ["Cache evidence chunks with provenance, not final answers.", "Gate reuse on authorization and freshness before ranking.", "SSC reported quality parity on WebQuestions and HotpotQA.", "The method is training-free and retriever-agnostic."]
evidence_tier: "T1"
evidence_note: "Peer-reviewed EMNLP Industry paper reporting benchmark experiments on public QA sets and a proprietary InternalQA workload, without a standalone production incident account."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected caching to cut latency safely. Naive caching instead caused stale evidence and access-control violations invisible on academic benchmarks."
---

## Context

Production RAG systems repeat queries over changing documents and access rules. Naive caching can serve stale or unauthorized evidence. SSC caches evidence chunks with provenance and checks authorization and freshness before reuse. The study evaluates the approach on WebQuestions, HotpotQA, and a proprietary InternalQA workload that includes document versions and role-based access control.

## What went wrong

- **Cached evidence became stale after document updates.** — *Root cause:* Standard caching reused evidence without source-document currency checks.
- **Cached passages crossed user access boundaries.** — *Root cause:* Standard caching reused evidence without per-request authorization checks.
- **Cached passages lost link to current source version.** — *Root cause:* Provenance drift prevented verification of authoritative evidence.

## How they fixed it

- **Cache evidence chunks, not generated answers, with source ID, version hash, access-control list, trust score, and usage statistics.** — Preserved a verifiable link to the source version for each chunk. Trade-off: Requires provenance metadata and validation on every reuse.
- **Enforce hard access-control and freshness checks before reuse.** — Only valid evidence entered ranking, separating safety from efficiency. Trade-off: Adds validation cost before the utility ranking stage.
- **Rank valid evidence by relevance, source trust, historical utility, and serving cost.** — Preferred trusted, previously useful, low-cost valid chunks. Trade-off: Requires utility weights and usage history.

## Measured outcomes and stack

- **End-to-end latency on proprietary InternalQA**: 22% reduction *(first-hand)*
- **Retrieval cost on proprietary InternalQA**: 34% reduction *(first-hand)*
- **Invalid reuse on proprietary InternalQA**: 3.4-9.8% for standard caching → zero invalid reuse *(first-hand)*
- **Violation rate for TTL-based invalidation**: 0.3-8.2% *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=Evidence chunk cache with provenance metadata, Access-control gating, Freshness verification, Utility-based ranking | enterprise=n/a

## Playbook steps

- Store cached evidence chunks with source ID, version hash, access-control list, trust score, and usage statistics.
- Check user authorization before any reuse.
- Verify source-document freshness before any reuse.
- Rank only valid chunks by relevance, trust, historical utility, and serving cost.
- Select the top-K valid chunks for generation.
- **Trap / anti-pattern:** Cache generated answers without per-request validity checks.
- **Trap / anti-pattern:** Treat evidence validity as a ranking signal instead of a hard constraint.
- **Trap / anti-pattern:** Rely on TTL invalidation alone for access and freshness safety.
- **Trap / anti-pattern:** Judge cache safety only with Exact Match or F1 on public benchmarks.
- **Ask on scoping call:** How often do source documents change version?
- **Ask on scoping call:** Do access-control lists change per user or role?
- **Ask on scoping call:** What counts as invalid reuse in your compliance rules?
- **Ask on scoping call:** Can cached chunks retain source ID, version hash, and access list?

## Key takeaways

- Cache evidence chunks with provenance, not final answers.

- Gate reuse on authorization and freshness before ranking.

- SSC reported quality parity on WebQuestions and HotpotQA.

- The method is training-free and retriever-agnostic.

## Evidence

**T1** — Peer-reviewed EMNLP Industry paper reporting benchmark experiments on public QA sets and a proprietary InternalQA workload, without a standalone production incident account.

## Source

[Akshay Verma, Siddharth Pillai, Sambit Das, Deepak Gupta](https://doi.org/10.18653/2026.emnlp-industry.75) · Amazon · 2026-01-01
