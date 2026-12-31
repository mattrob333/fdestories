---
id: "cross-paradigm-audit-of-large-language-model-judges-for"
title: "Clinical text judges diverged from German expert ratings"
author: "Tabea M. G. Pakull, Sina Warmer, Kamyar Arzideh, Thomas Hilser, Bernadette Hosters, Hendrik Damm, Felix Nensa, Martin Schuler, Katarzyna Borys, Peter A. Horn, René Hosch, Christoph M. Friedrich"
organization: "npj Digital Medicine"
date: "2026-11-04"
url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13737126/"
source_type: "research-paper"
industries: ["healthcare"]
problem_types: ["llm-as-judge-bias", "evaluation-measurement"]
software_types: ["llm-evaluation-harness"]
platforms_used: []
engagement_phases: ["evaluation-hardening"]
summary: "Researchers audited six open-weight models as judges across four German clinical text datasets."
key_takeaways: ["Audit decisions at the criterion level.", "Check whether swapping candidate order changes the winner."]
evidence_tier: "T1"
evidence_note: "The peer-reviewed audit uses expert annotations from German clinical datasets. Its error figures come from a decision-impact analysis of the tested judge configurations."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Researchers audited six open-weight models as judges across four German clinical text datasets. Clinical experts supplied the reference labels for tasks including nursing documentation summarization, discharge summaries and patient letters. The audit examined individual ratings, comparisons between candidates and checks for clinical errors.

## What went wrong

Substituting the model judge for the expert panel changed 57.2% of pointwise categories and reversed 41.7% of pairwise winners in the decision-impact analysis. The substitution missed 10.2% of clinical errors. All judges showed position and identity bias, and alignment with experts varied by task and criterion.

## Response and open gaps

The researchers tried baseline, rules, demonstrations and ensemble configurations. They also changed candidate order and examined how judgment varied across repeated runs and levels of expert consensus. The authors recommend assessing how score differences affect decisions before setting deployment thresholds. Their experiments did not establish a configuration that reliably replaced expert review across the tasks studied.

## Key takeaways

- Audit decisions at the criterion level.
- Check whether swapping candidate order changes the winner.

## Evidence

**T1**. The peer-reviewed audit uses expert annotations from German clinical datasets. Its error figures come from a decision-impact analysis of the tested judge configurations.

## Source

[Tabea M. G. Pakull, Sina Warmer, Kamyar Arzideh, Thomas Hilser, Bernadette Hosters, Hendrik Damm, Felix Nensa, Martin Schuler, Katarzyna Borys, Peter A. Horn, René Hosch, Christoph M. Friedrich](https://pmc.ncbi.nlm.nih.gov/articles/PMC13737126/) · npj Digital Medicine · 2026-11-04
