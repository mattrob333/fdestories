---
id: "llm-augmented-reverse-engineering-of-business"
title: "LLM-Augmented Reverse Engineering of Business Requirements from Legacy COBOL and PL/I"
author: "Ankur Kalohia"
organization: "Association for Computational Linguistics"
date: "2026-01-01"
url: "https://doi.org/10.18653/v1/2026.acl-industry.4"
source_type: "research-paper"
industries: ["financial-services"]
problem_types: ["legacy-integration", "legacy-code-modernization", "evaluation-measurement"]
software_types: ["legacy-code-modernization"]
platforms_used: ["openai"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "The paper presents an LLM-augmented pipeline for reverse engineering business requirements from legacy COBOL and PL/I code. It couples grammar-based parsing and control-flow and data-flow analysis with an LLM. The pipeline produces BRDs, rule catalogues, data lineage, CRUD matrices, and field-level mappings linked to source code."
key_takeaways: ["Deterministic parsing and flow analysis before LLM generation improves traceability.", "Schema-constrained output supports compliance-sensitive review.", "Linking artifacts to code locations enables analyst verification."]
evidence_tier: "T1"
evidence_note: "Peer-reviewed ACL Industry proceedings paper with first-hand evaluation."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected raw-code prompting or generic summarization to be insufficient for stakeholder-ready artifacts. The enriched intermediate representation with schema-constrained generation produced traceable structured specifications instead."
---

## Context

The paper presents an LLM-augmented pipeline for reverse engineering business requirements from legacy COBOL and PL/I code. It couples grammar-based parsing and control-flow and data-flow analysis with an LLM. The pipeline produces BRDs, rule catalogues, data lineage, CRUD matrices, and field-level mappings linked to source code.



- **Other tools mentioned:** COBOL, PL/I, DB2, VSAM, CICS, JCL, IBM MQ, Infopak

## What went wrong

- **Business logic scattered across interdependent programs and data definitions.** — *Root cause:* Logic spread across conditionals, table lookups, and copybooks with implicit domain semantics.
- **Existing analyses seldom yield stakeholder-facing artifacts.** — *Root cause:* Prior tools produced technical views or single-function summaries without global context.

## How they fixed it

- **Parse code into an enriched intermediate representation before LLM generation.** — Gave the LLM global control-flow and data-flow context instead of raw code. Trade-off: Requires deterministic parsing and analysis before generation.
- **Use schema-constrained generation with bidirectional traceability to code locations.** — Enabled analyst review, targeted re-prompting, and audit-friendly evidence trails. Trade-off: Structured JSON output limits free-form text.

## Measured outcomes and stack

- **Agreement with expert-authored business rules**: 93% *(first-hand)*
- **Documentation effort reduction**: manual production → approximately 70% reduction *(first-hand)*
- **Analysis speed on internal corpus**: manual baseline → 3.2-3.3x faster *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=grammar-based parsing, control-flow analysis, data-flow analysis, enriched intermediate representation, schema-constrained LLM generation | enterprise=COBOL, PL/I, DB2, VSAM, CICS, JCL

## Playbook steps

- Parse COBOL and PL/I with grammar-based parsing and build symbol tables.
- Run control-flow and data-flow analysis to create an enriched intermediate representation.
- Generate structured specifications with schema-constrained LLM output.
- Link each requirement and rule to supporting code locations.
- Validate against a human-created gold set with SME review and adjudication.
- **Trap / anti-pattern:** Do not use raw-code prompting or generic summarization for portfolio-scale requirements.
- **Trap / anti-pattern:** Do not evaluate only on single functions or files without global context.
- **Ask on scoping call:** How many programs and lines of code cover batch, online, and job control workloads?
- **Ask on scoping call:** Which data stores and orchestration layers must be included, such as DB2, VSAM, CICS, and JCL?
- **Ask on scoping call:** What gold set of expert-authored rules and BRD items will define correctness?

## Key takeaways

- Deterministic parsing and flow analysis before LLM generation improves traceability.

- Schema-constrained output supports compliance-sensitive review.

- Linking artifacts to code locations enables analyst verification.

## Evidence

**T1** — Peer-reviewed ACL Industry proceedings paper with first-hand evaluation.

## Source

[Ankur Kalohia](https://doi.org/10.18653/v1/2026.acl-industry.4) · Association for Computational Linguistics · 2026-01-01
