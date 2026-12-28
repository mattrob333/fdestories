---
id: "new-mexico-medicaid-idp"
title: "New Mexico shortened the queue for paper Medicaid claims"
author: "Center for Civic Futures"
organization: "Center for Civic Futures"
date: "unknown"
url: "https://ai-hub.centerforcivicfutures.org/pilot/new-mexico-intelligent-document-processing-for-medicaid-claims"
source_type: "case-study"
industries: ["defense-gov", "healthcare"]
problem_types: ["unstructured-documents", "data-quality-silos", "evaluation-measurement", "legacy-integration"]
software_types: ["benefits-claims-processing", "document-extraction-idp"]
platforms_used: ["aws-textract", "aws-bedrock"]
engagement_phases: ["discovery-scoping", "data-integration", "evaluation-hardening", "production-rollout"]
summary: "A civic technology case study reports a reduction from over 30 days to two days. Staff had to read and enter information from a backlog of paper forms."
key_takeaways: ["Extract fields from scans and send low-confidence values to people for review.", "Compare the entered values with a sample of original forms."]
evidence_tier: "T5"
evidence_note: "The Center for Civic Futures describes an 85% confidence cutoff for New Mexico’s paper claims. The cutoff belongs to that workflow."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

The Center for Civic Futures AI Knowledge Hub pilot page (year added 2026, status 'Deployed' as of Spring 2026) describes the mailroom as a bottleneck for the agency's entire modernization effort: sorting incoming paperwork required claims expertise just to triage forms into baskets. The system scans the claim, extracts key information, and assigns a confidence score; high-confidence claims are packaged as JSON and sent through the integration platform into the claims system as if electronically submitted, while low-confidence claims get human correction before the automated path. The system also checks business rules and automatically triggers 'return to provider' notices when something is missing.

## What went wrong

- **Paper triage required claims expertise.** Sorting incoming paperwork meant stacking paper into baskets by form type before any processing could start.
- **Form-specific business rules.** Each form type (CMS-1500, UB-04, dental) carries over 100 business rules about where information goes and what triggers review.
- **Manual handling hid a modernization blocker.** Most Medicaid claims were electronic, but the 170,000-claim paper mailroom still produced 30+ day turnaround.

## How they fixed it

- **OCR + LLM classification.** Amazon Textract converts scanned images to text and reports per-field confidence; Amazon Bedrock helps determine which form, whether attachments exist, and formatting idiosyncrasies.
- **Confidence gate at 85%.** At or above 85%, the claim goes directly into the claims system in structured JSON; below, a person reviews flagged fields, confirms or corrects, then sends it on the automated path.
- **Shared-service build.** Infrastructure built as a shared service, so other HCA divisions now use it for different workflows.

## Playbook steps

1. Gate automation on per-document confidence with a human correction path, not on average accuracy — the 85% threshold is the control, not a model property.
2. Package accepted claims in the claims system's own format so the automated path is indistinguishable from electronic submission downstream.
3. Build the intake as a shared service from the start if sister divisions have the same paper problem.
4. Track automation rate over time (60% → 67% in five months here) — early wins are the easy forms; expect the long tail to move slowly.

## Key takeaways

- Reported (Center for Civic Futures summary of the state deployment): processing time dropped from 30+ days to 2 days; automation rose from 60% at launch to 67% within five months (as of September 2026).
- The control is an 85% confidence threshold: claims scoring 85% or higher go directly into the claims system; anything below is flagged for staff review and correction before proceeding.
- The stack is Amazon Textract (OCR with per-field confidence) plus Amazon Bedrock (form/attachment/format interpretation), over three federal form types each with over 100 business rules.
- The infrastructure was built as a shared service and other Health Care Authority divisions now use it for different workflows; a three-person maintenance team handles bugs and tweaks.

## Evidence

**T5** — The Center for Civic Futures describes an 85% confidence cutoff for New Mexico’s paper claims. The cutoff belongs to that workflow.

## Source

[Center for Civic Futures](https://ai-hub.centerforcivicfutures.org/pilot/new-mexico-intelligent-document-processing-for-medicaid-claims) · Center for Civic Futures · unknown
