---
id: "authorization-aware-retrieval-in-enterprise-rag"
title: "Authorization-Aware Retrieval in Enterprise RAG: Systematic Review"
author: "Bibhu Kalyan Das"
organization: "ChronoScale Corp"
date: "2026-12-18"
url: "https://doi.org/10.5281/zenodo.25394554"
source_type: "research-paper"
industries: ["horizontal-enterprise"]
problem_types: ["security-compliance-rbac", "evaluation-measurement", "production-monitoring-drift"]
software_types: ["rag-enterprise-search"]
platforms_used: ["anthropic-claude", "claude-code"]
engagement_phases: ["discovery-scoping", "evaluation-hardening", "security-governance", "data-integration"]
summary: "The review screened 3,509 records and kept 128 core studies on authorization-aware retrieval. It finds enforcement before or inside retrieval is safer than post-retrieval filtering alone. Copied permissions go stale, and shared caches and agent memory create new leakage paths."
key_takeaways: ["Enforce authorization before or inside retrieval.", "Stale index permissions create revocation residue.", "Unauthorized context exposure does not always become answer disclosure.", "Shared memory and caches need explicit leakage controls.", "The current evidence base lacks realistic, evolving permission benchmarks."]
evidence_tier: "T5"
evidence_note: "Single-author preprint systematic review; findings are secondary synthesis of 128 studies."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected post-retrieval filtering and copied index permissions to enforce access. In practice, stale permissions exposed revoked documents and unscoped retrieval leaked unauthorized chunks into context."
---

## Context

The review screened 3,509 records and kept 128 core studies on authorization-aware retrieval. It finds enforcement before or inside retrieval is safer than post-retrieval filtering alone. Copied permissions go stale, and shared caches and agent memory create new leakage paths.

## What went wrong

- **Post-retrieval filtering is correct only if complete and current.** — *Root cause:* Filters applied after similarity search can miss or use stale permission data.
- **Permissions copied into indexes go stale.** — *Root cause:* Index copies do not update at the same time as source permissions.
- **Unauthorized chunks reached generator context in a fixed-context comparison.** — *Root cause:* Retrieval was not scoped by authorization before generation.
- **Leakage metrics are incomparable across studies.** — *Root cause:* Few studies use real permission data or relationship-based access control.

## How to respond

- **Enforce authorization before or inside retrieval, not only after retrieval.** — Review evidence favors earlier enforcement over post-retrieval filtering alone. Trade-off: Requires permission-aware indexing, partitioning, or in-index filtering.
- **Treat exposure and disclosure as separate measures.** — Context exposure was higher than answer disclosure in the fixed-context comparison. Trade-off: Needs both context-level and answer-level leakage tests.
- **Use an Authorization Reporting Checklist and realistic evolving-permission benchmarks.** — Current evidence base is immature and mostly synthetic. Trade-off: Requires more realistic permission data than synthetic flags.

## Measured outcomes and stack

- **Records screened to core studies**: 3,509 → 128 *(first-hand)*
- **Screening agreement with independent human screener**: Cohen's κ = 0.83 *(first-hand)*
- **Unauthorized chunks in generator context**: 86% *(unverified)*
- **Answer disclosure of restricted content**: 41% and 30% *(unverified)*
- **Mean study quality**: 5.6 of 12 *(first-hand)*
- **Studies using real permission data**: 11 *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=Retrieval-augmented generation, Vector search | enterprise=Enterprise document stores

## Playbook steps

- Define the authorization model and permission source before building retrieval.
- Enforce access before or inside retrieval through partitioning, pre-retrieval checks, or in-index filters.
- Test revocation and deletion, including deleted vectors and derived artifacts.
- Measure both unauthorized context exposure and final answer disclosure.
- Audit caches, shared agent memory, and delegation paths as leakage surfaces.
- Report permission realism, enforcement point, and leakage metrics for every evaluation.
- **Trap / anti-pattern:** Relying on post-retrieval filtering as the only control.
- **Trap / anti-pattern:** Copying permissions into indexes without a revocation and update plan.
- **Trap / anti-pattern:** Treating context exposure as equal to answer disclosure.
- **Trap / anti-pattern:** Using single binary permission flags instead of realistic multi-role permissions.
- **Trap / anti-pattern:** Ignoring caches and shared agent memory in security tests.
- **Ask on scoping call:** Where do permissions originate, and how fast do they change?
- **Ask on scoping call:** Which enforcement point will the system use: ingest, index, pre-retrieval, in-index, post-retrieval, or output?
- **Ask on scoping call:** How will revocation and deletion propagate to vectors, caches, and derived artifacts?
- **Ask on scoping call:** Will evaluation use real permission data or synthetic permissions?
- **Ask on scoping call:** How will the team measure context exposure separately from answer disclosure?

## Key takeaways

- Enforce authorization before or inside retrieval.

- Stale index permissions create revocation residue.

- Unauthorized context exposure does not always become answer disclosure.

- Shared memory and caches need explicit leakage controls.

- The current evidence base lacks realistic, evolving permission benchmarks.

## Evidence

**T5** — Single-author preprint systematic review; findings are secondary synthesis of 128 studies.

## Source

[Bibhu Kalyan Das](https://doi.org/10.5281/zenodo.25394554) · ChronoScale Corp · 2026-12-18
