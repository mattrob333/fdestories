---
id: "ai-driven-accounts-payable-invoice-processing"
title: "AI-Driven Accounts Payable Invoice Processing"
author: "Tarun Tater, Neelamadhav Gantayat, Sampath Dechu, Hussain Jagirdar, Harshit Rawat, Meena Guptha, Surbhi Gupta, Łukasz Strąk, Shashi Kiran, Sivakumar Narayanan"
organization: "IBM"
date: "2022-06-28"
url: "https://doi.org/10.1609/aaai.v36i11.21506"
source_type: "research-paper"
industries: ["horizontal-enterprise", "retail-ecommerce"]
problem_types: ["unstructured-documents", "workflow-orchestration", "semantic-business-logic", "data-quality-silos"]
software_types: ["finance-ap-automation", "document-extraction-idp"]
platforms_used: []
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "IBM built an AI-based end-to-end invoice processing system for accounts payable. The system automates vendor identification, PO and non-PO line-item matching, accounting code identification, and tax code identification. The system is deployed in production for two clients."
key_takeaways: ["AI modules can automate multiple manual AP steps, not only data entry.", "Configurability is required because client invoice setups vary.", "Agent feedback can tune confidence thresholds over time."]
evidence_tier: "T1"
evidence_note: "Published in Proceedings of the AAAI Conference on Artificial Intelligence."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected fully automatic invoice processing without manual intervention to be difficult. The deployed system processed 76% of invoices with low or no manual intervention."
---

## Context

IBM built an AI-based end-to-end invoice processing system for accounts payable. The system automates vendor identification, PO and non-PO line-item matching, accounting code identification, and tax code identification. The system is deployed in production for two clients.

## What went wrong

- **Invoice steps were mostly manual, labor-intensive, and error-prone.** — *Root cause:* No single platform enabled touch-less invoice processing from ingestion to payment.
- **Catalog mismatch between buyers and sellers used different terminology for the same item.** — *Root cause:* Separate buyer and seller catalogs caused line-item description mismatches.
- **Clients had varying invoice processing setups and conditional steps.** — *Root cause:* No easily configurable system existed for different clients.

## How they fixed it

- **Built AI-enabled micro-services for multiple steps in the invoice processing pipeline.** — Modules could be configured to an individual client's requirements with minimal effort.
- **Added a semantic similarity module to match invoice line items to PO and goods receipt for three-way matching.** — It addressed catalog terminology differences during line-item matching.
- **Added automatic tuning of confidence thresholds based on agent feedback.** — Feedback could incorporate inter-agent agreement and fine-tune models.

## Measured outcomes and stack

- **Invoices processed**: ~80k invoices *(first-hand)*
- **Invoices with low or no manual intervention**: 76% *(first-hand)*
- **Invoices for multinational electronics distributor**: more than 70k invoices *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=AI-enabled micro-services, flow authoring tool with drag and drop UI, semantic similarity module, hybrid classifier using information retrieval and rules | enterprise=ERP

## Playbook steps

- Map invoice steps: vendor identification, PO line-item matching, non-PO accounting code identification, and tax code identification.
- Build AI modules for each pipeline step as micro-services.
- Use a configurable flow authoring tool to support different client designs.
- Add semantic similarity matching for invoice, PO, and goods receipt.
- Use a hybrid information retrieval and rule-based classifier for tax and accounting ledger prediction.
- Tune confidence thresholds from agent feedback.
- **Trap / anti-pattern:** Assume one size fits all for invoice processing across clients.
- **Trap / anti-pattern:** Rely only on automation scripts for high cognitive load tasks.
- **Trap / anti-pattern:** Ignore catalog terminology differences between buyers and sellers.
- **Ask on scoping call:** Is the invoice PO-based or non-PO-based?
- **Ask on scoping call:** Which ERP and data stores must the system retrieve data from?
- **Ask on scoping call:** What conditional business rules apply for this client?
- **Ask on scoping call:** What confidence threshold triggers manual review?

## Key takeaways

- AI modules can automate multiple manual AP steps, not only data entry.

- Configurability is required because client invoice setups vary.

- Agent feedback can tune confidence thresholds over time.

## Evidence

**T1** — Published in Proceedings of the AAAI Conference on Artificial Intelligence.

## Source

[Tarun Tater, Neelamadhav Gantayat, Sampath Dechu, Hussain Jagirdar, Harshit Rawat, Meena Guptha, Surbhi Gupta, Łukasz Strąk, Shashi Kiran, Sivakumar Narayanan](https://doi.org/10.1609/aaai.v36i11.21506) · IBM · 2022-06-28
