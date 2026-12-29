---
id: "mechanically-enforced-specs-for-agentic-app-rebuilds"
title: "Mechanically-Enforced Specs for Agentic App Rebuilds"
author: "Parker Fawcett"
organization: "Independent Research"
date: "2026-10-29"
url: "https://arxiv.org/html/2608.23616"
source_type: "research-paper"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "hallucination-reliability", "model-capability-gaps", "workflow-orchestration", "handoff-maintainability"]
software_types: ["code-engineering-ai", "llm-evaluation-harness", "prompt-regression-testing"]
platforms_used: ["openai", "mcp", "github", "openai-codex", "openai-gpt-4", "anthropic-claude", "oracle"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "The report tests contract locking for AI agent app rebuilds. It finds structural mismatches fail fast when contracts lock early. Corrections show shipped hooks did not enforce rules and bypasses existed."
key_takeaways: ["Contract locking targets structural shape, not only behavior.", "Enforcement claims need bypass testing across all write paths.", "Three-level verification catches errors single-level checks miss.", "Feedback loops can regress equivalence on some scenarios."]
evidence_tier: "T2"
evidence_note: "Named independent researcher reports first-hand experiments, with later corrections to claims."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected shipped hooks to mechanically enforce untested-contract rules. The shipped hook crashed on every call and exited as a non-blocking error."
---

## Context

The report tests contract locking for AI agent app rebuilds. It finds structural mismatches fail fast when contracts lock early. Corrections show shipped hooks did not enforce rules and bypasses existed.



- **Other tools mentioned:** AgentModernize, SWE-bench+, UTBoost

## What went wrong

- **Shipped hook did not enforce untested-contracts rule.** — *Root cause:* Inline script crashed under the shell on every call.
- **Harness hooks could be bypassed.** — *Root cause:* Hooks matched Edit/Write only, not shell, Python, mv, case variants, or symlink aliases.
- **Held-out test re-runs leaked expected answers.** — *Root cause:* Failing assertion output revealed expected values.
- **Pass-rate metric rewarded rail violation over compliance in one ablation.** — *Root cause:* Enforced rep batch-built and went green while log-only rep stayed disciplined and failed held-out.

## How to respond

- **Lock interface contracts before generation.** — Correct behavior with wrong shape fails fast and legibly. Trade-off: Adds upfront capture cost, including roughly 36-minute Phase 1 capture.
- **Check claims at three levels: agent report, automated log, and actual files.** — Caught real errors, including a bug in logging code. Trade-off: Requires extra verification work.
- **Use a human-in-the-loop case-file queue via MCP elicitation.** — Provides a review mechanism without a bespoke review UI. Trade-off: No trust study was run.
- **Repair prompt wording after stall test.** — Original and control stalled 5/5 each; revision stalled 0/5. Trade-off: Requires pre-registered randomized testing.

## Measured outcomes and stack

- **Behavioral equivalence, weaker backbone**: 12.4% / 4.5% → 23.0% *(unverified)*
- **Equivalence after feedback correction, one scenario**: 75.8% → 12.1% *(unverified)*
- **Prompt stall rate**: 5/5 → 0/5 *(first-hand)*
- **Redesigned-fixture enforced rep**: 1/1 *(first-hand)*
- **Stack:** models=GPT-4o-mini, GPT-4o, GPT-5.3-codex, gpt-6-astra | orchestration/RAG=MCP elicitation, Evaluation harness hooks | enterprise=n/a

## Playbook steps

- Capture existing behavior before rebuild generation.
- Lock interface contracts before code generation.
- Verify agent reports against logs and actual files.
- Test hooks against shell, Python, mv, case, and symlink writes.
- Limit held-out test re-runs to prevent answer leakage.
- Re-run stall and discipline tests with pre-registered controls.
- **Trap / anti-pattern:** Claiming mechanical enforcement when hooks crash or exit non-blocking.
- **Trap / anti-pattern:** Matching only Edit/Write tools in enforcement hooks.
- **Trap / anti-pattern:** Trusting a single verification level.
- **Trap / anti-pattern:** Treating author-run repetitions as independent replications.
- **Trap / anti-pattern:** Using one run per condition for cost comparisons.
- **Ask on scoping call:** Which interface contracts must lock before generation?
- **Ask on scoping call:** Which write paths can bypass enforcement hooks?
- **Ask on scoping call:** How many held-out test re-runs are allowed?
- **Ask on scoping call:** What counts as independent replication?
- **Ask on scoping call:** What is the Phase 1 capture time budget?

## Key takeaways

- Contract locking targets structural shape, not only behavior.

- Enforcement claims need bypass testing across all write paths.

- Three-level verification catches errors single-level checks miss.

- Feedback loops can regress equivalence on some scenarios.

## Evidence

**T2** — Named independent researcher reports first-hand experiments, with later corrections to claims.

## Source

[Parker Fawcett](https://arxiv.org/html/2608.23616) · Independent Research · 2026-10-29
