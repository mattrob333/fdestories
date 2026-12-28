---
id: "pactum-suez-procurement-requisition-checks"
title: "SUEZ checked purchase requests inside Coupa"
author: "Monica Uprety"
organization: "Pactum / SUEZ"
date: "2026-07-09"
url: "https://pactum.com/documents/case-studies/suez-eliminating-manual-requisition-checks.pdf"
source_type: "case-study"
industries: ["horizontal-enterprise"]
problem_types: ["workflow-orchestration", "security-compliance-rbac", "data-quality-silos", "evaluation-measurement"]
software_types: ["procurement-intake-orchestration", "agentic-workflow"]
platforms_used: ["coupa", "pactum"]
engagement_phases: ["prototype-poc", "data-integration", "production-rollout"]
summary: "Pactum describes checking purchase requests against SUEZ policies. Staff discovered policy errors after the requester had already submitted the form."
key_takeaways: ["Run the checks while the requester can still correct the fields.", "Measure how often a corrected request returns for another review."]
evidence_tier: "T3"
evidence_note: "Pactum describes a SUEZ purchasing workflow. Requisition checks depend on the policy data available inside Coupa."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Pactum's two-page case study for SUEZ recycling and recovery (UK, ~11 million tonnes of materials handled per year, ~3,800 suppliers, annual spend over £700 million). Head of Procurement Robert Baillie is quoted on the headline: 'Days of manual reviews became minutes.' The case study states the agents add autonomous execution capability 'without changing the way buyers work or adding any unnecessary complexity', and that Pactum and Coupa 'work seamlessly as one system'.

## What went wrong

- **Manual review after every requisition.** With growing request volume, universal manual review risked inconsistent application and delays due to workload, while SUEZ also had to keep its supply chain aligned with sustainability goals.
- **Policy checks are scattered.** Category matching, quote validation and rate-card compliance each needed checking before a requisition could proceed, with no single enforcement point.
- **Platform change was not an option.** The agents had to work inside the Coupa system already in use, without disrupting buyers' workflows.

## How they fixed it

- **Intercept in the system of record.** Every requisition is automatically intercepted in Coupa, checked against SUEZ policies, and corrected on the spot where required (category matching, quote validation, rate card compliance, and more).
- **Audit trail attached.** Checks completed in minutes carry a full audit trail, which the case study presents as improving the environment for both SUEZ staff and its supply chain.

## Playbook steps

1. Put policy enforcement at the requisition intercept point in the existing system (Coupa), not in a side tool buyers must remember to use.
2. Correct on the spot where policy allows; route only genuine exceptions to humans, and attach the audit trail to every decision.
3. Start with high-volume, rule-checkable requisition types (category, quote, rate card) before attempting judgment-heavy review.
4. Report cycle-time claims with the baseline attached — 'days to minutes' needs the before/after distribution, not just the headline.

## Key takeaways

- Scale context (vendor case study): SUEZ UK recycling and recovery handles approximately 11 million tonnes of materials per year, with almost 3,800 suppliers and annual spend over £700 million on goods and services.
- Before Pactum, SUEZ's procurement system required manual review following every purchase requisition; the agents intercept every requisition in Coupa and check it against policy (category matching, quote validation, rate-card compliance) with a full audit trail.
- Headline result: 'Days of manual reviews became minutes' (Robert Baillie, Head of Procurement). Infographic headline metrics — 90% cycle-time reduction, 80% manual review eliminated, 10%+ buyer time freed — are vendor case-study claims.
- The design constraint that mattered most was non-disruption: agents connect directly into Coupa without changing how buyers work.

## Evidence

**T3** — Pactum describes a SUEZ purchasing workflow. Requisition checks depend on the policy data available inside Coupa.

## Source

[Monica Uprety](https://pactum.com/documents/case-studies/suez-eliminating-manual-requisition-checks.pdf) · Pactum / SUEZ · 2026-07-09
