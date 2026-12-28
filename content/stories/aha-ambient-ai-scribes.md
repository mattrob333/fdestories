---
id: "aha-ambient-ai-scribes"
title: "What changed for clinicians after ambient scribes arrived"
author: "AHA Center for Health Innovation (Market Scan)"
organization: "American Hospital Association"
date: "2026-04-14"
url: "https://www.aha.org/aha-center-health-innovation-market-scan/2026-04-14-6-health-systems-enhancing-care-delivery-ambient-ai-scribes"
source_type: "case-study"
industries: ["healthcare"]
problem_types: ["user-adoption-change-mgmt", "evaluation-measurement", "legacy-integration", "security-compliance-rbac", "data-quality-silos"]
software_types: ["ambient-clinical-documentation", "clinical-workflow-automation", "copilot-assistant"]
platforms_used: ["epic", "microsoft-dragon-copilot", "abridge", "ambience"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening", "production-rollout", "adoption-training"]
summary: "The American Hospital Association compared accounts from six health systems. Small changes in charting time did little to explain the improvement clinicians reported in their working day."
key_takeaways: ["Measure after-hours charting and ask clinicians how much effort it takes to correct a note.", "Review both the time logs and the survey response rate."]
evidence_tier: "T5"
evidence_note: "The AHA combines studies and local reports. The studies used different measures of clinician workload."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

The American Hospital Association's Center for Health Innovation Market Scan (2026-04-14) surveys ambient clinical documentation as a leading health-care AI use case. It anchors on a JAMA multisite study of five academic medical centers using Ambience, Nuance Dragon Ambient eXperience (DAX) Copilot (predecessor to Microsoft Dragon Copilot) and/or Abridge with Epic, then reports six named health-system examples. It is a secondary synthesis: underlying studies are peer-reviewed, but the AHA piece itself is not a primary evaluation.

## What went wrong

- **Documentation burden and burnout.** Clinicians spent time jotting details instead of eye contact and questioning; documentation burden and after-hours work were the adoption problem, not model novelty.
- **EHR workflow friction.** Ambient value depends on generating a draft inside the chart workflow; copy-paste or a separate app reintroduces the burden the scribe was meant to remove.
- **Evidence heterogeneity.** Sites used different scribes (Ambience, DAX/Dragon Copilot, Abridge) and reported different outcomes (minutes, well-being, burnout, bedside time), so vendor averages do not transfer directly.

## How they fixed it

- **Embed in the EHR (Epic).** The multisite evidence base is Epic-embedded scribes; drafts are generated for clinician review before entering the chart.
- **Measure both time and well-being.** AHA reports time, visits/week, well-being prevalence and burnout prevalence side by side rather than collapsing to one metric.
- **Roll out and measure per site/vendor.** Cooper, Mercy, Intermountain, Cleveland Clinic, Emory and Mass General Brigham each report their own before/after or study-based figures, with different exposure thresholds (e.g., Intermountain's 10+ encounters).

## Playbook steps

1. Baseline EHR time, documentation time, after-hours work and burnout/well-being before go-live, per specialty, not just hospital-wide.
2. Pilot inside the EHR with draft-and-review (no auto-signing), then measure the 10-encounter / sustained-use cohort separately from first exposures.
3. Report time and well-being together; a modest minute saving with a large well-being gain is a different business case from either alone.
4. Do not import another system's vendor result: match vendor, EHR, setting and exposure threshold before quoting a number.

## Key takeaways

- Headline time savings are modest, not transformative: the JAMA multisite study found total EHR time −13.4 minutes and documentation time −16.0 minutes per 8 scheduled patient hours, plus 0.49 more visits per week.
- Well-being effects were larger than time effects in the cited studies: Emory +30.7% documentation-related well-being prevalence; Mass General Brigham −21.2% burnout prevalence after 84 days (both 2025 JAMA Network Open studies, as reported by AHA).
- The deployment pattern that recurred was EHR-embedded: Epic as the record system, with DAX Copilot / Dragon Copilot, Abridge or Ambience generating drafts inside the chart workflow for clinician review.
- Site-level results varied by vendor and population: Cleveland Clinic (Ambience) −14 minutes/day writing/reviewing notes; Cooper (Dragon Copilot) 4.15 minutes per patient; Intermountain (Dragon Copilot, 10+ encounters) −27% time in notes per appointment, April 2024–December 2025.
- Judge ambient AI on documentation burden, cognitive load and burnout — not only minutes saved, and not on a single vendor's internal benchmark.

## Evidence

**T5** — The AHA combines studies and local reports. The studies used different measures of clinician workload.

## Source

[AHA Center for Health Innovation (Market Scan)](https://www.aha.org/aha-center-health-innovation-market-scan/2026-04-14-6-health-systems-enhancing-care-delivery-ambient-ai-scribes) · American Hospital Association · 2026-04-14
