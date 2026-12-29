---
id: "mapping-a-35-million-line-mainframe-in-4-days-with-a-code"
title: "Mapping a 35-Million-Line Mainframe in 4 Days with a Code Graph"
author: "Stephen Chin, Neeraj Deshmukh"
organization: "AI Engineer"
date: "2026-11-06"
url: "https://ai.engineer/talks/oWqsBuhRRZ4-we-mapped-35-million-line-mainframe"
source_type: "interview-podcast"
industries: ["financial-services", "telecom"]
problem_types: ["legacy-integration", "legacy-code-modernization", "evaluation-measurement", "semantic-business-logic"]
software_types: ["legacy-code-modernization", "code-engineering-ai", "llm-evaluation-harness"]
platforms_used: ["google-gemini", "mcp", "postgres"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "Speakers mapped a 35-million-line mainframe in 4 days by building a knowledge graph of code, jobs, and data contracts. Agents received task-specific context packets from the graph and worked under an approved plan. Validation ran COBOL and Java against the same fixtures and required zero differences."
key_takeaways: ["Relationships in a graph beat similarity search for dependency tracing.", "Spend more compute on validation than on code generation.", "Parity must be proven with same fixtures, not promised."]
evidence_tier: "T3"
evidence_note: "Named vendor speakers at AI Engineer talk; claims are first-hand vendor presentations."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected more context would fix translation errors. In reality, agents missed record precision, account updates, transaction output, and batch contracts, so relationships mattered more than context size."
---

## Context

Speakers mapped a 35-million-line mainframe in 4 days by building a knowledge graph of code, jobs, and data contracts. Agents received task-specific context packets from the graph and worked under an approved plan. Validation ran COBOL and Java against the same fixtures and required zero differences.



- **Other tools mentioned:** Blitzy, AWS CardDemo, NoLiMa

## What went wrong

- **Agent translated interest formula but missed precision, account update, transaction output, and batch contract.** — *Root cause:* Vector search finds similar code and misses dependencies; longer context reduced accuracy.
- **One-cent rounding difference between COBOL and Java versions.** — *Root cause:* Java HALF_UP rounding differed from COBOL behavior.

## How they fixed it

- **Built code graph linking programs, jobs, copybooks, and records with source evidence.** — Graph follows pointers directly along dependency chains. Trade-off: Requires graph refresh on every merge.
- **Ran parity harness with versioned fixtures and controlled clock; required zero differences.** — Side-by-side test caught one-cent difference both versions compiled. Trade-off: More compute spent on validation than generation.
- **Used BigDecimal with RoundingMode.DOWN to reproduce COBOL $16.66.** — Dropped extra decimal to match COBOL rounding.

## Measured outcomes and stack

- **Mainframe lines mapped**: 35-million-line mainframe in 4 days *(vendor-claimed)*
- **Compliance engine understanding time**: 200-day estimate → 7 days *(vendor-claimed)*
- **Telecom COBOL-to-Java migration effort**: six engineers for a year → one engineer a month *(vendor-claimed)*
- **Tests generated for trade-posting rebuild**: 4,022 tests *(vendor-claimed)*
- **Stack:** models=Gemini 2.0 Flash | orchestration/RAG=Neo4j knowledge graph, Blitzy orchestration, context packets | enterprise=COBOL mainframe, Java, Spring Batch, AWS CardDemo

## Playbook steps

- Map whole system before changing it; build graph of code, jobs, and data contracts.
- Have domain expert approve plan defining what changes and what must stay the same.
- Give each agent a task-specific context packet from shared graph.
- Run COBOL and Java against same versioned fixtures and controlled clock.
- Require zero differences on values, stored state, transaction output, and errors.
- Refresh graph on every merge and recheck evidence.
- **Trap / anti-pattern:** Expanding context window instead of fixing retrieval relationships.
- **Trap / anti-pattern:** Reviewing only translated expression and missing other 14 places logic is used.
- **Trap / anti-pattern:** Accepting compiled code without parity test for rounding and state.
- **Ask on scoping call:** What precision, outputs, and failure paths must stay the same?
- **Ask on scoping call:** Which batch jobs and data contracts depend on this logic?
- **Ask on scoping call:** What fixtures prove zero differences between old and new versions?

## Key takeaways

- Relationships in a graph beat similarity search for dependency tracing.

- Spend more compute on validation than on code generation.

- Parity must be proven with same fixtures, not promised.

## Evidence

**T3** — Named vendor speakers at AI Engineer talk; claims are first-hand vendor presentations.

## Source

[Stephen Chin, Neeraj Deshmukh](https://ai.engineer/talks/oWqsBuhRRZ4-we-mapped-35-million-line-mainframe) · AI Engineer · 2026-11-06
