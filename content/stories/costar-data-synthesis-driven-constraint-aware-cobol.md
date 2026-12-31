---
id: "costar-data-synthesis-driven-constraint-aware-cobol"
title: "Training compact models to summarize COBOL migration constraints"
author: "arXiv"
organization: "arXiv"
date: "unknown"
url: "https://arxiv.org/abs/2609.11332v1"
source_type: "research-paper"
industries: ["horizontal-enterprise"]
problem_types: ["legacy-code-modernization", "model-capability-gaps"]
software_types: ["legacy-code-modernization", "fine-tuning-mlops"]
platforms_used: []
engagement_phases: ["evaluation-hardening", "prototype-poc"]
summary: "The CoSTAR study synthesized execution-validated COBOL training examples and tested whether compact models could preserve migration constraints in section summaries."
key_takeaways: ["Validate synthesized training examples against execution.", "Evaluate whether summaries retain the declarations and constraints migration requires."]
evidence_tier: "T2"
evidence_note: "The supplied arXiv abstract reports public and confidential enterprise evaluations. It does not provide the enterprise systems or raw evaluation records."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

COBOL modernization teams use code summaries to understand legacy systems before migration. The CoSTAR study focuses on the section as the unit of summarization. Relevant details can depend on declarations outside the section being explained. The task is to produce an explanation that retains constraints engineers need when they move software to a new system.

## What went wrong

The authors identify scarcity of labeled COBOL section summaries and difficulty preserving migration constraints. Existing documentation can be missing as systems age and specialized expertise becomes harder to find. Compact models are attractive for locally hosted enterprise work, but the study tests whether they can meet the accuracy, completeness and concision requirements of migration support.

## How they fixed it

CoSTAR repurposed general programming tasks to synthesize COBOL code-summary pairs and checked the generated code through execution. It produced 3,764 validated training examples. The training approach supplemented target sections with relevant data declarations and natural-language explanations and used structured rationales guided by migration constraints. On the enterprise evaluation, the authors report that the trained Qwen3-8B model outperformed the deployed Qwen3-235B model on accuracy, completeness and concision.

## Key takeaways

- Validate synthesized training examples against execution.
- Evaluate whether summaries retain the declarations and constraints migration requires.

## Evidence

**T2**. The supplied arXiv abstract reports public and confidential enterprise evaluations. It does not provide the enterprise systems or raw evaluation records.

## Source

[arXiv](https://arxiv.org/abs/2609.11332v1) · arXiv · unknown
