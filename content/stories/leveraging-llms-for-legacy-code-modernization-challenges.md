---
id: "leveraging-llms-for-legacy-code-modernization-challenges"
title: "Automated metrics failed to predict the quality of LLM comments on MUMPS and assembly"
author: "Colin Diggs et al."
organization: "MITRE"
date: "2024-11-22"
url: "https://arxiv.org/abs/2411.14971"
source_type: "research-paper"
industries: ["healthcare", "horizontal-enterprise"]
problem_types: ["legacy-code-modernization", "evaluation-measurement"]
software_types: ["code-engineering-ai", "legacy-code-modernization", "llm-evaluation-harness"]
platforms_used: []
engagement_phases: ["prototype-poc", "evaluation-hardening"]
summary: "MITRE researchers generated line-wise comments for a MUMPS electronic health records system and mainframe assembly applications. Human raters found the comments largely sound, but no automated metric correlated strongly with that quality."
key_takeaways: ["Direct prompting for code comments produced incomplete output and sometimes altered the code.", "Keep human review on each new legacy codebase until a metric is shown to track human judgment.", "Assess each legacy language separately, since assembly was harder than the overall result suggests."]
evidence_tier: "T2"
evidence_note: "arXiv preprint by a MITRE team reporting its own experiments on two legacy datasets. It has not been treated as peer reviewed."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

A MITRE team studied whether large language models can document legacy code well enough to support modernization. They used two real datasets: an electronic health records system written in MUMPS and open-source applications in IBM mainframe Assembly Language Code (ALC). The authors argue that documentation may help with translation, refactoring and maintenance even where direct code translation cannot be trusted for critical systems with no tolerance for error.

## What went wrong

Preliminary attempts with direct prompting often produced incomplete output and could perform unwanted operations, such as modifying the code before commenting on it. Evaluation was the second obstacle. Manual review of large numbers of comments is costly and has to be repeated on each new system, so the team tested automated measures, including code complexity and reference-based metrics. None correlated strongly enough with human ratings to predict or measure model performance. Assembly code also posed challenges.

## How they fixed it

For generation, the team designed a prompting strategy for line-wise comments that avoids incomplete generation and undesired code modification. For judging the output, they developed a rubric with subject-matter experts who had many years of legacy code experience. It scores completeness, readability, usefulness and hallucination. Under that rubric, comments for both MUMPS and ALC were generally hallucination-free, complete, readable and useful compared with ground-truth comments.

The prompting change addresses the generation defects. The metric problem is unresolved: the authors present their results as a baseline and call for better evaluation measures.

## Key takeaways

- Direct prompting for code comments produced incomplete output and sometimes altered the code.
- Keep human review on each new legacy codebase until a metric is shown to track human judgment.
- Assess each legacy language separately, since assembly was harder than the overall result suggests.

## Evidence

**T2**: arXiv preprint by a MITRE team reporting its own experiments on two legacy datasets. It has not been treated as peer reviewed.

## Source

[Colin Diggs et al.](https://arxiv.org/abs/2411.14971) · MITRE · 2024-11-22
