---
id: "ferryman-verified-oracle-pl-sql-to-postgresql-translation"
title: "Ferryman: Verified Oracle PL/SQL to PostgreSQL Translation with Claude"
author: "Michael Tokar, CISSP"
organization: "Independent Engineering"
date: "2026-09-02"
url: "https://www.linkedin.com/posts/michael-tokar-cissp-9ba678172_github-miketokarferryman-activity-7500909457367822336-iwR9"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["legacy-code-modernization", "hallucination-reliability", "evaluation-measurement"]
software_types: ["legacy-code-modernization", "llm-evaluation-harness"]
platforms_used: ["anthropic-claude", "postgres", "oracle"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "The author built Ferryman to translate Oracle PL/SQL stored procedures to PostgreSQL. The system ran each translation against real Oracle and PostgreSQL containers. It diffed result sets, OUT parameters, table changes, and exceptions before it accepted a result."
key_takeaways: ["Verification harness quality determines trust in AI-generated code.", "Most escalations in this run came from harness bugs, not translations.", "Real database execution exposed errors code review would miss."]
evidence_tier: "T2"
evidence_note: "Named author reports first-hand build and measured run results."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The author expected translation errors to dominate failures. Instead, 71% of escalations traced to bugs in the verification harness, not the translation."
---

## Context

The author built Ferryman to translate Oracle PL/SQL stored procedures to PostgreSQL. The system ran each translation against real Oracle and PostgreSQL containers. It diffed result sets, OUT parameters, table changes, and exceptions before it accepted a result.

## What went wrong

- **LLM translations compiled and looked plausible but were subtly wrong.** — *Root cause:* Exception codes, NULL behavior, and clock handling differ between Oracle and PostgreSQL.
- **Escalations were misattributed to translation failures.** — *Root cause:* The differ did not yet map equivalent exceptions across both engines.

## How they fixed it

- **Ran every procedure against real Oracle and PostgreSQL containers with the same adversarial inputs.** — It captured observable effects and required byte-identical results. Trade-off: Higher cost and runtime than mocked tests.
- **Fixed harness bugs and added a regression test for each fix.** — It separated harness faults from real translation faults. Trade-off: Required manual review of evidence behind all 24 escalations.
- **Used a bounded, cost-capped repair loop before human escalation.** — Correct rate rose from first pass to after repair. Trade-off: Some procedures still escalated to a human.

## Measured outcomes and stack

- **Correct on first pass**: 19.4% *(first-hand)*
- **Correct after repair loop**: 19.4% → 61.3% *(first-hand)*
- **Escalated to human**: 38.7% *(first-hand)*
- **Cost and time for 62-procedure run**: $4.13 and 26.7 minutes *(first-hand)*
- **Escalations caused by harness bugs**: 17 of 24 (71%) *(first-hand)*
- **Stack:** models=Claude | orchestration/RAG=Bounded, cost-capped repair loop, Differential verification harness | enterprise=Oracle, PostgreSQL

## Playbook steps

- Define rules before code: never mock databases, never weaken a failing test.
- Run translations against real source and target database containers.
- Use identical adversarial inputs: NULLs, empty strings, Unicode, boundary dates.
- Diff result sets, OUT params, row-level table deltas, and raised exceptions.
- Apply a bounded, cost-capped repair loop.
- Escalate non-identical results to a human.
- **Trap / anti-pattern:** Trusting plausible, compiling LLM output without execution tests.
- **Trap / anti-pattern:** Fixing the differ just to make one procedure pass.
- **Trap / anti-pattern:** Assuming every failure is a translation bug.
- **Ask on scoping call:** Which observable effects must match byte-for-byte?
- **Ask on scoping call:** How will equivalent exceptions map across engines?
- **Ask on scoping call:** What repair-loop cost and iteration caps apply?
- **Ask on scoping call:** Who reviews escalations and their evidence?

## Key takeaways

- Verification harness quality determines trust in AI-generated code.

- Most escalations in this run came from harness bugs, not translations.

- Real database execution exposed errors code review would miss.

## Evidence

**T2** — Named author reports first-hand build and measured run results.

## Source

[Michael Tokar, CISSP](https://www.linkedin.com/posts/michael-tokar-cissp-9ba678172_github-miketokarferryman-activity-7500909457367822336-iwR9) · Independent Engineering · 2026-09-02
