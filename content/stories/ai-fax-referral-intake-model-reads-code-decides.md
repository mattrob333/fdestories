---
id: "ai-fax-referral-intake-model-reads-code-decides"
title: "AI Fax Referral Intake: Model Reads, Code Decides"
author: "Clint Johnson"
organization: "clint-johnson.com"
date: "2026-11-18"
url: "https://www.clint-johnson.com/articles/ai-fax-referral-intake-healthcare"
source_type: "engineering-blog"
industries: ["healthcare"]
problem_types: ["unstructured-documents", "hallucination-reliability", "evaluation-measurement", "security-compliance-rbac", "workflow-orchestration"]
software_types: ["document-extraction-idp", "clinical-workflow-automation", "llm-evaluation-harness"]
platforms_used: ["hl7-fhir", "snowflake", "github"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "The author proposes a five-step fax referral pipeline. An LLM proposes fields from OCR text and page images. Code checks verifiable fields and deterministic EMPI rules match patients. Staff overrides become regression fixtures for per-field evaluation."
key_takeaways: ["Let the LLM read the fax and propose fields, but code checks every verifiable field.", "Every extracted field should point to a page and bounding box from OCR.", "Track wrong-patient attachments as safety events separately from misroutes.", "Turn every staff override into a regression fixture."]
evidence_tier: "T2"
evidence_note: "Named author writes from first-hand HL7 feed experience."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected an LLM could read faxes and decide what reaches the EHR. In practice, the model proposes candidate fields but code must verify them and never let the model pick the patient chart."
---

## Context

The author proposes a five-step fax referral pipeline. An LLM proposes fields from OCR text and page images. Code checks verifiable fields and deterministic EMPI rules match patients. Staff overrides become regression fixtures for per-field evaluation.



- **Other tools mentioned:** Mirth, RabbitMQ, Google Cloud Healthcare API, eFax

## What went wrong

- **Fax pages are skewed, compressed, low-resolution, stamped, and handwritten.** — *Root cause:* Hostile inbound scan quality before model input.
- **Transmission header can be misread as referral date or office phone.** — *Root cause:* Header strip carries date, time, and sending number.
- **Model self-rated confidence is not calibrated.** — *Root cause:* LLM confidence rating from 1 to 10 gives a number, not a probability.
- **Wrong-patient attachment is a safety event distinct from misroute.** — *Root cause:* Blended accuracy hides rare high-severity chart errors.

## How to respond

- **Publish PHI-free events with only event, document_id, channel, received_at, and page_count.** — Queues, logs, replays, and dead-letter tools hold only a pointer. Trade-off: Every consumer must return to the store and pass an access check.
- **Run OCR first and keep word coordinates and per-word confidence.** — Provenance checks compare extracted fields against OCR coordinates. Trade-off: Adds an OCR layer even when a vision model is used.
- **Classify each page into referral, records, results, prior auth response, junk, or unsure.** — Prevents a prior auth response filed as records from sitting unread. Trade-off: Unsure pages route to a human instead of a default bucket.
- **Match patients through deterministic EMPI rules, not the model.** — Model extracts demographics only; matching uses DOB, name, sex, and identifier. Trade-off: Zero, multiple, or unconfirmed matches go to a human.
- **Save every staff override as a regression fixture and replay on prompt or model changes.** — A change that breaks a past override does not ship. Trade-off: Fixtures contain PHI and need a PHI-controlled test environment or de-identification.

## Measured outcomes and stack

- **Stack:** models=n/a | orchestration/RAG=OCR with word-level coordinates and confidence, page classification with abstain, candidate FHIR ServiceRequest extraction | enterprise=EHR, EMPI, encrypted document store, fax server / eFax inbox / Direct message

## Playbook steps

- Store each inbound TIFF or PDF once in an encrypted bucket with access logging.
- Publish a PHI-free event keyed on document_id.
- Deskew and clean each page, then run OCR with coordinates and confidence.
- Mask or label the transmission header strip.
- Classify each page with a constrained choice that allows unsure.
- Extract candidate FHIR ServiceRequest fields with page and bounding-box provenance.
- **Trap / anti-pattern:** Letting the LLM pick the patient chart.
- **Trap / anti-pattern:** Skipping OCR and handing only the page image to a vision model.
- **Trap / anti-pattern:** Defaulting unsure pages to records.
- **Trap / anti-pattern:** Trusting a 1 to 10 model confidence rating.
- **Trap / anti-pattern:** Blending wrong-patient attachments into a shared accuracy score.
- **Ask on scoping call:** Which channels send referrals: fax machine, eFax inbox, or Direct message?
- **Ask on scoping call:** Which page types occur: referral, records, results, prior auth response, or junk?
- **Ask on scoping call:** Which fields can code verify, such as NPI format and payer member ID?
- **Ask on scoping call:** What EMPI identifiers confirm a patient match?
- **Ask on scoping call:** Where do PHI-containing regression fixtures live?

## Key takeaways

- Let the LLM read the fax and propose fields, but code checks every verifiable field.

- Every extracted field should point to a page and bounding box from OCR.

- Track wrong-patient attachments as safety events separately from misroutes.

- Turn every staff override into a regression fixture.

## Evidence

**T2** — Named author writes from first-hand HL7 feed experience.

## Source

[Clint Johnson](https://www.clint-johnson.com/articles/ai-fax-referral-intake-healthcare) · clint-johnson.com · 2026-11-18
