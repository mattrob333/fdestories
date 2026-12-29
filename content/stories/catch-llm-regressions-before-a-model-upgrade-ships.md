---
id: "catch-llm-regressions-before-a-model-upgrade-ships"
title: "Catch LLM regressions before a model upgrade ships"
author: "Lukas Babaliauskas"
organization: "evalshift.dev"
date: "2026-10-12"
url: "https://www.evalshift.dev/blog/llm-regression-testing-model-upgrade"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "model-capability-gaps", "latency-cost"]
software_types: ["llm-evaluation-harness", "prompt-regression-testing", "agentic-workflow"]
platforms_used: ["anthropic-claude", "openai-gpt-4", "oracle"]
engagement_phases: ["discovery-scoping", "evaluation-hardening", "production-rollout"]
summary: "The author replayed production inputs through Sonnet 5 and Sonnet 5.5. Deterministic checks caught silent changes in tool calls, arguments, enums, and JSON format. The team compared pass rates per route and gated the diff in CI."
key_takeaways: ["Most model-upgrade regressions are silent and structured, not obvious in prose.", "Deterministic checks catch tool, argument, enum, and format changes.", "Per-route diffs in CI surface changes a single average hides.", "Production logs make a better golden set than invented prompts."]
evidence_tier: "T2"
evidence_note: "Named author reports first-hand upgrade failures from a three-route agent."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected output quality to stay stable after a model upgrade. Instead, valid-looking output changed tool arguments, enum values, and classifications underneath."
---

## Context

The author replayed production inputs through Sonnet 5 and Sonnet 5.5. Deterministic checks caught silent changes in tool calls, arguments, enums, and JSON format. The team compared pass rates per route and gated the diff in CI.



- **Other tools mentioned:** EvalShift

## What went wrong

- **Tool argument drift changed a resolved date to the literal string today.** — *Root cause:* Candidate model ignored the prompt rule to resolve relative dates.
- **Priority dropped from urgent to high while JSON stayed schema-valid.** — *Root cause:* Schema validation does not check enum value against baseline.
- **Embedding similarity and an LLM judge missed the priority downgrade.** — *Root cause:* Semantic similarity scored the regressed output as close to baseline.
- **Baseline model disagreed with itself on replay.** — *Root cause:* Non-deterministic model output between capture and replay.

## How to respond

- **Build a golden set of 100 to 300 production turns, stratified by route, with PII stripped.** — Real user inputs exposed cases the author could not invent in a playground. Trade-off: Requires production logging and manual review before freezing.
- **Use deterministic checks first: tool set, argument regex, enum field equality, strict JSON parse.** — Every regression in the table was caught by a check that runs in microseconds. Trade-off: Checks do not judge free-text quality.
- **Compare pass rates per route and per check, with several samples per case.** — Per-route reporting showed latency and cost moves a single average would hide. Trade-off: More replay cost than a single average.
- **Gate the baseline vs candidate diff in CI on the model-string change and decide each drop by hand.** — Prevents the model from silently deciding whether a change is acceptable. Trade-off: Requires human review for every drop.

## Measured outcomes and stack

- **GPT-4 prime-number identification accuracy, March to June 2023**: 84.0% → 51.1% *(independent)*
- **Converter latency after upgrade**: +47% *(first-hand)*
- **Triage speed and cost after upgrade**: 32% faster, 27% cheaper *(first-hand)*
- **Embedding similarity for priority downgrade**: 0.95 *(first-hand)*
- **Baseline self-disagreement on replay**: 1 of 9 tickets *(first-hand)*
- **Stack:** models=Sonnet 5, Sonnet 5.5 | orchestration/RAG=Deterministic assertions, Baseline vs candidate diff in CI | enterprise=n/a

## Playbook steps

- Log one line per model turn with route, input, output, tools called, and arguments.
- Sample 100 to 300 production turns, stratified by route, strip PII, drop repeats, tag edge cases.
- Write expectations from production behavior and freeze the golden set.
- Write deterministic baseline and contract checks before any LLM judge.
- Replay the golden set through baseline and candidate models.
- Compare pass rates per route and per check, using several samples per case.
- **Trap / anti-pattern:** Rely on schema validation alone; it passes wrong enum values.
- **Trap / anti-pattern:** Use one average pass rate; it hides per-route regressions.
- **Trap / anti-pattern:** Use embedding similarity or an LLM judge as the gate for structured fields.
- **Trap / anti-pattern:** Build test cases from memory instead of production logs.
- **Trap / anti-pattern:** Edit golden cases while comparing models.
- **Ask on scoping call:** Which routes and enum fields must match production exactly?
- **Ask on scoping call:** Which tool arguments have a required shape?
- **Ask on scoping call:** How many production turns are available per route?
- **Ask on scoping call:** Who decides whether a pass-rate drop is acceptable?

## Key takeaways

- Most model-upgrade regressions are silent and structured, not obvious in prose.

- Deterministic checks catch tool, argument, enum, and format changes.

- Per-route diffs in CI surface changes a single average hides.

- Production logs make a better golden set than invented prompts.

## Evidence

**T2** — Named author reports first-hand upgrade failures from a three-route agent.

## Source

[Lukas Babaliauskas](https://www.evalshift.dev/blog/llm-regression-testing-model-upgrade) · evalshift.dev · 2026-10-12
