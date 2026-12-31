---
id: "netflix-pensive-ai-adds-bounded-llm-extraction"
title: "Netflix Pensive AI Adds Bounded LLM Extraction to Deterministic Failure Diagnosis"
author: "Praneeth Yenugutala, Victor Dusa, Anastasia Samoilova, Megan Ren, Justin Wei, Marcelo Mayworm"
organization: "Netflix"
date: "2026-10-26"
url: "https://netflixtechblog.com/making-failure-diagnosis-reliable-with-pensive-ai-6b0811a1c015"
source_type: "engineering-blog"
industries: ["media-entertainment"]
problem_types: ["unstructured-documents", "evaluation-measurement", "latency-cost", "production-monitoring-drift", "hallucination-reliability"]
software_types: ["sre-incident-investigation", "llm-evaluation-harness"]
platforms_used: ["mcp", "slack", "braintrust"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "Netflix runs millions of data and ML workloads, with about 100,000 failing on peak days. It added Pensive AI around deterministic Pensive rules to extract error spans by line number and offer on-demand debugging, aiming to expand coverage without losing deterministic behavior, latency control, or evaluation."
key_takeaways: ["Bounded extraction expands coverage while preserving deterministic paths.", "Line-range output controls cost and latency for long logs.", "Dual data models enable gradual rollout without breaking clients.", "Evaluation must include inclusion, precision, noise, and latency."]
evidence_tier: "T2"
evidence_note: "Named Netflix authors describe first-hand system design and results."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected rules to scale as new failure modes appeared. In practice, about half of classifications fell into the unknown bucket over three months."
---

## Context

Netflix runs millions of data and ML workloads, with about 100,000 failing on peak days. It added Pensive AI around deterministic Pensive rules to extract error spans by line number and offer on-demand debugging, aiming to expand coverage without losing deterministic behavior, latency control, or evaluation.



- **Other tools mentioned:** Titus, Spark, Trino, Druid, Maestro, Pensive, Data Portal, Genie

## What went wrong

- **Legacy rules missed many failure modes.** — *Root cause:* Each rule captured one log shape and required manual authoring and maintenance.
- **Direct LLM transcription of long errors was slow and expensive.** — *Root cause:* Output token generation is slower than input reading.
- **Changing the legacy error field would break existing clients.** — *Root cause:* Legacy model used one flattened error string while AI extraction returns a list per log source.

## How they fixed it

- **Number log lines and return only start and end line numbers.** — The model returns two integers regardless of span length, reducing cost and latency. Trade-off: Pensive must reconstruct selected text from its own log copy.
- **Run always-on extraction and on-demand debugging as separate paths.** — Extraction gives a fast first look for every failure; debugging goes deeper only when needed, caches results by failed step attempt, and streams output through server-sent events and WebSocket subscriptions. Trade-off: On-demand debugging has slightly higher latency and cost and requires cache invalidation tied to failed step attempts.
- **Introduce a new data model beside the legacy model and produce both.** — Data Portal prefers AI errors and falls back to legacy values, allowing gradual rollout. Trade-off: Dual production during rollout adds complexity.
- **Use shared deadline, per-log exclusion on timeout, and four evaluation signals.** — Parallel per-log calls finish inside Maestro's 90-second caller timeout while quality, noise, and latency are measured. Trade-off: Timed-out per-log calls are excluded from results.

## Measured outcomes and stack

- **Legacy Pensive self-service share**: ~50% *(first-hand)*
- **Unknown classifications in three months**: roughly seven million job-failure classifications → about half unknown *(first-hand)*
- **AI error extraction coverage**: legacy unknown failures → 100% *(first-hand)*
- **Manual debug-log exploration without Pensive AI**: attempts where someone used Pensive AI → 321% more actions *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=LLM gateway, shared cache, tracing | enterprise=Titus, Spark, Trino, Druid, Maestro, Data Portal

## Playbook steps

- Keep deterministic rules for known patterns.
- Add bounded LLM extraction that returns line ranges, not transcribed text.
- Share log sources, LLM gateway, tracing, and cache across extraction and debugging.
- Set one deadline inside the caller timeout and exclude late per-log calls.
- Ship a new data model beside the legacy model with fallback in the UI.
- Measure inclusion, precision, repeated noise, and latency before release.
- **Trap / anti-pattern:** Do not ask the model to repeat long stack traces token by token.
- **Trap / anti-pattern:** Do not change a legacy error field in place when clients depend on it.
- **Trap / anti-pattern:** Do not judge quality without latency and repeated-noise checks.
- **Trap / anti-pattern:** Do not treat the 321% comparison as causal; the source calls it observational.
- **Ask on scoping call:** Which failure modes already have precise deterministic rules?
- **Ask on scoping call:** What is the caller timeout for extraction?
- **Ask on scoping call:** Which clients consume the legacy flattened error field?
- **Ask on scoping call:** What telemetry proves manual log exploration decreased?

## Key takeaways

- Bounded extraction expands coverage while preserving deterministic paths.

- Line-range output controls cost and latency for long logs.

- Dual data models enable gradual rollout without breaking clients.

- Evaluation must include inclusion, precision, noise, and latency.

## Evidence

**T2** — Named Netflix authors describe first-hand system design and results.

## Source

[Praneeth Yenugutala, Victor Dusa, Anastasia Samoilova, Megan Ren, Justin Wei, Marcelo Mayworm](https://netflixtechblog.com/making-failure-diagnosis-reliable-with-pensive-ai-6b0811a1c015) · Netflix · 2026-10-26
