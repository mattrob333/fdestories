---
id: "objectify-don-t-delete-complaint-derived-evaluation-of"
title: "Rewriting clinician complaints into questions an LLM judge can grade"
author: "Nikita Gupta"
organization: "Suki AI"
date: "2026-11-14"
url: "https://arxiv.org/abs/2611.19525v1"
source_type: "research-paper"
industries: ["healthcare"]
problem_types: ["llm-as-judge-bias", "evaluation-measurement", "hallucination-reliability"]
software_types: ["llm-evaluation-harness", "ambient-clinical-documentation"]
platforms_used: []
engagement_phases: ["evaluation-hardening"]
summary: "Asking an LLM judge one broad complaint question caught planted defects in clinical notes but also flagged 70% of unmodified references. Scoped section-pair questions raised Youden's J from 0.30 to 0.72."
key_takeaways: ["Measure a judge's false alarms on clean notes as well as its recall on planted defects.", "Split compound complaints into scoped yes or no decisions before judging.", "Keep defect counts per span instead of one pass or fail bit per note."]
evidence_tier: "T2"
evidence_note: "An arXiv preprint abstract by a single author. It uses planted defects, clinician-reviewed labels and 1,446 production notes."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Nikita Gupta studies how to evaluate AI-generated clinical notes. ROUGE measures word overlap with a reference, and expert checklists reflect what committees think matters, so neither captures what clinicians complain about. The pipeline mines criteria from complaints, rewrites them into scoped decisions, and runs LLM judges on defects planted into ACI-bench reference notes and on production notes.

## What went wrong

The complaints raised most often tend to bundle several questions, so no single yes or no judgment can grade them as written, and filtering for enforceable criteria drops them. Given such a complaint as one broad question, the judges still found every planted defect but also flagged 70% of the unperturbed reference notes. Reference metrics moved by at most 0.037 across the planted defects. Clinician-reviewed labels also found problems in the gold standard itself: 32 of 40 notes contained hallucinations and all 40 omitted discussed facts.

## How they fixed it

The author added an objectification step that rewrites composite criteria into scoped, determinate decisions, with one section-pair question per call. Youden's J rose from 0.30 to 0.72, a gain of 0.19 to 0.26 when prompt effort was matched. Objectified judges located violations with median recall of 0.95 across eleven planted defect types. On 1,446 production notes, mean defect burden fell at every clinician rating step, a small association with rho of -0.15. The benchmark is released as ACI-Defect.

## Key takeaways

- Measure a judge's false alarms on clean notes as well as its recall on planted defects.
- Split compound complaints into scoped yes or no decisions before judging.
- Keep defect counts per span instead of one pass or fail bit per note.

## Evidence

**T2**: An arXiv preprint abstract by a single author. It uses planted defects, clinician-reviewed labels and 1,446 production notes.

## Source

[Nikita Gupta](https://arxiv.org/abs/2611.19525v1) · Suki AI · 2026-11-14
