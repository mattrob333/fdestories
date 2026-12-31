---
id: "automated-clinical-summary-generation-from-interrai"
title: "Codebook enrichment and RAG for summaries of interRAI aged care assessments"
author: "Mahfuz Rahman"
organization: "University of Auckland"
date: "2026-12-21"
url: "https://arxiv.org/abs/2612.34436v1"
source_type: "research-paper"
industries: ["healthcare"]
problem_types: ["hallucination-reliability", "evaluation-measurement", "semantic-business-logic"]
software_types: ["clinical-workflow-automation"]
platforms_used: ["openai"]
engagement_phases: ["evaluation-hardening", "prototype-poc"]
summary: "A study of 560 GPT-4.1 summaries of New Zealand interRAI assessments found that Codebook enrichment improved quality and reduced major hallucinations. Adding retrieval gave no consistent benefit and introduced unverified assumptions."
key_takeaways: ["Translate coded assessment items into readable text before summarizing them.", "Test retrieval augmentation per care setting, since major hallucinations rose in long-term care.", "Keep expert review, which caught assumption-making that automated metrics missed."]
evidence_tier: "T2"
evidence_note: "An arXiv preprint abstract reporting a multi-method evaluation on 80 main-study patients and 40 bias-analysis patients. It is not a report of clinical deployment."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

New Zealand mandates interRAI assessments for publicly funded home and residential aged care. Each record holds hundreds of item responses and algorithm-generated scores, which is hard for non-specialists to read and difficult for language models. The study generated 560 summaries with GPT-4.1 across Home Care and Long-Term Care Facility settings, three data preparation approaches and two audiences.

## What went wrong

The raw structured record was a weak input for summarization. Adding retrieval-augmented generation on top of enriched data did not give a consistent gain: it slightly reduced major hallucinations in Home Care but increased them in Long-Term Care Facility summaries. Expert review identified assumption-making in the retrieval summaries that automated metrics did not detect. The authors describe a tendency of retrieval to fill gaps with plausible but unverified assumptions.

## How they fixed it

The researchers built a purpose-made Codebook that converts interRAI data into human-readable text before generation. This raised mean quality scores by about 9%, to 3.82 out of 5 for Home Care and 3.92 for Long-Term Care Facility settings, and reduced major hallucinations by 35 to 39%. Evaluation combined automated error analysis, a modified PDQI-9 instrument, semantic similarity and expert clinical review. No systematic ethnic bias was detected between Māori and European patients. The authors advise careful human evaluation before retrieval is used clinically.

## Key takeaways

- Translate coded assessment items into readable text before summarizing them.
- Test retrieval augmentation per care setting, since major hallucinations rose in long-term care.
- Keep expert review, which caught assumption-making that automated metrics missed.

## Evidence

**T2** — An arXiv preprint abstract reporting a multi-method evaluation on 80 main-study patients and 40 bias-analysis patients. It is not a report of clinical deployment.

## Source

[Mahfuz Rahman](https://arxiv.org/abs/2612.34436v1) · University of Auckland · 2026-12-21
