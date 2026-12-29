---
id: "insurer-claims-extraction-pilot-from-agent-request"
title: "Insurer Claims Extraction Pilot: From Agent Request to Scoped Workflow"
author: "Ritesh Sonawane"
organization: "infra.riteshsonawane.com"
date: "unknown"
url: "https://infra.riteshsonawane.com/ai-solution-architect/enterprise-strategy/04-a-worked-engagement/"
source_type: "case-study"
industries: ["insurance"]
problem_types: ["unstructured-documents", "evaluation-measurement", "latency-cost", "stakeholder-alignment", "security-compliance-rbac"]
software_types: ["document-extraction-idp"]
platforms_used: ["postgres"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "A mid-sized insurer asked for AI agents to settle property claims end to end. Discovery showed handlers spent most time reading documents to extract facts. The team built a human-reviewed extraction workflow instead of an autonomous agent. A twelve-week pilot passed accuracy and cost gates but missed the reading-time target."
key_takeaways: ["Extraction with human decision was the valuable first scope, not settlement automation.", "Model tokens were about $6k of a $556k recurring cost; system cost dominated.", "The reading-time miss came from screen layout, not model accuracy.", "Limited release for typed documents only was approved after honest gate reporting."]
evidence_tier: "T4"
evidence_note: "Named author presents an illustrative worked engagement with stated figures."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The sponsor expected autonomous claim settlement. Discovery showed delay came mainly from document reading and missing documents, so extraction with human decision was the safer first scope."
---

## Context

A mid-sized insurer asked for AI agents to settle property claims end to end. Discovery showed handlers spent most time reading documents to extract facts. The team built a human-reviewed extraction workflow instead of an autonomous agent. A twelve-week pilot passed accuracy and cost gates but missed the reading-time target.

## What went wrong

- **Handlers spent 60% of time reading documents to find about 14 facts.** — *Root cause:* Manual reading and fact location across documents.
- **A quarter of delay came from missing documents.** — *Root cause:* Document intake process, not model capability.
- **Reading time fell to 8.5 minutes, not the 6-minute target.** — *Root cause:* Highlighted source appeared on a separate screen, so handlers re-read whole documents.
- **Handwritten or photographed documents had only 30 evaluation cases.** — *Root cause:* Insufficient sample to prove the accuracy floor.

## How to respond

- **Used a workflow, not an agent, with handler confirmation and decision.** — Steps were known and documents could not trigger actions. Trade-off: No autonomous settlement in phase one.
- **Routed simple claims to a small model and complex claims to a mid model.** — About 60% of claims were simple, cutting the model bill by about two-thirds. Trade-off: Added routing logic.
- **Showed the source beside each field in the handler screen.** — Traces showed the miss was interface layout, not model quality. Trade-off: Required interface redesign after the pilot.
- **Routed handwritten or photographed documents to the manual path and collected 150 more cases.** — Thirty cases could not prove the required accuracy floor. Trade-off: Delayed automation for that slice.

## Measured outcomes and stack

- **Field accuracy, all cases**: 97.6% *(unverified)*
- **Reading time per claim**: 25 min → 8.5 min *(unverified)*
- **Cost per claim, median**: $0.031 *(unverified)*
- **Unit cost with routing, caching and batch**: $0.072 per claim naive → $0.024 *(unverified)*
- **Adoption, final four weeks**: 13 of 15 handlers on > 80% of claims *(unverified)*
- **Stack:** models=small model for simple claims, mid model for complex claims | orchestration/RAG=deterministic workflow, not agent, hybrid policy search with rerank on existing search service, extracted facts stored with source page links | enterprise=existing document platform with API, existing search service

## Playbook steps

- Run two weeks of discovery with shadowing, interviews, and a sample of closed claims before proposing a solution.
- Score six candidate ideas and select two for design.
- Record architecture decisions, including workflow versus agent and model routing.
- Start security, privacy, and legal work in week 1, not at review time.
- Approve a pilot with written gates and a limited handler group.
- Build an agreed evaluation set before the pilot gate.
- **Trap / anti-pattern:** Starting with autonomous agents before measuring where handler time goes.
- **Trap / anti-pattern:** Treating a small handwritten-document sample as proof of accuracy.
- **Trap / anti-pattern:** Assuming a model upgrade fixes an interface problem.
- **Trap / anti-pattern:** Hiding a missed target to preserve sponsor confidence.
- **Ask on scoping call:** What share of delay comes from reading, deciding, and missing documents?
- **Ask on scoping call:** Can two experienced handlers agree on extracted facts reliably?
- **Ask on scoping call:** Which document types have enough evaluation cases to prove the accuracy floor?
- **Ask on scoping call:** Does the workflow need actions, or only extraction and human decision?
- **Ask on scoping call:** What adoption and realisation rates should the business case use?

## Key takeaways

- Extraction with human decision was the valuable first scope, not settlement automation.

- Model tokens were about $6k of a $556k recurring cost; system cost dominated.

- The reading-time miss came from screen layout, not model accuracy.

- Limited release for typed documents only was approved after honest gate reporting.

## Evidence

**T4** — Named author presents an illustrative worked engagement with stated figures.

## Source

[Ritesh Sonawane](https://infra.riteshsonawane.com/ai-solution-architect/enterprise-strategy/04-a-worked-engagement/) · infra.riteshsonawane.com · unknown
