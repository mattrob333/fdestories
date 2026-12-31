---
id: "a-systematic-review-and-meta-analysis-of-externally"
title: "Three Epic predictions fell below vendor ranges in external studies"
author: "Hardik Patel and colleagues"
organization: "Journal of General Internal Medicine"
date: "2026-03-31"
url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13782101/"
source_type: "research-paper"
industries: ["healthcare"]
problem_types: ["evaluation-measurement", "model-governance-mrm"]
software_types: ["clinical-workflow-automation"]
platforms_used: ["epic"]
engagement_phases: ["evaluation-hardening"]
summary: "A review of 22 studies found substantial variation across sites in how well Epic models ranked patients by risk."
key_takeaways: ["Compare vendor figures with external results for the same prediction task.", "Keep single-study estimates separate from pooled results."]
evidence_tier: "T1"
evidence_note: "The published meta-analysis reports confidence intervals and heterogeneity. It does not establish why performance differed at individual hospitals."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Hospitals use predictions from electronic health records to guide decisions such as when to assess a patient for deterioration. The reviewers searched PubMed, Scopus and Embase for external validations published from January 2018 through August 2025. The included studies covered more than 2.3 million patients across 34 sites.

## What went wrong

The pooled area under the receiver operating characteristic curve was 0.65 for sepsis, 0.70 for unplanned readmission and 0.76 for end-of-life care. Each fell below the range Epic reported for that model. This measure describes how well a score ranks a positive case above a negative one. A hospital choosing an alert threshold still needs to understand performance in its own population.

## Response and open gaps

The authors pooled estimates using random effects and examined variation between studies. Every pooled model showed high heterogeneity. The emergency department admission and ICU mortality models each had only a single study. The authors recommend local validation before clinical use and report no tested correction across hospitals.

## Key takeaways

- Compare vendor figures with external results for the same prediction task.
- Keep single-study estimates separate from pooled results.

## Evidence

**T1** The published meta-analysis reports confidence intervals and heterogeneity. It does not establish why performance differed at individual hospitals.

## Source

[Hardik Patel and colleagues](https://pmc.ncbi.nlm.nih.gov/articles/PMC13782101/) · Journal of General Internal Medicine · 2026-03-31
