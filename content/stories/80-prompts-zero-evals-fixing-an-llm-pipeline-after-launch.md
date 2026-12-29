---
id: "80-prompts-zero-evals-fixing-an-llm-pipeline-after-launch"
title: "80 prompts, zero evals: fixing an LLM pipeline after launch"
author: "Enrico Teotti"
organization: "Independent Engineering"
date: "2026-03-25"
url: "https://teotti.com/80-prompts-zero-evals-fixing-llm-pipeline-after-launch/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "data-quality-silos", "unstructured-documents", "production-monitoring-drift", "hallucination-reliability"]
software_types: ["document-extraction-idp"]
platforms_used: ["openai-gpt-4"]
engagement_phases: ["discovery-scoping", "evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "A client shipped an 80-prompt LLM pipeline to extract data from commercial real estate PDFs with no evals, audit trail, or dashboards. By month five, operators archived 70-80% of AI output. The fix focused on instrumentation, human correction audit trails, deterministic warnings, and isolated per-field prompts."
key_takeaways: ["Instrumentation revealed concentrated failures that anecdotes hid.", "Operational friction and duplicates drove many archives, not only hallucination.", "Per-field prompt isolation enables safe iteration and traceability.", "A misleading confidence signal should be removed, not tuned."]
evidence_tier: "T2"
evidence_note: "Named consultant describes first-hand post-launch work for a client."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected a better model would fix accuracy. In reality, failures were concentrated by workflow and driven by operational friction, missing deduplication, and unmeasured errors."
---

## Context

A client shipped an 80-prompt LLM pipeline to extract data from commercial real estate PDFs with no evals, audit trail, or dashboards. By month five, operators archived 70-80% of AI output. The fix focused on instrumentation, human correction audit trails, deterministic warnings, and isolated per-field prompts.



- **Other tools mentioned:** Portkey

## What went wrong

- **No evals, traceability, audit trail, or dashboards at launch.** — *Root cause:* Pipeline shipped without acceptance criteria, automated tests, or guardrails.
- **Operators archived 70-80% of AI output by month five.** — *Root cause:* Errors concentrated in specific workflows and subtypes, not uniform across pipeline.
- **Missing deduplication caused reprocessing of documents already in system.** — *Root cause:* No check before extraction for existing records.
- **Rent rolls with hundreds of rows caused hallucination or partial processing.** — *Root cause:* LLM used to parse massive tabular lists instead of a suitable tool.
- **Confidence scores did not correlate with actual errors.** — *Root cause:* Human corrections occurred at similar rates for high and low confidence outputs.
- **Human corrections were invisible and original AI values were lost.** — *Root cause:* Only updated_at differing from created_at indicated an override.

## How they fixed it

- **Added dashboards segmented by contract type, deal type, and individual attribute using rolling rank-based batches.** — Made error concentration visible and smoothed batch-to-batch swings. Trade-off: Batch sizes tuned by document volume: 100 for commercial leases, 50 for vendor SLAs.
- **Added audit trail for human corrections and annotated override reasons.** — Preserved original AI values and distinguished extraction errors from stale-source overrides.
- **Replaced failing AI QA step with deterministic warnings for high-risk cases.** — Deterministic checks caught most of what mattered with less noise. Trade-off: Operators could ignore warnings; human judgment still took precedence.
- **Removed confidence_level 0-100 score from prompts.** — Signal was misleading and operators had learned to ignore it.
- **Moved hardcoded prompts to an AI Gateway and isolated each attribute in its own call.** — Team could iterate on one field without breaking other fields and trace calls in logs.
- **Backfilled evals using a Python script and a diverse document set assembled by domain experts.** — Created a baseline where none existed and surfaced the rent roll failure mode. Trade-off: Mandate was to measure current accuracy, not change prompts.

## Measured outcomes and stack

- **AI output archived by month five**: 70-80% *(first-hand)*
- **PDF records ingested June 2025 through March 2026**: 21,000 *(first-hand)*
- **Duplicate documents discarded in October and January**: over 3,000 *(first-hand)*
- **base_rent extracted values across batches**: 10,870 across 109 batches of 100 *(first-hand)*
- **Manual team replaced**: 30 temp workers, three months each year → n/a *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=AI Gateway, Portkey | enterprise=n/a

## Playbook steps

- Measure archive and correction rates by contract type, deal type, and attribute before changing prompts.
- Use rolling batch averages sized to document volume to avoid anecdotal spikes.
- Audit every human override and preserve the original AI value.
- Replace broad AI QA with deterministic warnings for high-risk cases.
- Isolate each extracted attribute in its own prompt call via an AI Gateway.
- Build a diverse eval document set with domain experts and backfill evals without changing prompts first.
- **Trap / anti-pattern:** Shipping 80+ prompts with no evals, traceability, or dashboards.
- **Trap / anti-pattern:** Treating OCR text as ground truth for all downstream prompts.
- **Trap / anti-pattern:** Using LLM confidence scores that do not correlate with errors.
- **Trap / anti-pattern:** Using an LLM to parse rent rolls with hundreds of rows.
- **Trap / anti-pattern:** Overriding existing correct system values without surfacing them beside AI extractions.
- **Ask on scoping call:** Which contract types and subtypes drive archive rates?
- **Ask on scoping call:** What deduplication check runs before extraction?
- **Ask on scoping call:** How are human corrections audited and categorized?
- **Ask on scoping call:** Which fields need deterministic checks instead of AI QA?
- **Ask on scoping call:** Can each attribute be prompted and evaluated independently?

## Key takeaways

- Instrumentation revealed concentrated failures that anecdotes hid.

- Operational friction and duplicates drove many archives, not only hallucination.

- Per-field prompt isolation enables safe iteration and traceability.

- A misleading confidence signal should be removed, not tuned.

## Evidence

**T2** — Named consultant describes first-hand post-launch work for a client.

## Source

[Enrico Teotti](https://teotti.com/80-prompts-zero-evals-fixing-llm-pipeline-after-launch/) · Independent Engineering · 2026-03-25
