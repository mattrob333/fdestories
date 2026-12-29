---
id: "ambient-ai-reduced-work-exhaustion-and-note-time"
title: "Ambient AI Reduced Work Exhaustion and Note Time in Randomized Trial"
author: "Majid Afshar"
organization: "University of Wisconsin-Madison"
date: "2025-11-26"
url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12858090/"
source_type: "research-paper"
industries: ["healthcare"]
problem_types: ["user-adoption-change-mgmt", "production-monitoring-drift", "evaluation-measurement"]
software_types: ["ambient-clinical-documentation"]
platforms_used: ["github", "workday", "git"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "A 24-week stepped-wedge randomized trial tested ambient AI across ambulatory clinics in two states. Sixty-six practitioners used ambient AI to draft visit notes. Work exhaustion and interpersonal disengagement fell significantly. Time spent on notes also fell."
key_takeaways: ["Ambient AI reduced exhaustion and note time in a randomized real-world trial.", "Documentation time fell without compromising diagnosis, billing compliance, or note quality.", "Professional fulfillment did not increase significantly."]
evidence_tier: "T1"
evidence_note: "Peer-reviewed randomized trial published in NEJM AI."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected ambient AI to improve both exhaustion and professional fulfillment. Exhaustion fell significantly, but professional fulfillment did not reach significance."
---

## Context

A 24-week stepped-wedge randomized trial tested ambient AI across ambulatory clinics in two states. Sixty-six practitioners used ambient AI to draft visit notes. Work exhaustion and interpersonal disengagement fell significantly. Time spent on notes also fell.

## What went wrong

- **EHR documentation contributed to practitioner exhaustion and burnout.** — *Root cause:* Practitioners spent 1-2 hours documenting after-hours for every hour face-to-face with patients.
- **Work outside work reduction was sensitive to extreme values.** — *Root cause:* Top 3% of daily observations drove the effect.

## How they fixed it

- **Used ambient AI scribes to passively capture conversations and draft visit notes.** — Note time fell and exhaustion fell in intention-to-treat analysis. Trade-off: Professional fulfillment did not increase significantly.
- **Monitored drift with difference-in-differences analysis and weekly utilization dashboards.** — No drift in software performance was detected. Trade-off: No blinding was performed.

## Measured outcomes and stack

- **Work exhaustion/interpersonal disengagement**: -0.44 points *(independent)*
- **Professional fulfillment**: +0.14 points, P=0.04 *(independent)*
- **Time spent on notes**: -0.36 hours per day *(independent)*
- **Work outside work**: -0.50 hours per day, not significant after removing top 3% *(independent)*
- **Notes generated using ambient AI**: 27,092 of 71,487 (38%) *(independent)*
- **Stack:** models=n/a | orchestration/RAG=n/a | enterprise=Electronic health record

## Playbook steps

- Run a stepped-wedge randomized trial across clinics.
- Provide 1-hour group webinar training and online user guide.
- Provide dedicated IT support throughout the study.
- Review weekly utilization dashboards and documentation compliance.
- Prespecify analytic code and post it publicly.
- Monitor for drift with difference-in-differences analysis.
- **Trap / anti-pattern:** Do not claim professional fulfillment improved when P=0.04 was nonsignificant in this analysis.
- **Trap / anti-pattern:** Do not rely on work outside work effect without checking extreme values.
- **Trap / anti-pattern:** Do not assume note quality fell; PDSQI-9 scores ranged from 3.97 to 4.99.
- **Ask on scoping call:** How many practitioners and clinics will join each sequence?
- **Ask on scoping call:** What note quality instrument will define acceptable quality?
- **Ask on scoping call:** How will billing diagnostic codes be reviewed?
- **Ask on scoping call:** What threshold defines software drift?

## Key takeaways

- Ambient AI reduced exhaustion and note time in a randomized real-world trial.

- Documentation time fell without compromising diagnosis, billing compliance, or note quality.

- Professional fulfillment did not increase significantly.

## Evidence

**T1** — Peer-reviewed randomized trial published in NEJM AI.

## Source

[Majid Afshar](https://pmc.ncbi.nlm.nih.gov/articles/PMC12858090/) · University of Wisconsin-Madison · 2025-11-26
