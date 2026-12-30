---
id: "instacart-built-maple-for-large-scale-llm-batch-processing"
title: "Instacart Built Maple for Large-Scale LLM Batch Processing"
author: "Paul Baranowski"
organization: "Instacart"
date: "2025-08-27"
url: "https://company.instacart.com/tech-innovation/simplifying-large-scale-llm-processing-across-instacart-with-maple"
source_type: "engineering-blog"
industries: ["retail-ecommerce"]
problem_types: ["latency-cost", "data-quality-silos", "handoff-maintainability"]
software_types: ["catalog-enrichment"]
platforms_used: []
engagement_phases: ["prototype-poc", "data-integration", "production-rollout", "handoff-maintenance"]
summary: "Instacart built Maple to run millions of LLM prompts in batch mode. Maple handles batching, file encoding, uploads, monitoring, downloads, retries, and cost tracking. Teams use it for catalog enrichment, perishable-item handling, and search ranking."
key_takeaways: ["Batch processing fits large, non-urgent LLM workloads better than real-time calls.", "A shared service removes duplicated infrastructure work across teams.", "File format choice affects cost and speed at scale.", "Retry policy must match failure cause, not use one rule for all errors."]
evidence_tier: "T2"
evidence_note: "Named first-hand engineering post from Instacart describing internal service Maple."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected real-time LLM APIs to support growing workloads. Real-time calls hit rate limits and forced throttling, so the team built a shared batch service instead."
---

## Context

Instacart built Maple to run millions of LLM prompts in batch mode. Maple handles batching, file encoding, uploads, monitoring, downloads, retries, and cost tracking. Teams use it for catalog enrichment, perishable-item handling, and search ranking.



- **Other tools mentioned:** Temporal, PyArrow, Amazon S3, Python

## What went wrong

- **Real-time LLM calls were rate-limited and forced request throttling.** — *Root cause:* Workloads required millions of calls, beyond real-time API design.
- **Teams duplicated similar batch-processing code.** — *Root cause:* No shared reusable service existed for LLM batch workflows.
- **Provider batch jobs required manual encoding, upload, monitoring, download, parsing, and retries.** — *Root cause:* Batch interface differed from real-time calls and had size limits.

## How they fixed it

- **Built Maple to accept CSV or Parquet input and a prompt, then return merged output.** — Maple automated batching, encoding, file management, retries, and cost tracking. Trade-off: Teams must use batch mode for large jobs instead of real-time calls.
- **Split large CSV files into smaller Parquet batch files stored in S3.** — Parquet compression and non-linear access reduced size and improved data access speed. Trade-off: Adds file conversion step before provider submission.
- **Used Temporal for long-running job completion and fault tolerance.** — Temporal safeguarded data integrity and guaranteed job completion despite exceptions. Trade-off: Adds workflow orchestration dependency.
- **Routed Maple through an internal AI Gateway and Cost Tracker.** — Gateway centralized provider access and logged usage and spend per job and team. Trade-off: Adds internal abstraction layer.

## Measured outcomes and stack

- **LLM cost vs real-time calls**: standard real-time calls → up to 50% saving *(first-hand)*
- **Provider batch limit**: 50,000 prompts or 200MB per batch *(first-hand)*
- **Parquet file size vs CSV**: CSV → up to 25x smaller *(first-hand)*
- **Annual process cost**: hundreds of thousands of dollars per year → thousands of dollars per year *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=Maple batch orchestration service, Instacart AI Gateway, Temporal workflow execution | enterprise=Amazon S3 storage, Cost Tracker

## Playbook steps

- Accept CSV or Parquet input plus a prompt definition.
- Split large inputs into provider-compliant batches.
- Convert batches to provider batch format and upload to storage.
- Poll job status and download results when complete.
- Match responses to inputs and merge batch results into one output file.
- Retry failed prompts, with different limits by failure type.
- **Trap / anti-pattern:** Do not use real-time APIs for millions of prompts without rate-limit planning.
- **Trap / anti-pattern:** Do not let each team rebuild batch encoding, upload, monitoring, and retry logic.
- **Trap / anti-pattern:** Do not retry refused prompts indefinitely; the provider may return the same result.
- **Trap / anti-pattern:** Do not check every image URL on first pass in large batches; overhead adds up.
- **Ask on scoping call:** How many prompts must run per job and per day?
- **Ask on scoping call:** Which failure types need retry, and what retry limit fits each?
- **Ask on scoping call:** How will cost be attributed per team and job?
- **Ask on scoping call:** Which input formats and output merge rules apply?

## Key takeaways

- Batch processing fits large, non-urgent LLM workloads better than real-time calls.

- A shared service removes duplicated infrastructure work across teams.

- File format choice affects cost and speed at scale.

- Retry policy must match failure cause, not use one rule for all errors.

## Evidence

**T2** — Named first-hand engineering post from Instacart describing internal service Maple.

## Source

[Paul Baranowski](https://company.instacart.com/tech-innovation/simplifying-large-scale-llm-processing-across-instacart-with-maple) · Instacart · 2025-08-27
