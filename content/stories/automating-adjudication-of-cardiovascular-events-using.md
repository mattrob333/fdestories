---
id: "automating-adjudication-of-cardiovascular-events-using"
title: "A two-stage study of cardiovascular event adjudication"
author: "Sonish Sivarajkumar, Kimia Ameri, Chuqin Li, Yanshan Wang, Min Jiang"
organization: "Eli Lilly and Company"
date: "2025-06-29"
url: "https://arxiv.org/html/2503.17222"
source_type: "research-paper"
industries: ["life-sciences"]
problem_types: ["unstructured-documents", "evaluation-measurement"]
software_types: ["clinical-trial-automation", "document-extraction-idp"]
platforms_used: []
engagement_phases: ["evaluation-hardening"]
summary: "Researchers built and evaluated a framework that extracts clinical events before classifying cardiovascular deaths using committee guidelines."
key_takeaways: ["Evaluate extraction and adjudication as separate steps.", "Keep adjudication results distinct from reasoning-quality scores."]
evidence_tier: "T2"
evidence_note: "The arXiv preprint reports evaluation on cardiovascular clinical trial data. It does not document a live rollout."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Clinical endpoint committees review information about cardiovascular events so clinical trials can assess treatment safety and effectiveness. The researchers used Eli Lilly and Company trial data focused on cardiovascular deaths. Their workflow drew on unstructured records such as clinical notes and laboratory results and needed to apply the committee's criteria to the extracted information.

## What went wrong

The authors identify inconsistent documentation, missing information, and differences in reviewer judgment as obstacles to manual chart review. Prior extraction approaches often addressed a narrower set of events than the full adjudication workflow. The automated system still made classification errors in its trial-data evaluation. The reported 0.68 adjudication accuracy is a direct limit on what can be concluded about its reliability.

## Response and open gaps

The researchers built a first stage to extract diagnoses, procedures, medications, and dates, followed by a stage that considered multiple reasoning paths against clinical endpoint committee guidelines. They reported an F1 score of 0.82 for extraction. They also introduced CLEART, an automated measure of reasoning quality. The split provides separate evidence about what information was retrieved and whether the final classification matched the evaluation reference. The authors evaluated the framework on trial data, with event extraction and adjudication reported as distinct outcomes.

## Key takeaways

- Evaluate extraction and adjudication as separate steps.
- Keep adjudication results distinct from reasoning-quality scores.

## Evidence

**T2**

The arXiv preprint reports evaluation on cardiovascular clinical trial data. It does not document a live rollout.

## Source

[Sonish Sivarajkumar, Kimia Ameri, Chuqin Li, Yanshan Wang, Min Jiang](https://arxiv.org/html/2503.17222) · Eli Lilly and Company · 2025-06-29
