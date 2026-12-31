---
id: "automating-evaluation-of-ai-text-generation-in-healthcare"
title: "Testing a faster way to grade clinical summaries"
author: "Emma Croxford"
organization: "University of Wisconsin-Madison"
date: "2025-05-06"
url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12045442/"
source_type: "research-paper"
industries: ["healthcare"]
problem_types: ["evaluation-measurement", "llm-as-judge-bias"]
software_types: ["llm-evaluation-harness", "clinical-workflow-automation"]
platforms_used: ["openai"]
engagement_phases: ["evaluation-hardening"]
summary: "Researchers compared automated judges with clinician ratings of electronic record summaries after conventional text metrics showed poor agreement with human evaluation."
key_takeaways: ["Score omissions separately from unsupported statements in clinical summaries.", "Measure agreement with clinicians before relying on faster automated reviews."]
evidence_tier: "T2"
evidence_note: "The medRxiv preprint reports a median score difference of zero for the leading judge. That statistic can coexist with disagreements on individual summaries."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

A clinical summary may combine information from several documents into a statement that appears nowhere verbatim in the record. Croxford and colleagues had developed a nine-part instrument for judging this work. Clinicians using it took an average of ten minutes to evaluate a summary, making repeated comparisons expensive in expert time.

## What went wrong

ROUGE and BERTScore correlated poorly with human assessments in the researchers’ prior medical work. A measure of textual similarity could miss an unsupported assertion or fail to recognize a sound inference across documents. The team needed to capture both the accuracy of statements that appeared and the completeness of information carried forward.

## How they fixed it

The researchers tested language models as judges against human ratings on the same instrument. They compared reasoning models with other models and multi-agent workflows. GPT-o3-mini achieved the highest reported intraclass correlation with human evaluators at 0.818 and completed evaluations in 22 seconds. They also checked agreement on a separate problem summarization task.

## Key takeaways

- Score omissions separately from unsupported statements in clinical summaries.
- Measure agreement with clinicians before relying on faster automated reviews.

## Evidence

**T2** The medRxiv preprint reports a median score difference of zero for the leading judge. That statistic can coexist with disagreements on individual summaries.

## Source

[Emma Croxford](https://pmc.ncbi.nlm.nih.gov/articles/PMC12045442/) · University of Wisconsin-Madison · 2025-05-06
