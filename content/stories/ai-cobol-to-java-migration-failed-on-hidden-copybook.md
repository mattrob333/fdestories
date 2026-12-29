---
id: "ai-cobol-to-java-migration-failed-on-hidden-copybook"
title: "AI COBOL to Java Migration Failed on Hidden COPYBOOK Dependency; Knowledge Graph Fix"
author: "Ashutosh Singhal"
organization: "veriprajna.com"
date: "2026-02-05"
url: "https://veriprajna.com/blog/ai-cobol-java-migration-knowledge-graphs"
source_type: "engineering-blog"
industries: ["financial-services"]
problem_types: ["legacy-integration", "legacy-code-modernization", "hallucination-reliability", "evaluation-measurement", "handoff-maintainability"]
software_types: ["legacy-code-modernization", "llm-evaluation-harness"]
platforms_used: ["openai-gpt-4", "anthropic-claude"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "AI translated COBOL to Java that compiled and passed unit tests, then corrupted a database on first wire transfer. The cause was a hidden COPYBOOK definition with a REDEFINES clause the model never saw. The team built a structural knowledge graph to map dependencies before translation."
key_takeaways: ["Code is not text; text-only translation can look right and behave wrong.", "Hidden shared definitions cause semantic errors that compilation cannot catch.", "A dependency graph makes missing context retrievable and decisions auditable.", "Graph build cost is upfront; wrapper AI shifts cost to later hallucination debugging."]
evidence_tier: "T4"
evidence_note: "Named vendor author recounts a client migration; metrics are vendor-claimed or cited second-hand."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected clean, compiling Java to mean correct migration. The Java was syntactically perfect but semantically wrong because a variable definition lived outside the translated file."
---

## Context

AI translated COBOL to Java that compiled and passed unit tests, then corrupted a database on first wire transfer. The cause was a hidden COPYBOOK definition with a REDEFINES clause the model never saw. The team built a structural knowledge graph to map dependencies before translation.



- **Other tools mentioned:** Tree-sitter, COBOL, Java

## What went wrong

- **Generated Java corrupted database on first wire transfer in test environment.** — *Root cause:* AI missed TRN-LIMIT definition in a COPYBOOK with a REDEFINES clause; it treated a packed decimal as a simple numeric field.
- **Text-based RAG missed logically connected code.** — *Root cause:* Naive token splitting and vector similarity retrieved textually similar items, not dependencies across modules and repositories.
- **AI migrated dead code indiscriminately.** — *Root cause:* Text-based translation could not distinguish active code from retired promotions, products, and debug routines.

## How to respond

- **Parse code structurally with Tree-sitter into Abstract Syntax Trees instead of splitting text every 500 tokens.** — Functions stayed complete logical units, preserving signatures with bodies. Trade-off: Higher upfront parsing and symbol-resolution cost.
- **Build a knowledge graph of entities and relationships such as CALLS and UPDATES_TABLE, including transitive dependencies.** — Retrieval followed logical connections, so missing COPYBOOK dependencies were found and regenerated. Trade-off: Significant upfront investment to parse an entire repository.
- **Run a compile-fix loop and verify with unit tests derived from original COBOL execution traces.** — Validation shifted from human hunting to system checks, with a citation chain for auditability. Trade-off: Requires trace-derived tests for behavioral equivalence.

## Measured outcomes and stack

- **Banking systems still on COBOL**: 43% *(unverified)*
- **ATM transactions processed by COBOL systems**: 95% *(unverified)*
- **Legacy modernization projects failing objectives**: 70% to 80% *(unverified)*
- **Developer productivity vs standard AI tools**: 2x to 3x *(vendor-claimed)*
- **GenAI reduction in coding tasks, per McKinsey**: 50% *(unverified)*
- **Stack:** models=GPT-4 | orchestration/RAG=Tree-sitter Abstract Syntax Trees, knowledge graph / GraphRAG, compile-fix loop with unit tests from COBOL execution traces | enterprise=COBOL core transaction system, Java target system

## Playbook steps

- Parse legacy code structurally into Abstract Syntax Trees, not text chunks.
- Extract entities and relationships into a knowledge graph, including transitive dependencies.
- Retrieve by logical connection before generating target code.
- Regenerate when the graph shows a missing dependency.
- Verify with unit tests derived from original execution traces.
- Keep the graph updated as new code evolves for impact analysis and drift detection.
- **Trap / anti-pattern:** Treating code as text and translating file by file.
- **Trap / anti-pattern:** Trusting compilation and unit-test passes as proof of semantic correctness.
- **Trap / anti-pattern:** Using vector similarity alone for code retrieval.
- **Trap / anti-pattern:** Migrating dead code without reachability analysis.
- **Trap / anti-pattern:** Deploying a black-box translation in regulated banking without an audit trail.
- **Ask on scoping call:** Where are shared definitions such as COPYBOOKs stored, and how far do transitive dependencies reach?
- **Ask on scoping call:** Which code paths are active versus dead?
- **Ask on scoping call:** Can original execution traces be captured to build behavioral equivalence tests?
- **Ask on scoping call:** What audit citation chain must each generated decision carry?

## Key takeaways

- Code is not text; text-only translation can look right and behave wrong.

- Hidden shared definitions cause semantic errors that compilation cannot catch.

- A dependency graph makes missing context retrievable and decisions auditable.

- Graph build cost is upfront; wrapper AI shifts cost to later hallucination debugging.

## Evidence

**T4** — Named vendor author recounts a client migration; metrics are vendor-claimed or cited second-hand.

## Source

[Ashutosh Singhal](https://veriprajna.com/blog/ai-cobol-java-migration-knowledge-graphs) · veriprajna.com · 2026-02-05
