---
id: "cdp-language-model-quality-review-of-executed"
title: "CDP: Language-model quality review of executed pharmaceutical batch records"
author: "Peter Delgado"
organization: "Enveda"
date: "2026-10-27"
url: "https://enveda.com/cmc-document-processor/"
source_type: "engineering-blog"
industries: ["life-sciences"]
problem_types: ["hallucination-reliability", "unstructured-documents", "evaluation-measurement", "security-compliance-rbac", "latency-cost"]
software_types: ["document-extraction-idp"]
platforms_used: ["anthropic-claude"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "Enveda built CDP to quality-check executed batch records against master batch records and reference documents. CDP sends consecutive page batches to Claude models and adds advisory comments beside source files. Human reviewers make final decisions. CDP never writes to the system of record."
key_takeaways: ["Page-batch coverage and unevaluated-page notices address long-document gaps.", "A read-only orchestration boundary preserves GMP source integrity.", "Advisory comments plus human decisions keep accountability with reviewers."]
evidence_tier: "T4"
evidence_note: "Vendor self-report from Enveda authors describing their own system and evaluation."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected language models to struggle with long, handwritten, scanned records and unsupported statements. In testing, CDP raised all 11 human actionable issues and added 7 more, with no comment citing absent content."
---

## Context

Enveda built CDP to quality-check executed batch records against master batch records and reference documents. CDP sends consecutive page batches to Claude models and adds advisory comments beside source files. Human reviewers make final decisions. CDP never writes to the system of record.

## What went wrong

- **Models hallucinate and accuracy falls on long inputs.** — *Root cause:* Long scanned, handwritten, multi-language records with corrections, printouts, and charts require cross-document checks and arithmetic.
- **Reviewers must account for every page and only report supported content.** — *Root cause:* Split-document reading can hide unread sections while output looks complete.
- **CDP must not alter regulated source documents.** — *Root cause:* GMP compliance requires source validity and human final approval.

## How they fixed it

- **Send the whole record in batches of consecutive pages so no page is skipped.** — Testing recorded no missed human actionable comment. Trade-off: Requires explicit notice for any page the model did not evaluate.
- **Use an isolated orchestration app as the only link between the content platform and Claude.** — No write path exists from the AI model to the system of record. Trade-off: Adds a control boundary and read-only working-copy handling.
- **Present findings as advisory comments beside files with human final approval.** — Source documents stay unaltered and reviewers decide actionability. Trade-off: Human review remains required before batch disposition.
- **Score human and CDP comments with one adjudicator and a second confirmer.** — Applied the same actionable standard to every reviewer. Trade-off: Adds evaluation overhead.

## Measured outcomes and stack

- **Human actionable issues detected**: 11 distinct actionable issues → CDP raised every one of the 11 *(vendor-claimed)*
- **Additional actionable comments from single CDP runs**: 0 from human reviewers → 7 actionable comments *(vendor-claimed)*
- **Review time with CDP comments presented in advance**: Unaided manual review → 9.4-fold less time *(vendor-claimed)*
- **Non-actionable comment share**: 82% human reviewers → 79% CDP *(vendor-claimed)*
- **Test corpus size**: 1,061 scanned pages across four executed batch records *(vendor-claimed)*
- **Stack:** models=Claude Opus 4.7, Anthropic Claude models | orchestration/RAG=Isolated cloud orchestration application, Consecutive page-batch processing, Read-only working copies with references | enterprise=Validated cloud content-management platform / ECM system of record

## Playbook steps

- Retrieve the master batch record and associated reference documents for each executed record.
- Send consecutive page batches to the model so no page is skipped.
- Flag any page the model did not evaluate.
- Add advisory comments beside the file without modifying the source.
- Require human reviewers to decide if each comment is actionable.
- Score human and AI comments under one adjudication standard.
- **Trap / anti-pattern:** Do not let the model write directly to the system of record.
- **Trap / anti-pattern:** Do not treat split-document output as complete without page coverage evidence.
- **Trap / anti-pattern:** Do not remove final human approval for regulated batch disposition.
- **Ask on scoping call:** Which master batch record and reference documents govern each executed record?
- **Ask on scoping call:** How will unread or unevaluated pages be flagged?
- **Ask on scoping call:** Who adjudicates actionable versus non-actionable comments?
- **Ask on scoping call:** How will source documents remain unaltered in the ECM?

## Key takeaways

- Page-batch coverage and unevaluated-page notices address long-document gaps.

- A read-only orchestration boundary preserves GMP source integrity.

- Advisory comments plus human decisions keep accountability with reviewers.

## Evidence

**T4** — Vendor self-report from Enveda authors describing their own system and evaluation.

## Source

[Peter Delgado](https://enveda.com/cmc-document-processor/) · Enveda · 2026-10-27
