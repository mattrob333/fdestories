---
id: "netflix-adds-ai-error-extraction-to-diagnose-failed"
title: "Netflix Adds AI Error Extraction to Diagnose Failed Workloads"
author: "Netflix Tech Blog"
organization: "Netflix"
date: "unknown"
url: "https://eng-atlas.dev/articles/9721"
source_type: "engineering-blog"
industries: ["media-entertainment"]
problem_types: ["hallucination-reliability", "latency-cost", "evaluation-measurement", "production-monitoring-drift"]
software_types: ["sre-incident-investigation", "llm-evaluation-harness"]
platforms_used: []
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "Netflix runs millions of data workloads. About 100,000 fail on peak days. Pensive AI adds model-based error extraction while the deterministic regex system stays in place."
key_takeaways: ["Bound the model interface to line numbers, not free-form log transcription.", "Preserve deterministic paths during gradual rollout.", "Cache by failed step attempt to cut repeated work."]
evidence_tier: "T5"
evidence_note: "Secondary summary of a Netflix Tech Blog post with observational results."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected hand-written regex rules to classify failures. About half of seven million classifications over three months landed in an unknown bucket."
---

## Context

Netflix runs millions of data workloads. About 100,000 fail on peak days. Pensive AI adds model-based error extraction while the deterministic regex system stays in place.



- **Other tools mentioned:** Maestro, Pensive

## What went wrong

- **Legacy regex rules left about half of classifications in an unknown bucket.** — *Root cause:* Hand-written rules could not cover the range of failure errors.
- **Model transcription of long stack traces risks hallucination and high output cost.** — *Root cause:* The model had to reproduce long log text directly.
- **Extraction must finish inside a 90-second timeout.** — *Root cause:* Maestro imposes a fixed deadline for the service.

## How they fixed it

- **Number log lines and ask the model only for start and end line numbers. Reconstruct the text from the service log copy.** — The approach cuts output tokens, latency, and hallucination risk. Trade-off: The service must keep its own log copy and map line numbers correctly.
- **Run parallel per-log calls with deadlines inside the 90-second timeout.** — The service meets the Maestro timeout. Trade-off: Parallel calls add coordination and deadline handling.
- **Cache on-demand debugging by failed step attempt and stream results through server-sent events and WebSocket subscriptions.** — Repeated debugging requests reuse cached results. Trade-off: Cache invalidation must match failed step attempts.
- **Roll out a parallel data model. The UI prefers AI errors and falls back to legacy values.** — Existing clients kept working during rollout. Trade-off: Two data paths must stay consistent during migration.

## Measured outcomes and stack

- **Failed workloads on peak days**: about 100,000 *(unverified)*
- **Classifications in unknown bucket**: about half of seven million classifications over three months → n/a *(unverified)*
- **Manual log exploration actions**: 321% more without Pensive AI → n/a *(unverified)*
- **Stack:** models=n/a | orchestration/RAG=Pensive AI, Maestro | enterprise=Pensive

## Playbook steps

- Keep the deterministic system in place while adding model-based extraction.
- Ask the model for line numbers, not full log text.
- Reconstruct extracted text from the service log copy.
- Run parallel per-log calls with deadlines inside the service timeout.
- Cache results by failed step attempt.
- Stream results through server-sent events and WebSocket subscriptions.
- **Trap / anti-pattern:** Treating a model demo as production readiness.
- **Trap / anti-pattern:** Having the model transcribe long stack traces directly.
- **Trap / anti-pattern:** Removing the deterministic path before the AI path proves stable.
- **Ask on scoping call:** What timeout does the calling system impose?
- **Ask on scoping call:** Can the service keep its own copy of the logs for reconstruction?
- **Ask on scoping call:** What cache key identifies a failed step attempt?
- **Ask on scoping call:** What fallback value should the UI show when AI extraction fails?

## Key takeaways

- Bound the model interface to line numbers, not free-form log transcription.

- Preserve deterministic paths during gradual rollout.

- Cache by failed step attempt to cut repeated work.

## Evidence

**T5** — Secondary summary of a Netflix Tech Blog post with observational results.

## Source

[Netflix Tech Blog](https://eng-atlas.dev/articles/9721) · Netflix · unknown
