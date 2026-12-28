---
id: "voidgap-hamburg-customs-documents"
title: "A customs extraction pilot started with 350 documents"
author: "Voidgap"
organization: "Voidgap"
date: "unknown"
url: "https://www.voidgap.com/case-studies/customs-documents"
source_type: "case-study"
industries: ["logistics-supply-chain"]
problem_types: ["unstructured-documents", "security-compliance-rbac", "evaluation-measurement", "data-quality-silos"]
software_types: ["customs-document-processing", "document-extraction-idp"]
platforms_used: []
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "production-rollout", "handoff-maintenance"]
summary: "Voidgap describes checking customs documents before a short build. Its figures are illustrative. A demo on a few clean forms gives little evidence about difficult layouts."
key_takeaways: ["Label a representative set before tuning and reserve unseen documents for the final check.", "Report accuracy by field and layout."]
evidence_tier: "T4"
evidence_note: "Voidgap labels the Hamburg example a sample case. Its figures illustrate the process."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Voidgap's case-study page (2025) describes a build for an unnamed Hamburg freight forwarder: scans in five formats, the same fields keyed into three systems. The process was deliberately floor-first — a one-day workshop on the dispatch floor, three document types first, a one-week scope/evals phase, three weeks of build, half a week of secure/comply, then one week of handover. The site's own navigation marks this as a 'sample case' and the results block says 'Sample figures.'

## What went wrong

- **Five formats, three systems, same fields.** Bills of lading, invoices and customs declarations arrived as scans in five formats and were keyed into three systems.
- **Extraction without validation is a liability.** The build validates extraction against master data and escalates 'whenever in doubt' rather than posting low-confidence fields.
- **Supplier mail is an attack surface.** The secure phase treats supplier mail as untrusted input — the prompt-injection boundary for document pipelines.

## How to respond

- **Eval before build.** A 350-real-document eval set with fields checked by the team preceded the three-week build; the stack is Document AI / LLM extraction / Python / TMS API / eval harness.
- **Guardrails stated as policy.** Every field traceable to its source, low-confidence fields always escalate, data stays in the EU.
- **Handover, not dependency.** The dispatch team owns the exception queue after handover.

## Playbook steps

1. Start on the dispatch floor with three document types and a real-document eval set before writing extraction code.
2. Treat inbound supplier mail/scans as untrusted input at the pipeline boundary — validate against master data and escalate on doubt.
3. Hand the exception queue to the operations team in the handover plan; if they don't own it, the system is a demo.
4. Label sample/illustrative figures as such — do not quote them as audited outcomes.

## Key takeaways

- The headline results (92% straight-through, keying 25 → 3 minutes per shipment, field error 4% → 0.6%) are explicitly marked 'Sample figures' on the source page and the case is flagged 'sample case' in site navigation — these are illustrative vendor figures.
- The process is the transferable evidence: dispatch-floor workshop, three document types, 350-real-document eval set, 30-field extraction, master-data validation, EU data residency, 5.5 weeks kick-off to handover.
- Supplier mail is treated as untrusted input in the secure/comply phase, and every extracted field must be traceable to its source — the two controls that make document AI safe to connect to a TMS/customs system.
- The exception queue is handed to the dispatch team, not retained by the builder.

## Evidence

**T4** — Voidgap labels the Hamburg example a sample case. Its figures illustrate the process.

## Source

[Voidgap](https://www.voidgap.com/case-studies/customs-documents) · Voidgap
