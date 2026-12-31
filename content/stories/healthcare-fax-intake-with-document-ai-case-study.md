---
id: "healthcare-fax-intake-with-document-ai-case-study"
title: "Referral fax extraction needed triage, patient grouping and code validators"
author: "Tech2AI Solutions Engineering"
organization: "Tech2AI Solutions"
date: "2026-11-08"
url: "https://tech2aisolutions.com/case-studies/healthcare-fax-intake-document-ai/"
source_type: "case-study"
industries: ["healthcare"]
problem_types: ["unstructured-documents", "hallucination-reliability", "latency-cost", "data-quality-silos"]
software_types: ["document-extraction-idp", "prior-authorization-automation"]
platforms_used: ["pymupdf", "docker"]
engagement_phases: ["data-integration", "evaluation-hardening", "production-rollout"]
summary: "A referral document AI service had to handle faxes mixing several patients, misplaced healthcare identifiers and empty vendor responses. Local page triage, patient grouping and schema validators feed a human review step."
key_takeaways: ["Classify pages with cheap local OCR before paying for vision extraction.", "Group pages by patient before extracting fields from a multi-patient fax.", "Remove leaky columns and re-validate predictive models on a time-based split."]
evidence_tier: "T3"
evidence_note: "Anonymized vendor case study written by the service provider. It reports no extraction accuracy or review time measurements."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Tech2AI Solutions placed engineers inside a US patient-access and benefits-verification provider for about a year. The resulting service turns about 4,000 faxed referrals a month into roughly 90 structured fields, each traceable to source pages, and had been in production for about three months. Staff check a pre-filled case instead of typing it.

## What went wrong

One fax could contain a programme enrolment form and clinical notes for more than one patient, in any order and with names mangled by OCR. Sending every page to a paid vision model was expensive and noisy. Language models made predictable identifier mistakes, such as putting a prescriber's NPI into the office phone field, and the extraction vendor sometimes returned nothing. A prior-authorization model also had leaky columns that had to be removed. Vendors touching patient data needed HIPAA compliance and a signed business associate agreement.

## How they fixed it

The API returns 202 Accepted at once and runs OCR in a separate process, reporting results or explicit failures by webhook. Local OCR reads the top of each low-resolution page to classify it, and only relevant pages are rendered at high resolution for extraction. Names and birth dates from page headers are clustered with fuzzy matching. A strict schema is the contract with the extraction model, and validators fix field swaps, map free text to canonical categories and trigger re-extraction when key fields are missing. Extraction vendors sit behind one schema so they can be swapped. The RandomForest prior-authorization model was re-validated on a time-based split. Requests and responses are logged, stored PDFs are deleted after 7 days, and staff review every case.

## Key takeaways

- Classify pages with cheap local OCR before paying for vision extraction.
- Group pages by patient before extracting fields from a multi-patient fax.
- Remove leaky columns and re-validate predictive models on a time-based split.

## Evidence

**T3**: Anonymized vendor case study written by the service provider. It reports no extraction accuracy or review time measurements.

## Source

[Tech2AI Solutions Engineering](https://tech2aisolutions.com/case-studies/healthcare-fax-intake-document-ai/) · Tech2AI Solutions · 2026-11-08
