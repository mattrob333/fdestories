---
id: "google-luxia-agro-import-automation"
title: "Luxia Agro needed the number under a faded stamp"
author: "Google Cloud (reporting Jorge Burattini and Natalia del Fresno)"
organization: "Google Cloud / Luxia Agro"
date: "unknown"
url: "https://cloud.google.com/customers/luxia-agro"
source_type: "case-study"
industries: ["logistics-supply-chain", "horizontal-enterprise"]
problem_types: ["unstructured-documents", "data-quality-silos", "workflow-orchestration", "legacy-integration"]
software_types: ["freight-bol-extraction", "document-extraction-idp", "agentic-workflow"]
platforms_used: ["google-gemini", "google-cloud-run", "google-cloud-sql", "google-cloud-storage"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "production-rollout"]
summary: "Google Cloud describes automating import paperwork for Luxia Agro. Faded stamps made container numbers hard to read on bills of lading."
key_takeaways: ["Compare the extracted number with supporting documents and send conflicts for review.", "Test on faint and overlapping stamps as a separate group."]
evidence_tier: "T3"
evidence_note: "Google Cloud profiles a ten-person importer in Argentina. Its document mix may differ from another broker’s."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Google Cloud's customer story for Luxia Agro (partner: Nider) describes a structural problem: one person managed the entire import flow, spending 80% of their time on manual data entry, and a single mid-route change could derail tracking. The platform replaced phone-message orders and documents 'living in people's heads or scattered across email threads' with a structured, traceable flow — vendor email → extraction/classification → roadmap mapping → PO/proforma cross-check → discrepancy flags → customs-agent coordination → Argentine customs QR codes and shipping marks, plus purchase-order sending, contract receipt/signature pursuit, and container tracking into the central ERP.

## What went wrong

- **No system of record.** Orders were created using phone messages; documents lived in people's heads or scattered email threads with no central system, no traceability, no historical data.
- **Container identifiers are buried.** Every container's unique identifier sits inside bill-of-lading documents as a faded stamp, a handwritten note, or a low-resolution scan — exactly the inputs template OCR fails on.
- **Change breaks the record.** A mid-route purchase-order change derailed tracking because there was no structured record to amend.

## How they fixed it

- **Gemini as the intelligence layer** on Cloud Run, with Cloud SQL for the database and Cloud Storage for documents; Gemini 3.5 Flash was chosen as the most prepared option, per partner Nider.
- **Email-first ingestion.** Vendor emails — even unorganized .zip archives — are automatically extracted and classified (Certificates of Analysis, packing lists), mapped to the import roadmap, and cross-checked.
- **Carrier-API ETA recalculation.** Extracted BL tracking numbers connect directly to shipping-carrier tracking APIs and dynamically update real-time ETAs in the ERP.

## Playbook steps

1. Start where the informality is: if orders arrive by phone and documents live in email, the first slice is a structured intake and traceability layer, not an AI feature.
2. Prove the hardest extraction first — the container number in a faded stamp — before generalizing to document classes; it is the control point for tracking.
3. Wire extracted identifiers straight to live carrier APIs and the ERP, or extraction becomes digitization without operational effect.
4. Expect adoption resistance ('fear that AI would replace jobs'); sell redeployment of the 80%-manual person to strategic work, as Luxia did.

## Key takeaways

- Reported (Google Cloud customer story, customer quotes): 80% of foreign trade workflows automated, labor hours -50%, manual error rates -50%, operational agility +80%, import processing speeds +20%.
- The hardest extraction was container numbers buried in BOLs as faded stamps, handwritten notes or low-resolution scans; Strategy Consultant Natalia del Fresno says 'It has never brought an incorrect container number. Not once.' — a customer claim, not an audited accuracy rate.
- The platform ingests vendor email including unorganized .zip archives, extracts/classifies COAs and packing lists, cross-checks POs against proformas, flags discrepancies, coordinates customs agents, and generates Argentine customs QR codes and shipping marks.
- Before: one highly qualified person spent 80% of their time on 100% manual activities (CEO Jorge Burattini). After: the same capacity was redirected, enabling US import routes previously impossible.

## Evidence

**T3** — Google Cloud profiles a ten-person importer in Argentina. Its document mix may differ from another broker’s.

## Source

[Google Cloud (reporting Jorge Burattini and Natalia del Fresno)](https://cloud.google.com/customers/luxia-agro) · Google Cloud / Luxia Agro · unknown
