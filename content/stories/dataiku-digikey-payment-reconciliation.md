---
id: "dataiku-digikey-payment-reconciliation"
title: "Why DigiKey tracked approval separately from extraction"
author: "Julia Berman (reporting Travis Charon, Senior Manager of Data Science & AI, DigiKey, Dataiku Summit San Francisco)"
organization: "Dataiku / DigiKey"
date: "2026-03-03"
url: "https://dataiku.com/blog/digikey"
source_type: "case-study"
industries: ["manufacturing", "horizontal-enterprise"]
problem_types: ["data-quality-silos", "evaluation-measurement", "workflow-orchestration", "user-adoption-change-mgmt"]
software_types: ["payment-reconciliation", "document-extraction-idp", "agentic-workflow"]
platforms_used: ["dataiku"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "production-rollout", "adoption-training"]
summary: "Dataiku reports AI assistance on 92% of DigiKey receipts and automatic approval on 62%. Reading a receipt still leaves exceptions that staff need to resolve."
key_takeaways: ["Track each receipt from extraction to final approval and classify every manual intervention.", "Publish separate rates for assisted and fully automated work."]
evidence_tier: "T3"
evidence_note: "Dataiku summarizes a DigiKey presentation. The two percentages refer to different steps in payment processing."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

DigiKey, a global electronic-components distributor, processes hundreds of thousands of electronic payments across multiple banks, currencies, languages and file formats. Each payment arrives with a cryptic bank note that must be interpreted before it can be reconciled to the correct invoice and account. Payment reconciliation leaves almost no room for error: misapplied cash creates downstream reporting issues, customer friction and audit risk. As volume grew, accounts-receivable teams were overwhelmed, mandatory overtime became routine, and the organization faced requests to hire 20–30 additional staff.

## What went wrong

- **Interpretation bottleneck.** The bottleneck was understanding posted payments — reading cryptic bank notes — not matching once interpreted.
- **Zero-tolerance downstream.** Misapplied cash propagates into reporting, customer relationships and audit exposure, so automation needed a safe error regime.
- **Pilot graveyard.** Charon opened his Summit session by noting very few AI efforts reach production or expected ROI; the story frames DigiKey's work as business-led and owned, not an experiment.

## How they fixed it

- **Narrow the uncertainty, don't replace judgment.** LLMs read and extract meaning from bank notes, cross-check extracted details against internal accounting data, identify matching invoices/accounts, and flag edge cases for verification — clear matches handled automatically, ambiguous cases routed to humans with context attached.
- **One shared platform.** Dataiku consolidated experimentation, deployment and day-to-day use for accounting, data scientists and engineers, removing handoffs and disconnected tooling.
- **AI strike teams.** Short-term cross-functional groups (accounting leadership, AR reps, data scientists, engineers) pulled together for months, not years, to solve one problem end to end; the solution was woven into existing accounting workflows.

## Playbook steps

1. Automate interpretation, keep reconciliation judgment with humans on ambiguous cases — publish the auto-apply / route / verify split, not a single accuracy number.
2. Route ambiguous cases with context attached, so human verification is faster than the manual baseline.
3. Use a time-boxed, cross-functional strike team with business ownership and skin in the game; embed in existing workflows.

## Key takeaways

- Vendor/customer-reported split: 92% AI-assisted, 62% auto-applied with no human review, 11% routed to correct account, 19% verification. The story does not publish an auto-apply error rate — do not infer one.
- Headcount avoided (20–30 hires) is a planning figure reported in the story, not a measured saving.
- The design is a confidence-routed pipeline, the same pattern as KYC thresholds and IDP confidence gates elsewhere in the KB.

## Evidence

**T3** — Dataiku summarizes a DigiKey presentation. The two percentages refer to different steps in payment processing.

## Source

[Julia Berman (reporting Travis Charon, Senior Manager of Data Science & AI, DigiKey, Dataiku Summit San Francisco)](https://dataiku.com/blog/digikey) · Dataiku / DigiKey · 2026-03-03
