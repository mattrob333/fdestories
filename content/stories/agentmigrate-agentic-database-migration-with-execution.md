---
id: "agentmigrate-agentic-database-migration-with-execution"
title: "AgentMigrate: Agentic Database Migration with Execution-Grounded Validation"
author: "Jinze Yu"
organization: "Waseda University and AWS Generative AI Innovation Center"
date: "2026-06-26"
url: "https://dl.acm.org/doi/full/10.1145/3810991.3811630"
source_type: "research-paper"
industries: ["horizontal-enterprise"]
problem_types: ["legacy-integration", "evaluation-measurement", "hallucination-reliability", "semantic-business-logic"]
software_types: ["legacy-code-modernization"]
platforms_used: ["mcp", "postgres", "oracle", "anthropic-claude", "claude-code", "aws-bedrock"]
engagement_phases: ["prototype-poc", "data-integration", "evaluation-hardening", "production-rollout"]
summary: "Rule-based transpilers compile DML well but fail on procedural database objects. AgentMigrate uses a closed loop of translate, compile, execute, diff, and repair. The agent checks compilation, executability, and result equivalence against source baselines."
key_takeaways: ["Procedural code, not DDL or DML, blocks database migration.", "Execution-based diffing is required to verify equivalence.", "Closed-loop repair improves complex objects where single-shot methods fail."]
evidence_tier: "T2"
evidence_note: "Named author in peer-reviewed workshop proceedings with reported benchmarks."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected compilation success to signal correct migration. Compilation did not predict correctness; a rule-based converter reached 63.4% execution but only 20.7% result equivalence."
---

## Context

Rule-based transpilers compile DML well but fail on procedural database objects. AgentMigrate uses a closed loop of translate, compile, execute, diff, and repair. The agent checks compilation, executability, and result equivalence against source baselines.

- **Other tools mentioned:** SQLGlot, AWS Schema Conversion Tool, AgentMigrate, SQL-ProcBench, Oracle PL/SQL

## What went wrong

- **Rule-based tools failed on procedural constructs such as DECLARE blocks, cursors, and exception handlers.** — *Root cause:* Dialect-specific procedural syntax and business logic were not handled by transpilers.
- **LLM translation compiled but produced functionally incorrect results.** — *Root cause:* No execution-based check verified result equivalence.
- **Complex objects of 500 to 1000 lines failed under all other automated approaches.** — *Root cause:* Collection type mapping, scoping, and INOUT parameter chains caused cascading failures.

## How they fixed it

- **Used a three-level evaluation: L0 compilation, L1 executability, and L2 result equivalence.** — Execution grounding exposed errors that compilation missed. Trade-off: Requires source and target execution environments and test cases.
- **Ran a three-phase workflow: baseline capture, conversion with iterative repair, and cross-database comparison.** — Diff against source baselines drove targeted fixes. Trade-off: Adds repair cycles for syntax, type, function, schema, and logic errors.
- **Applied Oracle to PostgreSQL conversion rules for types, functions, exceptions, and package decomposition.** — Rules reduced dialect mismatches before execution testing. Trade-off: Collection type choices still varied and caused failures.

## Measured outcomes and stack

- **Rule-based compilation on procedural objects**: 99.9-100% on DML → 3.8-31.2% on procedural objects *(first-hand)*
- **Rule-based converter result equivalence**: 63.4% execution rate → 20.7% result equivalence *(first-hand)*
- **AgentMigrate L2 on SQL-ProcBench**: 20.7% rule-based → 83.8% *(first-hand)*
- **Production conversion of unconvertible objects**: 187 previously unconvertible objects → 89.5% converted *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=MCP-based database connectivity, Recursive dependency resolution | enterprise=Oracle, Aurora PostgreSQL, AWS Schema Conversion Tool

## Playbook steps

- Capture source DDL and baseline results before conversion.
- Resolve dependencies recursively and connect via MCP.
- Convert, deploy, and repair using compilation error categories.
- Execute tests on the target and diff results against source baselines.
- Repeat repair until L1 and L2 checks pass.
- **Trap / anti-pattern:** Treat compilation success as proof of functional equivalence.
- **Trap / anti-pattern:** Use single-shot LLM translation without execution tests.
- **Trap / anti-pattern:** Leave collection type mapping unspecified across approaches.
- **Ask on scoping call:** Which procedural objects remain unconvertible after rule-based tools?
- **Ask on scoping call:** Can source and target databases run the same test cases?
- **Ask on scoping call:** What numeric, NULL, and type tolerances define equivalence?

## Key takeaways

- Procedural code, not DDL or DML, blocks database migration.

- Execution-based diffing is required to verify equivalence.

- Closed-loop repair improves complex objects where single-shot methods fail.

## Evidence

**T2** — Named author in peer-reviewed workshop proceedings with reported benchmarks.

## Source

[Jinze Yu](https://dl.acm.org/doi/full/10.1145/3810991.3811630) · Waseda University and AWS Generative AI Innovation Center · 2026-06-26
