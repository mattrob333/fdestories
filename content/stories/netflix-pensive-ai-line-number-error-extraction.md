---
id: "netflix-pensive-ai-line-number-error-extraction"
title: "Netflix Pensive AI: Line-Number Error Extraction for Failure Diagnosis"
author: "Praneeth Yenugutala, Victor Dusa, Anastasia Samoilova, Megan Ren, Justin Wei, Marcelo Mayworm"
organization: "Netflix Tech Blog"
date: "2026-10-26"
url: "https://enggist.vercel.app/post/61d83e7f-4d6d-45f4-a537-23cbb35beeb1"
source_type: "engineering-blog"
industries: ["media-entertainment"]
problem_types: ["hallucination-reliability", "latency-cost", "evaluation-measurement", "production-monitoring-drift"]
software_types: ["sre-incident-investigation", "llm-evaluation-harness"]
platforms_used: ["mcp", "slack", "braintrust"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "Netflix extended Pensive from regex and Java rules to Pensive AI. The AI path extracts error spans by returning line numbers, not full log text. Pensive reconstructs the text from its own log copy. This lowers token cost and reduces hallucination risk."
key_takeaways: ["Line-number extraction bounds cost and latency.", "Deterministic reconstruction reduces hallucination.", "Shared deadlines protect production timeouts.", "Dual-path design separates cheap triage from deep debugging."]
evidence_tier: "T2"
evidence_note: "Named Netflix authors describe first-hand system design and results."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected rules to cover known failure patterns. About half of classifications still fell into the unknown bucket. The team needed broader coverage without losing deterministic behavior."
---

## Context

Netflix extended Pensive from regex and Java rules to Pensive AI. The AI path extracts error spans by returning line numbers, not full log text. Pensive reconstructs the text from its own log copy. This lowers token cost and reduces hallucination risk.



- **Other tools mentioned:** Maestro, Titus, Spark, Trino, Druid, Pensive

## What went wrong

- **Legacy rules left about half of failures classified as unknown.** — *Root cause:* New failure modes required manual rule authoring and maintenance as engines and log formats changed.
- **Direct LLM transcription of long errors is slow and expensive.** — *Root cause:* Output token generation is much slower than input token reading.
- **AI extraction must fit Maestro post-processing timeout.** — *Root cause:* Pensive response must return within a hard 90-second timeout for a failed step attempt.

## How to respond

- **Number log lines and return only start and end line numbers.** — Pensive reconstructs displayed text from the original log, reducing hallucination and token cost. Trade-off: Model can still choose the wrong range, so extraction quality needs measurement.
- **Run per-log extraction in parallel under one shared deadline inside the 90-second limit.** — The overall request returns on time while legacy rules always run. Trade-off: Calls that miss the deadline are excluded from the result.
- **Use always-on extraction for triage and on-demand debugging for deep analysis.** — Most failed steps are never opened, so deep debugging stays limited. Trade-off: On-demand path runs only when opened, which controls cost.
- **Cache debugging responses by failed step attempt with conditional write.** — Second requests become key-value reads instead of new inference calls. Trade-off: Concurrent callers wait for the shared in-progress result.

## Measured outcomes and stack

- **AI error extraction coverage**: about half unknown → 100% *(first-hand)*
- **Legacy unknown share**: about half *(first-hand)*
- **Job-failure classifications in three months**: roughly seven million *(first-hand)*
- **Manual debug-log exploration actions**: 321% more without Pensive AI → baseline with Pensive AI *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=LLM gateway, parallel per-log extraction, shared deadline, cache by step attempt | enterprise=Maestro, Titus, Spark, Trino, Druid

## Playbook steps

- Keep legacy rules as a regression floor.
- Number log lines and ask the model for start and end integers only.
- Reconstruct error text from the original log copy.
- Run per-log calls in parallel under one shared deadline.
- Exclude late calls and merge AI results with legacy results.
- Cache on-demand debugging by step attempt.
- **Trap / anti-pattern:** Do not ask the model to repeat long stack traces token by token.
- **Trap / anti-pattern:** Do not let a late AI call break the orchestration timeout.
- **Trap / anti-pattern:** Do not rely on quality scores alone without latency tracking.
- **Trap / anti-pattern:** Do not treat the 321% comparison as causal; the source calls it observational.
- **Ask on scoping call:** What is the hard timeout for the calling orchestration system?
- **Ask on scoping call:** Which log sources must be searched in parallel?
- **Ask on scoping call:** What share of failures are currently classified as unknown?
- **Ask on scoping call:** What golden dataset exists for offline evaluation?

## Key takeaways

- Line-number extraction bounds cost and latency.

- Deterministic reconstruction reduces hallucination.

- Shared deadlines protect production timeouts.

- Dual-path design separates cheap triage from deep debugging.

## Evidence

**T2** — Named Netflix authors describe first-hand system design and results.

## Source

[Praneeth Yenugutala, Victor Dusa, Anastasia Samoilova, Megan Ren, Justin Wei, Marcelo Mayworm](https://enggist.vercel.app/post/61d83e7f-4d6d-45f4-a537-23cbb35beeb1) · Netflix Tech Blog · 2026-10-26
