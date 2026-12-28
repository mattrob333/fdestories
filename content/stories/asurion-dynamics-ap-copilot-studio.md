---
id: "asurion-dynamics-ap-copilot-studio"
title: "How Asurion found the invoices that needed a person"
author: "Microsoft (reporting Don Baldwin, Senior Director of Software Engineering, and Tony Delligatti, VP Finance, Asurion)"
organization: "Microsoft / Asurion"
date: "2026-10-08"
url: "https://www.microsoft.com/en/customers/story/27456-asurion-insurance-services-microsoft-copilot-studio"
source_type: "case-study"
industries: ["horizontal-enterprise"]
problem_types: ["unstructured-documents", "data-quality-silos", "legacy-integration", "evaluation-measurement", "user-adoption-change-mgmt", "workflow-orchestration"]
software_types: ["finance-ap-automation", "document-extraction-idp", "agentic-workflow"]
platforms_used: ["dynamics-365-finance", "microsoft-copilot-studio", "power-automate", "microsoft-power-platform", "dataverse"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening", "production-rollout", "adoption-training"]
summary: "Microsoft reports that Asurion raised automated invoice processing from under 20% to over 70%. Many invoices still required manual work after the finance system went live."
key_takeaways: ["Group exceptions by cause and correct the rules behind the most frequent failures.", "Count invoices that reach posting without a manual correction."]
evidence_tier: "T3"
evidence_note: "Microsoft reports Asurion’s rates for its own invoice mix. Exceptions on purchase orders drove much of the manual work."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Microsoft's customer story reports Asurion (tech-care services, 600+ uBreakiFix stores, 10,000+ employees) rebuilding accounts-payable automation on Dynamics 365 Finance, invoice capture, Power Automate, Copilot Studio, Power Platform, AI Builder and Dataverse. The finance roadmap was 'automation-first', but adoption had collapsed after an earlier OCR implementation that stored invoice images while AP analysts still processed much of the work manually. The target had been roughly 80% touchless processing globally.

## What went wrong

- **Exception-heavy volume, not capture failure.** About 30,000 direct purchase-order invoices a year, roughly 90% with at least one exception; about 25,000 indirect invoices a year, more than 75% with header-level issues. Baldwin: 'My finance team with invoice capture was facing a challenge of actually getting more than a 20% success rate for touchless processing.'
- **Vendor-to-internal mapping.** Some vendors submitted external item numbers that did not map cleanly to Asurion's internal item structure; a single external OEM item could correspond to different internal SKUs depending on vendor context.
- **Long documents, duplicated rework.** Invoices with hundreds of line items required correcting errors in the capture tool and then repeating some updates in the finance system.
- **Vendor-switch illusion.** After adoption dropped below 20%, third-party OCR alternatives were evaluated, then reassessed: the same mapping, derivation and exception challenges would need solving regardless of product.

## How they fixed it

- **Embed an exception agent before posting.** An Invoice Capture Derivation agent in Copilot Studio, embedded in a Power Automate flow, receives error-state data from invoice capture, applies a defined set of instructions, and a follow-up flow reprocesses the data into Dynamics 365 Finance.
- **Deterministic finance scenarios only.** Examples given: trimming/adjusting a vendor item number and comparing it to the specific purchase order to identify the correct item; modifying PO numbers when vendors append extra information that prevents a match.
- **Fast proof, then refine.** Working proof points for the four biggest blocking issues were built within about a week; production followed, with MCP server work still in QA and large-file handling and security safeguards under validation.
- **Sequence the next agents conservatively.** Journal-entry automation/review, month-end reconciliation, cash application with a human in the loop, VAT tax-to-charge-code and unit conversion — with read-only access where possible and human review at the right points.

## Playbook steps

1. Measure exception rates by invoice class (direct PO vs indirect, header vs line) before blaming capture accuracy; if 90% have an exception, the agent belongs on exceptions.
2. Embed the agent in the existing capture flow (Power Automate), not as a side tool, so corrected data re-enters the same posting path.
3. Restrict the first agent to deterministic derivation rules (item/PO normalization against the specific PO) with defined instructions.
4. Prove in about a week on the blocking scenarios, then measure touchless rate per vendor/region before expanding.
5. Plan governance for the next use cases up front: permissions, read-only where possible, human review points, large-file handling.

## Key takeaways

- The bottleneck was not capture: ~90% of direct PO invoices had at least one exception, and ~75%+ of indirect invoices had header-level issues, so 'more than a 20% success rate for touchless processing' was the ceiling until exceptions were fixed.
- Fix the exception, not the extractor: 'We created a Copilot Studio agent and embedded it into a Power Automate flow. Embedding the agent let us resolve invoice errors before they ever hit finance.' — Don Baldwin, Asurion.
- 'As the agent went into production, we saw an immediate increase in touchless invoicing.' — Don Baldwin: below 20% to over 55% for two vendors in the first week, then over 70% across North and South America.
- The same mapping, derivation and exception challenges would have had to be solved on any vendor platform, so Asurion kept its Microsoft investment instead of switching OCR vendors.
- Governance travels with expansion: read-only access where possible and human review in the right places, starting with an attainable use case before journal-entry and reconciliation agents.

## Evidence

**T3** — Microsoft reports Asurion’s rates for its own invoice mix. Exceptions on purchase orders drove much of the manual work.

## Source

[Microsoft (reporting Don Baldwin, Senior Director of Software Engineering, and Tony Delligatti, VP Finance, Asurion)](https://www.microsoft.com/en/customers/story/27456-asurion-insurance-services-microsoft-copilot-studio) · Microsoft / Asurion · 2026-10-08
