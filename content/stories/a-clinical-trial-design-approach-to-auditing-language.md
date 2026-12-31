---
id: "a-clinical-trial-design-approach-to-auditing-language"
title: "A blinded equivalence audit checks cancer registry language models in production"
author: "Lovedeep Gondara et al."
organization: "BC Cancer Registry"
date: "2024-12-18"
url: "https://arxiv.org/html/2411.16702"
source_type: "research-paper"
industries: ["healthcare"]
problem_types: ["evaluation-measurement", "production-monitoring-drift", "model-governance-mrm"]
software_types: ["document-extraction-idp", "llm-evaluation-harness", "audit-agent-assurance"]
platforms_used: []
engagement_phases: ["evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "The British Columbia Cancer Registry moved from rule-based software to language models for flagging reportable tumor pathology reports, and designed a single-blind expert audit modeled on a clinical equivalence trial."
key_takeaways: ["Hide the previous classification from expert auditors to reduce bias.", "Size the audit sample with power calculations so expert time stays manageable.", "Budget for subject-matter experts after deployment, since the audit depends on them."]
evidence_tier: "T2"
evidence_note: "arXiv preprint by registry staff, approved by a university research ethics board. The data and models are not publicly available."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

The British Columbia Cancer Registry classifies pathology reports as reportable or non-reportable tumors. Subject-matter experts had done this by hand, and in 2020 the registry moved to eMaRC, a rule-based text processing framework from the US Centers for Disease Control and Prevention. It later adopted language models to identify potentially reportable reports from a real-time, population-based pathology feed. Lovedeep Gondara, Jonathan Simkin and Shebnum Devji describe the audit built around those models.

## What went wrong

The rule-based software failed to capture the intricacies of complex pathology reports and classified a significant number of non-reportable tumors as reportable. That created extensive manual review, delaying information capture, research and health system operations. Moving to language models introduced a different risk. Their classification errors can be produced with high confidence, and the registry's decisions directly affect disease surveillance, cancer hospital operations and research, so the deployed models had to be shown to work to national and international standards.

## How they fixed it

The registry runs audits that resemble a single-blind clinical trial. Experts review pathology reports without knowing whether the language models or eMaRC previously marked them reportable, and they apply the standard reportability guidelines. The audit is framed as an equivalence trial with a performance margin, and its null hypothesis is that models and experts differ by at least that margin. This supports principled sample size and power calculations, keeping the audited sample as small as statistically sound. The authors report applying it in production and say it helps identify discrepancies early enough to intervene. The text available here does not give audit results.

## Key takeaways

- Hide the previous classification from expert auditors to reduce bias.
- Size the audit sample with power calculations so expert time stays manageable.
- Budget for subject-matter experts after deployment, since the audit depends on them.

## Evidence

**T2**: arXiv preprint by registry staff, approved by a university research ethics board. The data and models are not publicly available.

## Source

[Lovedeep Gondara et al.](https://arxiv.org/html/2411.16702) · BC Cancer Registry · 2024-12-18
