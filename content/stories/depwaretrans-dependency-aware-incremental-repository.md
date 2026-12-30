---
id: "depwaretrans-dependency-aware-incremental-repository"
title: "DepWareTrans: Dependency-Aware Incremental Repository Migration"
author: "Sivajeet Chand, Alexander Pretschner, Steve Haupt, Derui Zhu, Sushant Kumar Pandey"
organization: "Technical University of Munich"
date: "2026-10-07"
url: "https://arxiv.org/abs/2608.14128"
source_type: "research-paper"
industries: ["horizontal-enterprise"]
problem_types: ["legacy-integration", "legacy-code-modernization", "evaluation-measurement"]
software_types: ["legacy-code-modernization", "code-engineering-ai"]
platforms_used: []
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "File-level LLM translation failed on a production Java to Kotlin migration. Most errors came from unresolved cross-file dependencies. DepWareTrans grouped interdependent files into dependency-consistent batches and validated each batch with compile and test feedback."
key_takeaways: ["Dependency consistency is the primary failure cause at repository level.", "Batch by dependency subgraph, not by file.", "Compile and test validation must run per batch."]
evidence_tier: "T2"
evidence_note: "Peer-reviewed ASE 2026 conference paper with industrial evaluation."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected iterative compile and test feedback to fix file-level translation errors. Instead, failures came from dependency inconsistency across files, not local translation errors."
---

## Context

File-level LLM translation failed on a production Java to Kotlin migration. Most errors came from unresolved cross-file dependencies. DepWareTrans grouped interdependent files into dependency-consistent batches and validated each batch with compile and test feedback.



- **Other tools mentioned:** Java, Kotlin, Scala, C#, F#, STAR

## What went wrong

- **File-level translation produced fragmented results and failed end-to-end correctness.** — *Root cause:* Unresolved cross-file dependencies and incompatible intermediate states during incremental migration.
- **Iterative feedback alone did not fix repository-level failures.** — *Root cause:* Errors arose from dependency inconsistency, not local translation errors.

## How they fixed it

- **Construct a dependency graph and group interdependent files into dependency-consistent batches.** — Translation units aligned with repository dependency structure.
- **Perform batched translation with iterative compile- and test-driven validation.** — Preserved original test suite and used language interoperability to validate correctness, including cyclic dependencies.

## Measured outcomes and stack

- **STAR compilation success, file-level baseline**: 38.16% *(first-hand)*
- **STAR test success, file-level baseline**: 9.39% *(first-hand)*
- **Compilation and test success, DepWareTrans**: 100% *(first-hand)*
- **Industrial system size evaluated**: 51K LOC *(first-hand)*
- **Stack:** models=LLMs | orchestration/RAG=Dependency graph construction, Dependency-consistent batching, Iterative compile- and test-driven validation | enterprise=STAR production repository

## Playbook steps

- Build a dependency graph for the target repository.
- Group interdependent files into dependency-consistent batches.
- Translate each batch jointly instead of file by file.
- Validate each batch with compile and test feedback.
- Preserve the original test suite during migration.
- Use interoperable language pairs to keep mixed-language builds testable.
- **Trap / anti-pattern:** Translating files in isolation in tightly coupled repositories.
- **Trap / anti-pattern:** Assuming iterative feedback fixes dependency inconsistency.
- **Trap / anti-pattern:** Treating repository migration as independent translation tasks.
- **Ask on scoping call:** Are source and target languages interoperable on a shared runtime?
- **Ask on scoping call:** How large and tightly coupled is the dependency graph?
- **Ask on scoping call:** Can the original test suite run during mixed-language migration?
- **Ask on scoping call:** Does the repository contain cyclic dependencies?

## Key takeaways

- Dependency consistency is the primary failure cause at repository level.

- Batch by dependency subgraph, not by file.

- Compile and test validation must run per batch.

## Evidence

**T2** — Peer-reviewed ASE 2026 conference paper with industrial evaluation.

## Source

[Sivajeet Chand, Alexander Pretschner, Steve Haupt, Derui Zhu, Sushant Kumar Pandey](https://arxiv.org/abs/2608.14128) · Technical University of Munich · 2026-10-07
