---
id: "litecycle-phimex-customs-processor"
title: "How Phimex checks a customs field against the original"
author: "LiteCycle (with Softpak)"
organization: "LiteCycle / Phimex Douane Expediteurs"
date: "2026-10-25"
url: "https://litecycle.ai/en/cases/phimex/"
source_type: "case-study"
industries: ["logistics-supply-chain"]
problem_types: ["unstructured-documents", "data-quality-silos", "evaluation-measurement", "workflow-orchestration"]
software_types: ["customs-document-processing", "document-extraction-idp"]
platforms_used: ["softpak"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening", "production-rollout"]
summary: "LiteCycle describes a document processor for customs staff at Phimex. A single confidence score cannot tell a specialist which declaration field needs attention."
key_takeaways: ["Attach a source location and confidence value to each proposed field.", "Open a flagged field and verify that the correct page appears."]
evidence_tier: "T3"
evidence_note: "LiteCycle quotes Phimex management. The reported speedup concerns customs document preparation."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

LiteCycle's case study (published October 25, 2026 per search metadata) for Phimex Douane Expediteurs, an independent customs broker in Waddinxveen, the Netherlands. The pilot mapped seven real shipments (single invoice/one container through shared containers, air freight and files with dozens of invoices); validation focused on the most common case, sea freight with one, two or five containers. Managing Director Amanda Boin is quoted. The bar — at least 90% of critical fields processed correctly — was set upfront before the go/no-go into phase 2.

## What went wrong

- **Every file started with retyping.** Parties, delivery terms, weights, container numbers, seals and commodity codes were retyped from digital or scanned documents, sometimes all in one PDF, each supplier with its own layout; a five-container shipment meant five declarations.
- **Customs logic, not reading, is the hard part.** Which EU commodity code applies, which supporting documents belong to which product, and how a shipment splits across containers must be right before the declaration can be filed.
- **Errors block declarations.** A single file took 10-15 minutes, and any error could block the declaration.

## How they fixed it

- **AI does the typing, the specialist decides.** Extraction carries a confidence score and source (file, page, location) per field; doubtful cases are flagged; the file is sent to Softpak in one click once approved.
- **Build the shipment as one file** with an item and a declaration per container, recognizing and separating documents even when they are in a single scan.
- **Corrections feed back** so processing keeps getting better for Phimex's suppliers, layouts and exceptions.

## Playbook steps

1. Pilot on seven real shipments spanning the shape of the work (one container to shared containers and multi-invoice files), and validate on the most common case first.
2. Set the critical-field accuracy bar (90% here) before the go/no-go, and show provenance per field so a specialist can check rather than retype.
3. Keep a human approval step between extraction and the system of record (Softpak); automation removes typing, not accountability.
4. Feed corrections back into the pipeline — the value compounds only if the broker's layout knowledge accumulates.

## Key takeaways

- Reported outcome (vendor/client case study): 10-15 minutes to 2-5 minutes per file (-70%), 300+ files per month through the processor, live within three months of kick-off; remaining time goes mostly to checking extracted data.
- The pilot mapped seven real shipments deliberately spanning the shape of the work, and the acceptance bar was set upfront: at least 90% of critical fields processed correctly.
- Each extracted field carries a confidence score and its source (file, page, location), and doubtful cases — e.g., a supplier commodity code that doesn't match the correct EU code — are flagged for the specialist.
- The division of labour is explicit: AI takes over retyping, the customs specialist checks and decides what goes into Softpak.

## Evidence

**T3** — LiteCycle quotes Phimex management. The reported speedup concerns customs document preparation.

## Source

[LiteCycle (with Softpak)](https://litecycle.ai/en/cases/phimex/) · LiteCycle / Phimex Douane Expediteurs · 2026-10-25
