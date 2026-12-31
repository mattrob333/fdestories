---
id: "edge-hosted-llm-assisted-nicu-discharge-summary"
title: "Cutting omissions in LLM-drafted NICU discharge summaries"
author: "Harpreet Singh, Ravneet Kaur, Satish Saluja, Su Jin Cho, Yao Sun, Ryan M. McAdams"
organization: "PubMed Central"
date: "2026-05-25"
url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13257403/"
source_type: "research-paper"
industries: ["healthcare"]
problem_types: ["hallucination-reliability", "evaluation-measurement", "data-quality-silos"]
software_types: ["clinical-workflow-automation"]
platforms_used: ["openai"]
engagement_phases: ["data-integration", "prototype-poc", "evaluation-hardening"]
summary: "A Level III NICU study of 401 admissions scored LLM-drafted discharge summaries on a 72-field clinician rubric and used omission feedback to refine prompts, lowering omissions per patient from 2.484 to 1.807."
key_takeaways: ["Score generated clinical documents field by field against a rubric that clinicians define.", "Feed measured omissions back into prompt revision and track the rate per patient.", "Treat scores from an LLM-based evaluator as one signal that still needs clinical validation."]
evidence_tier: "T1"
evidence_note: "Peer-reviewed implementation and evaluation study at a single NICU. Quality scores came from an LLM-based evaluator guided by a clinician-defined rubric."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Harpreet Singh and co-authors built MORPHEUS, an edge-hosted pipeline that drafts neonatal intensive care discharge summaries in a Level III NICU in India. It combines bedside physiologic data with a structured electronic medical record. Orchestration and preprocessing run on NVIDIA Jetson AGX Orin hardware, while text generation calls the gpt-4o-mini API. Of 549 admissions screened between October 2024 and November 2025, 401 met the inclusion criteria.

## What went wrong

NICU records are highly templated yet inconsistently completed. Key events can sit inside long nursing notes, vital sign logs and diagnostic reports, and phrases repeat over time. A summary generated from that material risks omissions, timeline inconsistencies and statements the record cannot support. Incomplete discharge summaries can lead to missed follow-up and patient harm. The study measured an omission burden of 2.484 per patient before the later prompt iteration.

## How they fixed it

The team organised evaluation around 72 fields across 14 section contexts, scored for accuracy, completeness, actionability, coherence and non-hallucination. They used omission feedback to refine prompts over several iterations, without updating model weights. Omissions per patient fell to 1.807 in the later iteration, and quality scores moved in a positive direction. Within this rubric, generated summaries scored higher than clinician-written ones, for example 0.91 against 0.67 on completeness. Omissions were reduced but remained, and these comparisons come from the study's own structured evaluation framework.

## Key takeaways

- Score generated clinical documents field by field against a rubric that clinicians define.
- Feed measured omissions back into prompt revision and track the rate per patient.
- Treat scores from an LLM-based evaluator as one signal that still needs clinical validation.

## Evidence

**T1**: Peer-reviewed implementation and evaluation study at a single NICU. Quality scores came from an LLM-based evaluator guided by a clinician-defined rubric.

## Source

[Harpreet Singh, Ravneet Kaur, Satish Saluja, Su Jin Cho, Yao Sun, Ryan M. McAdams](https://pmc.ncbi.nlm.nih.gov/articles/PMC13257403/) · PubMed Central · 2026-05-25
