---
id: "rapid-comparative-evaluation-of-two-ambient-ai"
title: "Two ambient scribes matched on note accuracy while most visits still went without one"
author: "David A. Dorr et al."
organization: "Journal of the American Medical Informatics Association"
date: "2026-11-24"
url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13897578/"
source_type: "research-paper"
industries: ["healthcare"]
problem_types: ["user-adoption-change-mgmt", "evaluation-measurement", "production-monitoring-drift"]
software_types: ["ambient-clinical-documentation", "clinical-workflow-automation"]
platforms_used: ["abridge"]
engagement_phases: ["evaluation-hardening", "production-rollout", "adoption-training"]
summary: "A learning health system compared the Abridge and Nabla ambient scribes across 100 providers over 90 days. Both reached the same note element accuracy in simulated encounters, AI was used in 35.7% of visits, and an early gain in same-day chart closure faded."
key_takeaways: ["Measure usage per visit alongside satisfaction, because a positive provider score coexisted with adoption below 40%.", "Track efficiency effects past the first period, since the early chart closure gain was attenuated.", "Head-to-head trials can separate products whose accuracy scores match but whose usability and speech recognition differ."]
evidence_tier: "T1"
evidence_note: "Author manuscript of a JAMIA article reporting a cluster randomized crossover evaluation with standardized simulated encounters. Only the abstract and early methods were available for this entry."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

David A. Dorr and colleagues ran a rapid learning health system evaluation of two ambient AI scribe products, Abridge and Nabla. It covered 100 providers in outpatient and emergency settings over 90 days, combining a cluster randomized crossover with analysis of use, EHR workflow measures and standardized simulated encounters for documentation quality and safety. Providers were stratified by setting, by primary versus specialty care, and by adult versus pediatric care, and were given a week to learn each system.

## What went wrong

Documentation support did not translate into routine use. Across 16,479 clinical encounters the scribe was used in 35.7% of visits, and the authors attribute adoption below 40% to the trade-off between help with documentation and the burden of verifying the draft. Total EHR time fell by about 5 minutes per day. Same-day chart closure rose by about 5% during the initial crossover period, and that effect then attenuated.

The two systems also differed in ways an accuracy score did not show. Both achieved 76% note element accuracy in simulated encounters with minimal risk for harm, yet Nabla had higher automated speech recognition error rates.

## Response and open gaps

The evaluation itself was the response. It compared the tools directly, and clinicians preferred Abridge 3 to 1, with usability scores of 78.5 against 73. Provider experience was positive, with a Net Promoter Score of 53. The authors conclude that ongoing monitoring of efficiency, documentation quality and use patterns is essential.

The available text does not describe a change that raised adoption, shortened verification or restored the chart closure gain. Those remain open, so a team repeating this design should plan who reviews the usage and quality measures after the trial window ends.

## Key takeaways

- Measure usage per visit alongside satisfaction, because a positive provider score coexisted with adoption below 40%.
- Track efficiency effects past the first period, since the early chart closure gain was attenuated.
- Head-to-head trials can separate products whose accuracy scores match but whose usability and speech recognition differ.

## Evidence

**T1**: Author manuscript of a JAMIA article reporting a cluster randomized crossover evaluation with standardized simulated encounters. Only the abstract and early methods were available for this entry.

## Source

[David A. Dorr et al.](https://pmc.ncbi.nlm.nih.gov/articles/PMC13897578/) · Journal of the American Medical Informatics Association · 2026-11-24
