---
id: "evaluation-of-electronic-health-record-integrated"
title: "What physicians found missing from AI chart summaries"
author: "Nicolas M. Kahl"
organization: "npj Health Systems"
date: "2026-01-28"
url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13354172/"
source_type: "research-paper"
industries: ["healthcare"]
problem_types: ["hallucination-reliability", "evaluation-measurement"]
software_types: ["clinical-workflow-automation"]
platforms_used: []
engagement_phases: ["evaluation-hardening", "production-rollout"]
summary: "Physicians reviewing AI chart summaries in an electronic health record reported missing information more often than hallucinations. They also reported input limits, confusing details, and incorrect statements."
key_takeaways: ["Track omission separately from erroneous additions.", "Include cases where clinically relevant evidence lies outside the input limit."]
evidence_tier: "T1"
evidence_note: "The peer-reviewed study analyzes prospective physician feedback. Its counts describe coded feedback and do not estimate prevalence across all summaries."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

A study collected physician feedback on an electronic health record tool that summarizes clinical notes. The tool was available as part of chart review. Physicians could provide structured feedback and add free text, which physician informaticists coded to identify what users found useful and where the summaries caused problems.

## What went wrong

Of 208 summaries with structured feedback, 147 also had free-text feedback from 10 physicians. Omissions were coded 46 times, token limits 27 times, confusing information 20 times, and hallucinations or erroneous information five times. One example showed the summary and source note disagreeing about the severity of aortic stenosis.

## Response and open gaps

The study highlighted completeness as an area requiring improvement. The current workflow leaves verification responsibility with the physician. A practical evaluation would read each summary alongside its underlying notes and record omitted clinically pertinent details separately from unsupported statements. Testing should also cover the summaries produced when input limits restrict the notes available for review.

## Key takeaways

- Track omission separately from erroneous additions.
- Include cases where clinically relevant evidence lies outside the input limit.

## Evidence

**T1**. The peer-reviewed study analyzes prospective physician feedback. Its counts describe coded feedback and do not estimate prevalence across all summaries.

## Source

[Nicolas M. Kahl](https://pmc.ncbi.nlm.nih.gov/articles/PMC13354172/) · npj Health Systems · 2026-01-28
