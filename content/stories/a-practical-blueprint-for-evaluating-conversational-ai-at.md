---
id: "a-practical-blueprint-for-evaluating-conversational-ai-at"
title: "Dropbox makes Dash evaluation part of every merge"
author: "Ranjitha Gurunath Kulkarni"
organization: "Dropbox"
date: "2025-10-02"
url: "https://dropbox.tech/machine-learning/practical-blueprint-evaluating-conversational-ai-at-scale-dash"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "llm-as-judge-bias"]
software_types: ["llm-evaluation-harness", "rag-enterprise-search"]
platforms_used: []
engagement_phases: ["evaluation-hardening"]
summary: "Dropbox replaced ad hoc Dash evaluations with merge-time testing, internal query and content sets, and review of automated graders."
key_takeaways: ["Test source attribution as its own requirement.", "Calibrate automated graders with human-reviewed examples."]
evidence_tier: "T2"
evidence_note: "The engineering post describes Dropbox's internal workflow and gives examples of errors missed by conventional text metrics."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Dropbox Dash uses a pipeline that includes intent classification, document retrieval, ranking, prompting, inference, and safety filtering. Engineers working on one stage needed to judge changes across the entire answer pipeline. In early development, they began with public question-answering datasets and used familiar text similarity metrics to get baseline signals.

## What went wrong

Ad hoc testing was insufficient for routine changes. High ROUGE scores could coexist with missing citations, and BERTScore could remain strong even when an answer invented a file name. The public datasets also had limited coverage of how employees actually phrased requests and the material they needed to find.

## How they fixed it

Dropbox added evaluation datasets derived from anonymized production queries from employee use. It separately built examples around commonly used internal content, including tables, images, and tutorials. Changes had to be tested before merge. A reusable grading template checked answers against context and sometimes a hidden reference. Engineers periodically compared judge results with manual labels and reviewed 5–10% of the regression suite for each release. Disagreements could lead them to revise prompts or refine their scoring. The test library retained the public datasets for baseline comparisons alongside the internal queries and content examples.

## Key takeaways

- Test source attribution as its own requirement.
- Calibrate automated graders with human-reviewed examples.

## Evidence

**T2**

The engineering post describes Dropbox's internal workflow and gives examples of errors missed by conventional text metrics.

## Source

[Ranjitha Gurunath Kulkarni](https://dropbox.tech/machine-learning/practical-blueprint-evaluating-conversational-ai-at-scale-dash) · Dropbox · 2025-10-02
