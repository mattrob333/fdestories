---
id: "safety-of-a-large-language-model-based-clinical-decision"
title: "Safety of an LLM decision support tool across 16 Kenyan primary care clinics"
author: "Ambrose Agweyu, Paul Mwaniki, Wilkister Musau, Robert Korom, Lynda Isaaka, Conrad Wanyama, Sarah Kiptinness, Najib Adan, Mira Emmanuel-Fabula, Bilal A. Mateen"
organization: "Penda Health"
date: "2026-03-10"
url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13246507/"
source_type: "research-paper"
industries: ["healthcare"]
problem_types: ["hallucination-reliability", "evaluation-measurement", "user-adoption-change-mgmt"]
software_types: ["clinical-workflow-automation", "copilot-assistant"]
platforms_used: ["openai"]
engagement_phases: ["production-rollout", "evaluation-hardening"]
summary: "Physicians reviewed 1,469 records from an LLM decision support system embedded in the medical record at 16 primary care clinics in Kenya. Guidance mostly matched local guidelines, but 7.8% of encounters contained actively harmful recommendations."
key_takeaways: ["Guideline alignment of 99% coexisted with actively harmful recommendations in 7.8% of encounters.", "Measure what reaches final notes, since 67 harmful recommendations appeared in final documentation.", "Run local, real-world safety review with trained physicians before scaling."]
evidence_tier: "T1"
evidence_note: "A peer-reviewed retrospective study in Nature Health with physician panel review of 1,469 records. It measures documentation and advice quality and does not confirm patient-level outcomes."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Penda Health runs outpatient facilities in Nairobi and Kiambu counties, Kenya, staffed mainly by clinical officers. An LLM clinical decision support tool was built into the cloud electronic health record. A button in the workflow sent de-identified visit data to the OpenAI API (ChatGPT 4o) with one of four system prompts and returned feedback in a text box. Clinicians could use or ignore it and kept full authority over decisions. The study reviewed records from July to September 2024, assessing encounters that used the comprehensive consult prompt.

## What went wrong

A panel of trained physicians found hallucinations in 50 encounters (3.4%), most often misexpanded acronyms or drug names. Clinical management guidance aligned with local guidelines in 1,455 encounters (99%). Safety review still identified actively harmful recommendations in 115 encounters (7.8%), and 67 such recommendations appeared in the final documentation. Clinicians did not modify their documentation in 917 encounters (62%). The tool also helped: risk present in the clinician's initial notes was fully mitigated in 118 encounters (8.0%). The authors describe an asymmetry in how harmful and beneficial outputs were adopted.

## Response and open gaps

The study is a retrospective evaluation and the reviewed text does not report a shipped fix for the harmful recommendations. The authors call for usability optimization, local guardrails and prospective trials to confirm patient benefit. Their introduction also notes that models trained mostly on data from elsewhere can miss local epidemiology and resource availability, and cites earlier Kenyan user research in which suggestions of unavailable or off-protocol drugs reduced clinician confidence.

## Key takeaways

- Guideline alignment of 99% coexisted with actively harmful recommendations in 7.8% of encounters.
- Measure what reaches final notes, since 67 harmful recommendations appeared in final documentation.
- Run local, real-world safety review with trained physicians before scaling.

## Evidence

**T1** — A peer-reviewed retrospective study in Nature Health with physician panel review of 1,469 records. It measures documentation and advice quality and does not confirm patient-level outcomes.

## Source

[Ambrose Agweyu, Paul Mwaniki, Wilkister Musau, Robert Korom, Lynda Isaaka, Conrad Wanyama, Sarah Kiptinness, Najib Adan, Mira Emmanuel-Fabula, Bilal A. Mateen](https://pmc.ncbi.nlm.nih.gov/articles/PMC13246507/) · Penda Health · 2026-03-10
