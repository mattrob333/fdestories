---
id: "mcg-klas-prior-auth-fhir"
title: "How MultiCare and Regence exchanged authorization requests"
author: "MCG Health (KLAS Points of Light case study: MultiCare Connected Care, Regence, MCG)"
organization: "MCG Health"
date: "unknown"
url: "https://www.mcg.com/solutions/payers-tpas/klas-case-study-prior-authorization-automation/"
source_type: "case-study"
industries: ["healthcare", "insurance"]
problem_types: ["legacy-integration", "data-quality-silos", "user-adoption-change-mgmt", "stakeholder-alignment", "workflow-orchestration"]
software_types: ["prior-authorization-automation", "agentic-workflow", "document-extraction-idp"]
platforms_used: ["hl7-fhir"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "production-rollout", "adoption-training"]
summary: "MCG describes a prior authorization project connecting a health system and a payer. Manual exchanges delayed decisions while staff assembled supporting records."
key_takeaways: ["Agree on the evidence each request needs and exchange it through a shared FHIR interface.", "Trace an incomplete request through the correction process."]
evidence_tier: "T3"
evidence_note: "MCG hosts a KLAS account of a three-party collaboration. The workflow depends on agreement between the payer and provider."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

MCG's KLAS Points of Light case study documents a payer/provider/HIT-vendor collaboration: MultiCare Connected Care (provider), Regence (payer) and MCG Health (vendor). The work began with a small pilot (medication reconciliation via HL7 FHIR), then major capital investment, executive sponsorship, and a Da Vinci specification effort. The page is a vendor-hosted case study of a KLAS-awarded project; outcome quantification beyond the 15-day baseline and 'near real-time' decisions is limited.

## What went wrong

- **Fax-and-portal workflow.** Requests left the native workflow for payer-specific portals with manual data entry; staff spent significant time on the phone collecting clinical information.
- **Invisible criteria.** Providers did not know what the payer needed, so they sent up to 150 pages and still risked rejection.
- **Payer systems not API-ready.** 'Not every system is capable of utilizing APIs, and getting to that place might require a big technology lift for payers.'
- **Staffing and adoption strain.** MultiCare had unfilled business-administration and clinical roles; new processes initially felt foreign.

## How they fixed it

- **Build the foundation first.** Regence's electronic authorization process and electronically encoded policy criteria (2017–2018) were prerequisites for FHIR automation.
- **Automate from inside the EMR.** CDR/PAS extracts relevant encounter data, surfaces submission requirements, uses CQL for some questions, and returns decisions in near real-time — for some procedures, patients know during the visit.
- **Small pilot, then scale.** Medication-reconciliation FHIR pilot proved the pattern before capital investment in prior authorization.
- **Superusers and dashboards.** Training materials, superuser support, and a real-time status dashboard inside the EMR.

## Playbook steps

1. Audit the payer's foundation (electronic authorization, eligibility, encoded criteria) before promising FHIR automation — the lift may be payer-side.
2. Pilot a narrow FHIR workflow (medication reconciliation here) to prove the pattern, then invest.
3. Make payer criteria visible in the provider workflow; invisible criteria cause over-submission (150 pages) and rework.
4. Govern jointly (provider + payer + vendor, business + tech + clinical) and staff superusers from the start.

## Key takeaways

- Before the project, patients waited an average of 15 days for treatments to be approved; provider staff often sent up to 150 pages of information because they could not see what the payer needed.
- The foundation came before the automation: Regence first built an electronic authorization process (2017) and encoded medical policy criteria (2018) so criteria could surface inside the provider's EMR workflow.
- The technical pattern was bidirectional HL7 FHIR (Da Vinci) from the EMR, with CDR/PAS functionality, CQL answering some required questions automatically, and a payer dashboard for status inside the EMR.
- Governance was joint, not vendor-led: three cross-functional groups met weekly; business, technology and clinical teams were engaged together; decisions were made jointly, not in silos.
- Change management was explicit: job aids, at-the-elbow support, trained superusers, and direct access to the payer's project manager for feedback.

## Evidence

**T3** — MCG hosts a KLAS account of a three-party collaboration. The workflow depends on agreement between the payer and provider.

## Source

[MCG Health (KLAS Points of Light case study: MultiCare Connected Care, Regence, MCG)](https://www.mcg.com/solutions/payers-tpas/klas-case-study-prior-authorization-automation/) · MCG Health · unknown
