---
id: "anterior-s-approach-to-fairness-evaluation-of-automated"
title: "Small subgroups limited Anterior's prior authorization fairness audit"
author: "Sai P. Selvaraj, Khadija Mahmoud and Anuj Iravane"
organization: "Anterior"
date: "2026-03-15"
url: "https://arxiv.org/html/2603.14631v1"
source_type: "research-paper"
industries: ["healthcare"]
problem_types: ["evaluation-measurement", "model-governance-mrm"]
software_types: ["prior-authorization-automation"]
platforms_used: []
engagement_phases: ["evaluation-hardening"]
summary: "Anterior compared automated recommendations with human reviews across 7,166 cases. Limited subgroup sizes left race and ethnicity comparisons inconclusive."
key_takeaways: ["Compare errors against reviewed decisions within the relevant protocol.", "Report uncertainty when a subgroup cannot support a conclusion about the tolerance band."]
evidence_tier: "T2"
evidence_note: "The preprint reports an evaluation of recommendation consistency. It does not establish equivalent performance across every subgroup or measure patient outcomes."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Anterior's prior authorization system applies payer guidelines to clinical records. The analysis considered recommendations for approval or escalation to a human reviewer. The workflow does not recommend denials. The researchers examined cases spanning 27 medical necessity guidelines and compared performance across age, sex, race and ethnicity, and socioeconomic status.

## What went wrong

Different guidelines can lead to different approval rates even when a system applies each rule correctly. Comparing those rates alone could obscure differences in how often the model disagreed with reviewers. Even after the researchers measured errors directly, some groups had too few observations to support precise comparisons.

## Response and open gaps

The authors compared error rates against human decisions, set a tolerance of five percentage points in either direction and evaluated statistical power. They also used logistic regression controlling for protocol. Most demographic comparisons fell within the tolerance band. For race and ethnicity, small point estimates came with wide confidence intervals, leaving the question open.

## Key takeaways

- Compare errors against reviewed decisions within the relevant protocol.
- Report uncertainty when a subgroup cannot support a conclusion about the tolerance band.

## Evidence

**T2** The preprint reports an evaluation of recommendation consistency. It does not establish equivalent performance across every subgroup or measure patient outcomes.

## Source

[Sai P. Selvaraj, Khadija Mahmoud and Anuj Iravane](https://arxiv.org/html/2603.14631v1) · Anterior · 2026-03-15
