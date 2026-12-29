---
id: "retrieval-pivot-attacks-in-hybrid-rag-vector-seeds"
title: "Retrieval Pivot Attacks in Hybrid RAG: Vector Seeds to Graph Expansion Leakage"
author: "Scott Thornton"
organization: "Independent Research"
date: "2026-02-09"
url: "https://arxiv.org/abs/2602.08668"
source_type: "research-paper"
industries: ["horizontal-enterprise"]
problem_types: ["security-compliance-rbac", "data-quality-silos", "evaluation-measurement"]
software_types: ["rag-enterprise-search", "llm-evaluation-harness"]
platforms_used: ["langchain", "llamaindex", "github", "kubernetes"]
engagement_phases: ["discovery-scoping", "evaluation-hardening", "security-governance"]
summary: "Hybrid RAG combines vector search with knowledge graph expansion. A retrieved seed chunk can pivot through shared entity nodes into other tenants' chunks. The paper measures this risk as Retrieval Pivot Risk and tests defenses on three corpora."
key_takeaways: ["Composition can break security even when each component enforces access control.", "The fix is placement: re-check authorization at the graph expansion boundary.", "Organic shared entities can create pivot paths without injection."]
evidence_tier: "T2"
evidence_note: "Named author preprint on arXiv with first-hand experiments; not peer-reviewed or independently replicated."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected two individually secure retrieval components to compose safely. Instead, graph expansion bypassed vector-store authorization and leaked cross-tenant data at pivot depth 2."
---

## Context

Hybrid RAG combines vector search with knowledge graph expansion. A retrieved seed chunk can pivot through shared entity nodes into other tenants' chunks. The paper measures this risk as Retrieval Pivot Risk and tests defenses on three corpora.

## What went wrong

- **Vector seed chunks pivoted via entity links into sensitive graph neighborhoods.** — *Root cause:* Entity nodes were label-free and graph expansion did not re-check authorization at the vector-to-graph boundary.
- **Naturally shared entities created cross-tenant pivot paths without adversarial injection.** — *Root cause:* Shared vendors, infrastructure, and compliance standards connected chunks from multiple tenants.

## How to respond

- **Enforce per-hop authorization at the graph expansion boundary.** — It closed the label gap where traversal previously continued without tenant or sensitivity checks. Trade-off: Adds an authorization check at every entity-to-chunk edge during expansion.
- **Measure leakage with Retrieval Pivot Risk, Leakage@k, Amplification Factor, and Pivot Depth.** — Metrics separated leakage probability, magnitude, amplification over vector-only retrieval, and traversal distance. Trade-off: Requires multi-tenant evaluation corpora and labeled queries.

## Measured outcomes and stack

- **Retrieval Pivot Risk, synthetic corpus**: 0.95 → n/a *(first-hand)*
- **Amplification Factor vs vector-only**: 1x baseline → 160-194x *(first-hand)*
- **Retrieval Pivot Risk, Enron corpus**: 0.695 → n/a *(first-hand)*
- **Retrieval Pivot Risk after boundary authorization**: up to 0.95 → near 0 *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=vector similarity search, knowledge graph expansion, hybrid RAG | enterprise=n/a

## Playbook steps

- Check authorization in the vector store during seed retrieval.
- Treat entity nodes as untrusted for access control.
- Re-check tenant and sensitivity authorization at every entity-to-chunk hop.
- Test hybrid retrieval against vector-only retrieval for amplified leakage.
- Measure first unauthorized node at pivot depth 2.
- **Trap / anti-pattern:** Assume secure vector retrieval makes the full hybrid pipeline secure.
- **Trap / anti-pattern:** Assign ownership only to chunks and leave shared entity nodes label-free.
- **Trap / anti-pattern:** Rely on application-layer RBAC without graph expansion checks.
- **Trap / anti-pattern:** Assume leakage requires document injection.
- **Ask on scoping call:** Which entities are shared across tenants or sensitivity tiers?
- **Ask on scoping call:** Where does authorization stop between vector retrieval and graph expansion?
- **Ask on scoping call:** What is the measured leakage at pivot depth 2?
- **Ask on scoping call:** Can a benign query mentioning a bridge entity reach another tenant?

## Key takeaways

- Composition can break security even when each component enforces access control.

- The fix is placement: re-check authorization at the graph expansion boundary.

- Organic shared entities can create pivot paths without injection.

## Evidence

**T2** — Named author preprint on arXiv with first-hand experiments; not peer-reviewed or independently replicated.

## Source

[Scott Thornton](https://arxiv.org/abs/2602.08668) · Independent Research · 2026-02-09
