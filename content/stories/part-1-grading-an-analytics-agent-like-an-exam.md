---
id: "part-1-grading-an-analytics-agent-like-an-exam"
title: "Grab grades fulfilment answers against their source tables"
author: "Xuejing Song and Raghav Garg"
organization: "Grab"
date: "2026-12-09"
url: "https://engineering.grab.com/part-1-grading-an-analytics-agent"
source_type: "engineering-blog"
industries: ["logistics-supply-chain"]
problem_types: ["evaluation-measurement", "semantic-business-logic"]
software_types: ["text-to-sql-analytics"]
platforms_used: ["slack"]
engagement_phases: ["evaluation-hardening", "data-integration"]
summary: "Grab's fulfilment agent passed 18 of 119 questions on its first exam. Analysts began grading the source and calculation behind each answer."
key_takeaways: ["Check the source even when the final value matches.", "Include questions that require clarification or refusal."]
evidence_tier: "T2"
evidence_note: "Grab reports a rise from 15.1% to 91.4% over four months. Changes to both the model and the exam prevent a controlled comparison."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Teams across Grab's delivery and mobility businesses could ask about fulfilment through Slack, BriX or another agent tool. The analyst responsible for a topic knew which table to use and which qualifications mattered. Colleagues asking the question had little reason to suspect a problem when the response sounded confident.

## What went wrong

An answer drawn from the wrong table sounded much like a correct answer. Important context lived in conversation threads and in analysts' heads. Even the test could give a misleading result if the expected answer was defective or a relative date moved between runs.

## How they fixed it

Analysts wrote reviewed domain documents with stable identifiers. They pinned dates and specified the expected source, filters, grain and value for each question. They graded a single attempt and checked the question itself before assigning a failure to an owner. Because the same tools could edit both documents and cases, analysts reviewed changes to keep expected answers out of the reference material.

## Key takeaways

- Check the source even when the final value matches.
- Include questions that require clarification or refusal.

## Evidence

**T2** Grab reports a rise from 15.1% to 91.4% over four months. Changes to both the model and the exam prevent a controlled comparison.

## Source

[Xuejing Song and Raghav Garg](https://engineering.grab.com/part-1-grading-an-analytics-agent) · Grab · 2026-12-09
