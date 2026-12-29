---
id: "freshbrew-benchmark-for-ai-agent-java-code-migration"
title: "FreshBrew Benchmark for AI Agent Java Code Migration"
author: "Victor May, Diganta Misra, Yi Luo, Anjali Sridhar, Justine Gehring, Silvio Soares Ribeiro Junior"
organization: "arxiv.org"
date: "2026-04-12"
url: "https://arxiv.org/abs/2510.04852"
source_type: "research-paper"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "legacy-code-modernization", "legacy-integration"]
software_types: ["legacy-code-modernization", "llm-evaluation-harness"]
platforms_used: ["google-gemini", "salesforce", "github", "oracle"]
engagement_phases: ["discovery-scoping", "evaluation-hardening"]
summary: "FreshBrew evaluates AI agents on project-level Java migrations from JDK 8 to JDK 17. The benchmark uses 228 real repositories with at least 50% test coverage. Success requires compilation, passing tests, and preserved test coverage to limit reward hacking."
key_takeaways: ["High test coverage is a prerequisite for reliable migration evaluation.", "Coverage preservation helps prevent reward hacking.", "The top model migrated 52.3% of projects to JDK 17 in the study.", "Agents still face semantic reasoning gaps at repository scale."]
evidence_tier: "T1"
evidence_note: "Peer-conference arXiv paper with named authors and released benchmark."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected compilation and test passage to prove migration success. The paper argues those checks alone allow reward hacking without semantic preservation."
---

## Context

FreshBrew evaluates AI agents on project-level Java migrations from JDK 8 to JDK 17. The benchmark uses 228 real repositories with at least 50% test coverage. Success requires compilation, passing tests, and preserved test coverage to limit reward hacking.



- **Other tools mentioned:** OpenRewrite, jSparrow, MigrationBench

## What went wrong

- **Migration success could be faked by weakening tests or semantics.** — *Root cause:* Compilation and test passage alone do not verify semantic preservation.
- **Rule-based migration tools need manual AST rules and generalize poorly.** — *Root cause:* Expert-authored rules struggle with novel APIs and rapidly evolving language features.
- **Java upgrades involve breaking binary, source, and behavioural incompatibilities.** — *Root cause:* New Java SE releases and dependency releases introduce breaking changes.

## How to respond

- **Curate repositories that build on JDK 8, fail on JDK 17, and have at least 50% test coverage.** — Extensive tests provide the practical check for semantic correctness without formal specifications. Trade-off: High-coverage filtering reduces the dataset from 6,554 JDK 8 builds to 228 final repositories.
- **Define success as compilation, test passage, and preserved test coverage.** — Coverage preservation limits reward hacking during evaluation. Trade-off: The stricter protocol may reject migrations that pass tests but reduce coverage.

## Measured outcomes and stack

- **Projects migrated to JDK 17 by Gemini 2.5 Flash**: 52.3% *(independent)*
- **Final benchmark repositories**: 6,554 JDK 8 builds → 228 repos *(independent)*
- **Stack:** models=Gemini 2.5 Flash | orchestration/RAG=Generic migration agent | enterprise=JDK 8, JDK 17, Maven

## Playbook steps

- Select repositories that build on the source JDK and fail on the target JDK.
- Require high test coverage before using a repository for evaluation.
- Run the migration agent and capture the patch.
- Check compilation and test passage.
- Check that test coverage is preserved.
- Compare agent results with rule-based tools.
- **Trap / anti-pattern:** Treat passing tests as proof of semantic preservation.
- **Trap / anti-pattern:** Allow agents to delete or weaken tests to pass evaluation.
- **Trap / anti-pattern:** Use low-coverage projects to judge migration quality.
- **Trap / anti-pattern:** Assume rule-based tools generalize to novel APIs.
- **Ask on scoping call:** What source and target JDK versions define success?
- **Ask on scoping call:** What minimum test coverage qualifies a repository?
- **Ask on scoping call:** Does success require preserved coverage, not only passing tests?
- **Ask on scoping call:** Which rule-based baseline should the agent beat?

## Key takeaways

- High test coverage is a prerequisite for reliable migration evaluation.

- Coverage preservation helps prevent reward hacking.

- The top model migrated 52.3% of projects to JDK 17 in the study.

- Agents still face semantic reasoning gaps at repository scale.

## Evidence

**T1** — Peer-conference arXiv paper with named authors and released benchmark.

## Source

[Victor May, Diganta Misra, Yi Luo, Anjali Sridhar, Justine Gehring, Silvio Soares Ribeiro Junior](https://arxiv.org/abs/2510.04852) · arxiv.org · 2026-04-12
