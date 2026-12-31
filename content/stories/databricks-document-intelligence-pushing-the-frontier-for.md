---
id: "databricks-document-intelligence-pushing-the-frontier-for"
title: "Handling long documents and large outputs in Databricks document extraction"
author: "Jane Zhang, Arnav Singhvi, Ivan Zhou, Archika Dogra, Matthew Ding, Nihit Desai"
organization: "Databricks"
date: "2026-08-18"
url: "https://www.databricks.com/blog/databricks-document-intelligence-pushing-frontier-complex-document-extraction"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["unstructured-documents", "model-capability-gaps", "latency-cost"]
software_types: ["document-extraction-idp", "agentic-workflow"]
platforms_used: ["databricks-lakehouse"]
engagement_phases: ["data-integration", "evaluation-hardening", "production-rollout"]
summary: "In a vendor product announcement for Precision Mode, Databricks describes extraction failures on cross-page references, long outputs, and reasoning-heavy schemas, pairing fine-tuned extraction models with a decomposition harness and self-reported benchmarks."
key_takeaways: ["Test extraction on the longest documents and largest outputs, where truncation appears.", "Decompose large jobs, keep intermediate results and reconcile into one schema.", "Benchmark against chunk-and-merge as well as single model calls."]
evidence_tier: "T4"
evidence_note: "A vendor product announcement with self-reported benchmarks on about 9,000 documents. Ten of the benchmark datasets are internal."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Databricks Document Intelligence turns unstructured documents into structured data for production pipelines. Databricks names customers such as Panasonic, EY-Parthenon and Intercontinental Exchange. Working with customers, the team identified extraction problems where single model or rules-based solutions fell short.

## What went wrong

Clauses far apart in a long lease or agreement were not resolved against each other. Invoices and bills of lading with thousands of line items had fields dropped or truncated. Reasoning-heavy schemas applied logic inconsistently. In chunk-and-merge baselines on long documents, the team observed chunk timeouts, truncated outputs and incomplete final merges that did not match the requested schema.

## How they fixed it

The team trained custom extraction models on benchmarks built from difficult customer workloads and wrapped them in an agent harness that semantically decomposes large jobs, runs subtasks in parallel, preserves intermediate results and reconciles them into one structured output. This shipped as Precision Mode in the ai_extract function and the Information Extraction UI. Across its benchmarks Databricks reports 94.7% accuracy, seven points above the strongest chunk-and-merge baseline it tested.

## Key takeaways

- Test extraction on the longest documents and largest outputs, where truncation appears.
- Decompose large jobs, keep intermediate results and reconcile into one schema.
- Benchmark against chunk-and-merge as well as single model calls.

## Evidence

**T4** — A vendor product announcement with self-reported benchmarks on about 9,000 documents. Ten of the benchmark datasets are internal.

## Source

[Jane Zhang, Arnav Singhvi, Ivan Zhou, Archika Dogra, Matthew Ding, Nihit Desai](https://www.databricks.com/blog/databricks-document-intelligence-pushing-frontier-complex-document-extraction) · Databricks · 2026-08-18
