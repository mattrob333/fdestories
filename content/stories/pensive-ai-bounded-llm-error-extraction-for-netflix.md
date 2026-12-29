---
id: "pensive-ai-bounded-llm-error-extraction-for-netflix"
title: "Pensive AI: Bounded LLM Error Extraction for Netflix Workload Failures"
author: "Praneeth Yenugutala, Victor Dusa, Anastasia Samoilova, Megan Ren, Justin Wei, Marcelo Mayworm"
organization: "Netflix Technology Blog"
date: "2026-10-26"
url: "https://noise.getoto.net/2026/10/26/making-failure-diagnosis-reliable-with-pensive-ai/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["hallucination-reliability", "evaluation-measurement", "latency-cost", "production-monitoring-drift", "unstructured-documents"]
software_types: ["sre-incident-investigation", "llm-evaluation-harness"]
platforms_used: ["mcp", "slack", "braintrust"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "Netflix added Pensive AI around its deterministic Pensive failure diagnosis system. The AI path extracts error spans from logs and provides on-demand debugging guidance. The design uses line-number ranges, shared deadlines, caching, and offline evaluations to control latency, cost, and quality."
key_takeaways: ["Bounded extraction with line ranges controls cost, latency, and hallucinated log text.", "Deterministic rules and AI extraction can run together under one deadline.", "Release gates need quality and latency checks, not quality scores alone.", "Dataset-level noise detection catches boilerplate that single-example review misses."]
evidence_tier: "T2"
evidence_note: "Named Netflix authors describe first-hand system design and results."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected rules to cover known failures but found about half of classifications fell into unknown. Pensive AI expanded coverage to all failures while keeping deterministic rules for established patterns."
---

## Context

Netflix added Pensive AI around its deterministic Pensive failure diagnosis system. The AI path extracts error spans from logs and provides on-demand debugging guidance. The design uses line-number ranges, shared deadlines, caching, and offline evaluations to control latency, cost, and quality.



- **Other tools mentioned:** Titus, Spark, Trino, Druid, Maestro, Pensive

## What went wrong

- **About half of Pensive classifications fell into the unknown bucket.** — *Root cause:* Rule coverage grew only when someone recognized a new failure mode and wrote and maintained a rule.
- **Direct model transcription of long stack traces would be slow and expensive.** — *Root cause:* Producing output tokens is much slower than reading input tokens.
- **AI extraction had to return within Maestro's hard 90-second post-processing timeout.** — *Root cause:* Extraction runs in the same request as the existing Pensive classification.
- **Generic boilerplate lines could appear in many extracted errors.** — *Root cause:* A harmless status line can become distracting when it recurs across a large share of failures.

## How to respond

- **Number log lines and return only start and end line numbers. Pensive reconstructs the selected text from its own log copy.** — The model always returns two integers, which lowers cost and latency and reduces hallucinated text. Trade-off: The model can still choose the wrong range, so extraction quality needs measurement.
- **Run legacy rules and AI extraction in parallel under one shared deadline inside the Maestro timeout.** — The overall request can still return on time while merging both results. Trade-off: Per-log calls that miss the deadline are excluded from the result.
- **Use inclusion, precision, repeated-noise, and latency checks in offline evaluations and release gates.** — Prompt changes and dataset-level exclusions can be tested before merge and after promotion. Trade-off: Evaluation infrastructure must run consistently from local development through production.
- **Cache merged Pensive results and share log sources, LLM gateway, tracing, and cache between extraction and debugging paths.** — Always-on extraction and on-demand debugging reuse the same services. Trade-off: Cache and gateway behavior must be managed as shared infrastructure.

## Measured outcomes and stack

- **Legacy Pensive self-service failures**: ~50% *(first-hand)*
- **Pensive classifications in three months**: roughly seven million *(first-hand)*
- **Unknown classifications**: about half *(first-hand)*
- **AI error extraction coverage**: unknown bucket for about half → 100% of failures *(first-hand)*
- **Manual debug-log exploration actions**: 321% more without Pensive AI → baseline with Pensive AI use *(first-hand)*
- **Peak daily workload failures**: roughly 100,000 *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=LLM gateway, tracing, cache | enterprise=Maestro, Titus, Spark, Trino, Druid

## Playbook steps

- Keep deterministic rules for known patterns and add AI only for ambiguous extraction and diagnosis.
- Number log lines and have the model return start and end line numbers only.
- Reconstruct selected text from the original log copy before display.
- Run rule and AI paths in parallel under one deadline inside the caller timeout.
- Exclude late per-log calls and merge available results into one response.
- Cache merged results and share the LLM gateway, tracing, and log sources.
- **Trap / anti-pattern:** Asking a model to transcribe long stack traces token by token.
- **Trap / anti-pattern:** Judging quality without latency, because slower improvements often raise AI cost.
- **Trap / anti-pattern:** Relying only on prompt changes for boilerplate that recurs across many failures.
- **Trap / anti-pattern:** Treating the 321% comparison as causal; the source states it is observational.
- **Ask on scoping call:** What share of failures do existing rules already classify correctly?
- **Ask on scoping call:** What is the caller timeout for the diagnosis response?
- **Ask on scoping call:** Which log sources and formats must extraction handle?
- **Ask on scoping call:** What counts as a meaningful and actionable extracted error?
- **Ask on scoping call:** How will manual log exploration be measured from product telemetry?

## Key takeaways

- Bounded extraction with line ranges controls cost, latency, and hallucinated log text.

- Deterministic rules and AI extraction can run together under one deadline.

- Release gates need quality and latency checks, not quality scores alone.

- Dataset-level noise detection catches boilerplate that single-example review misses.

## Evidence

**T2** — Named Netflix authors describe first-hand system design and results.

## Source

[Praneeth Yenugutala, Victor Dusa, Anastasia Samoilova, Megan Ren, Justin Wei, Marcelo Mayworm](https://noise.getoto.net/2026/10/26/making-failure-diagnosis-reliable-with-pensive-ai/) · Netflix Technology Blog · 2026-10-26
