---
id: "box-guidewire-document-intake"
title: "Keep insurance documents beside the Guidewire claim"
author: "Box"
organization: "Box / Guidewire"
date: "2026-10-13"
url: "https://blog.box.com/first-look-new-version-box-guidewire"
source_type: "engineering-blog"
industries: ["insurance"]
problem_types: ["unstructured-documents", "legacy-integration", "security-compliance-rbac", "data-quality-silos"]
software_types: ["document-extraction-idp", "agentic-workflow"]
platforms_used: ["guidewire", "box"]
engagement_phases: ["discovery-scoping", "data-integration", "prototype-poc", "production-rollout"]
summary: "Box describes a proposed document workflow inside Guidewire. Staff have to match incoming files to claims before they can use extracted details."
key_takeaways: ["Present the document and the proposed fields together in the claim record.", "Check what happens when a customer sends a corrected copy."]
evidence_tier: "T4"
evidence_note: "Box previewed the integration before a conference. It published no claims-processing results from a customer."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Box's blog (published 2026-10-13 in the page's structured data) previews the next version of Box for Guidewire, built by Guidewire with Box input, available in the Guidewire Marketplace. It addresses the 'other 90%': unstructured evidence that adjusters and underwriters currently read and manually re-key into Guidewire from email, portals and uploads, often via fragile custom connections.

## What went wrong

- **Unstructured evidence is the bulk of insurance work but hard to operationalize.** Medical records, police reports, estimates, loss runs and broker submissions arrive through email/portals/uploads and are manually entered into Guidewire.
- **Custom connections are maintenance debt.** Many insurers rely on custom connections between Guidewire and document repositories.
- **External parties need intake without core-system access.** Claimants, brokers, repair shops, medical providers and counsel cannot be given Guidewire seats.

## How to respond

- **Keep Guidewire as system of record, Box as document system.** Embedded preview, metadata sync and document management inside the Guidewire UI.
- **Classify and extract at intake.** Box AI/Extract prepares data for review; humans decide.
- **Controlled external intake.** Box classification, access controls, retention, legal holds and audit history apply based on carrier configuration.

## Playbook steps

1. Decide system-of-record boundaries explicitly: core workflow in Guidewire, content lifecycle in Box, metadata synced both ways.
2. Pilot extraction on the highest-volume document classes (estimates, loss runs, ACORD forms) with human review before routing into triage.
3. Build external intake as a governed path (legal hold, retention, audit), not a shared folder.
4. Measure re-keying eliminated and time-to-triage, not extraction field accuracy alone.

## Key takeaways

- Guidewire stays the system of record; Box manages documents tied to those records (intake, AI-assisted review, approvals, retention) — adjusters open a claim in ClaimCenter and view supporting documents without switching systems.
- Box AI + Box Extract can classify incoming evidence (medical records, police reports, estimates, loss runs, broker submissions, ACORD forms, inspection reports) and extract data for triage/policy/claims review — adjusters and underwriters remain responsible for decisions.
- External parties submit through controlled Box intake paths (classification, access controls, retention, legal holds, audit history) without direct Guidewire access.
- A leading insurer is modernizing 100+ terabytes of content with Box + Guidewire via Box APIs and Box AI, retiring multiple legacy platforms, and working high-volume mailroom and policy-processing workflows.
- The new version reduces custom implementation/maintenance work: cover folder and user mapping, authentication, embedded preview, metadata sync, upload/update/delete through the Guidewire UI.

## Evidence

**T4** — Box previewed the integration before a conference. It published no claims-processing results from a customer.

## Source

[Box](https://blog.box.com/first-look-new-version-box-guidewire) · Box / Guidewire · 2026-10-13
