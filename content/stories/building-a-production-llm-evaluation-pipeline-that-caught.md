---
id: "building-a-production-llm-evaluation-pipeline-that-caught"
title: "Production samples caught regressions a fixed eval set could miss"
author: "Safkat Nirjash"
organization: "Safkat Nirjash"
date: "2026-05-09"
url: "https://nirjash.com/writing/llm-evaluation-pipeline-case-study"
source_type: "engineering-blog"
industries: ["retail-ecommerce"]
problem_types: ["production-monitoring-drift", "evaluation-measurement"]
software_types: ["llm-evaluation-harness", "rag-enterprise-search"]
platforms_used: ["openai", "openai-gpt-4"]
engagement_phases: ["evaluation-hardening"]
summary: "A loyalty and gifting platform added a golden evaluation set and sampled live traffic after degraded answers reached users."
key_takeaways: ["Include prior failure cases and routine production questions.", "Sample live inputs to detect shifts outside the fixed set."]
evidence_tier: "T2"
evidence_note: "Safkat Nirjash reports observed regressions and compares fixed-set evaluation with anonymized production sampling. The platform is unnamed."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

A production retrieval-augmented agent supported financial extraction, loyalty recommendations, and forecasting. The team regularly changed prompts, model versions, retrieval configuration, and the documents available to the system. Before adding a dedicated evaluation pipeline, it relied on code review, integration testing, and basic workflow checks in staging.

## What went wrong

Those checks showed the system was running but failed to measure output quality. Stakeholders sometimes noticed incorrect reports or questionable recommendations before the team detected degradation. The team estimated roughly 14 days of degraded output reached users over six months before the framework. Later tests showed varied failures, including output format changes after a model update and weaker retrieval precision after changing chunk size.

## How they fixed it

The team assembled 200 examples spanning routine questions, prior failures and unusual formats, and deliberately difficult cases. Each case included its expected answer or behavior and relevant scoring criteria. Change-triggered runs exercised the fixed set, and a daily run scored an anonymized sample of production traffic. The team reported that sampling caught changes in partner transaction formats and seasonal vocabulary that the fixed dataset alone would have missed. The model update that hurt output format compliance was detected within 20 minutes of the evaluation trigger.

## Key takeaways

- Include prior failure cases and routine production questions.
- Sample live inputs to detect shifts outside the fixed set.

## Evidence

**T2**

Safkat Nirjash reports observed regressions and compares fixed-set evaluation with anonymized production sampling. The platform is unnamed.

## Source

[Safkat Nirjash](https://nirjash.com/writing/llm-evaluation-pipeline-case-study) · Safkat Nirjash · 2026-05-09
