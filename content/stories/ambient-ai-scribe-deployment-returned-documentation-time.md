---
id: "ambient-ai-scribe-deployment-returned-documentation-time"
title: "Ambient AI Scribe Deployment Returned Documentation Time at Jefferson Health"
author: "Jennifer Stephens, Bracken Babula, Melanie McArthur, Baligh Yehia, Patricia C. Henwood"
organization: "Jefferson Health"
date: "2026-10-23"
url: "https://catalyst.nejm.org/doi/full/10.1056/CAT.26.0269"
source_type: "case-study"
industries: ["healthcare"]
problem_types: ["evaluation-measurement", "user-adoption-change-mgmt", "latency-cost"]
software_types: ["ambient-clinical-documentation"]
platforms_used: ["epic", "abridge", "anthropic-claude"]
engagement_phases: ["discovery-scoping", "data-integration", "evaluation-hardening", "production-rollout"]
summary: "Jefferson Health deployed an ambient AI scribe across ambulatory practices one year after a merger. The team analyzed 283,028 encounters over six months. Documentation effort fell sharply, and patient experience showed no evidence of harm."
key_takeaways: ["Ambient AI acted as a floor-raiser for documentation burden.", "Advanced practice clinicians gained about 2.5 times the daily reduction of physicians.", "Patient experience scored equivalent to or higher than non-ambient encounters."]
evidence_tier: "T2"
evidence_note: "Named Jefferson Health authors report first-hand enterprise deployment data."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected returned time to spread evenly across clinicians. Instead, gains concentrated among the most documentation-burdened clinicians, especially advanced practice clinicians."
---

## Context

Jefferson Health deployed an ambient AI scribe across ambulatory practices one year after a merger. The team analyzed 283,028 encounters over six months. Documentation effort fell sharply, and patient experience showed no evidence of harm.

## What went wrong

- **Clinicians spent heavy time on documentation away from patients.** — *Root cause:* Documentation work pulled clinicians away from patient encounters.
- **Two legacy EHR instances and prior scribe histories created different starting conditions.** — *Root cause:* Deployment followed an organizational merger with distinct legacy systems.

## How they fixed it

- **Used EHR-native measurement through Epic Signal.** — Measurement stayed inside the clinical workflow clinicians already used. Trade-off: Results varied by cohort and legacy EHR instance.
- **Used voluntary, clinician-centered adoption with defined purpose and executive sponsorship.** — Clinicians adopted the tool without forced rollout. Trade-off: Within-provider results were largely nonsignificant, consistent with self-selection.

## Measured outcomes and stack

- **Mean effort reduction in history of present illness and assessment and plan sections**: 84% *(first-hand)*
- **After-hours documentation (pajama time) drop**: 8.9% and 16.6% across two cohorts *(first-hand)*
- **Time in notes per appointment**: 10.5% and 17.3% fall *(first-hand)*
- **Time to chart closure**: 25.3% and 39.3% decrease *(first-hand)*
- **Daily documentation reduction, advanced practice clinicians vs physicians**: -9.9 vs. -3.8 min/day *(first-hand)*
- **Top-quartile improvers pajama time gain**: nearly 17 minutes per scheduled day *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=n/a | enterprise=Epic, Abridge ambient AI documentation platform

## Playbook steps

- Define organizational purpose before rollout.
- Secure executive sponsorship.
- Measure inside the EHR with native tools.
- Use voluntary, clinician-centered adoption.
- Analyze cohorts separately when legacy EHRs differ.
- Track dose-response for notes time, chart closure, and same-day closure.
- **Trap / anti-pattern:** Assume benefits spread evenly across clinician groups.
- **Trap / anti-pattern:** Ignore self-selection in within-provider comparisons.
- **Trap / anti-pattern:** Pool cohorts with different legacy EHRs and survey instruments.
- **Ask on scoping call:** Which clinician groups carry the highest documentation burden?
- **Ask on scoping call:** Which EHR instances and prior scribe programs exist?
- **Ask on scoping call:** What utilization threshold defines an active user?
- **Ask on scoping call:** Which patient experience instruments will be used?

## Key takeaways

- Ambient AI acted as a floor-raiser for documentation burden.

- Advanced practice clinicians gained about 2.5 times the daily reduction of physicians.

- Patient experience scored equivalent to or higher than non-ambient encounters.

## Evidence

**T2** — Named Jefferson Health authors report first-hand enterprise deployment data.

## Source

[Jennifer Stephens, Bracken Babula, Melanie McArthur, Baligh Yehia, Patricia C. Henwood](https://catalyst.nejm.org/doi/full/10.1056/CAT.26.0269) · Jefferson Health · 2026-10-23
