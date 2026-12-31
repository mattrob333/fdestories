---
id: "ufonia-safe-deployment-of-clinical-conversational-ai"
title: "Ufonia tests clinical voice agents with simulated patients"
author: "ZenML Engineering"
organization: "ZenML"
date: "unknown"
url: "https://www.zenml.io/llmops-database/safe-deployment-of-clinical-conversational-ai-through-simulation-based-testing"
source_type: "case-study"
industries: ["healthcare"]
problem_types: ["evaluation-measurement", "security-compliance-rbac"]
software_types: ["voice-ai", "clinical-workflow-automation", "llm-evaluation-harness"]
platforms_used: ["google-gemini"]
engagement_phases: ["evaluation-hardening"]
summary: "Ufonia built Dora for clinical calls such as post-operative follow-ups and pre-operative checks."
key_takeaways: ["Define hazards with clinicians before choosing a scoring rule.", "Measure missed hazards separately and compare automated judgments with expert labels."]
evidence_tier: "T5"
evidence_note: "ZenML summarizes a Ufonia presentation. The reported F1 measures agreement on the labeled hazard corpus."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Ufonia built Dora for clinical calls such as post-operative follow-ups and pre-operative checks. Its team needed a way to evaluate changes before speaking with patients, because an unsafe response cannot be taken back after the call. The ZenML case study describes how the team built those checks around defined clinical hazards.

## What went wrong

Ordinary staged rollouts provide little help for a spoken mistake that has already reached a patient. The team needed to detect behaviors such as missing a red-flag symptom, inventing a medical answer or failing to acknowledge distress. Reviewing thousands of conversations manually also required expertise that the engineering team could not supply on its own.

## How they fixed it

Ufonia built Matrix to run Dora against PatBot, a simulated patient following a clinical scenario. BevJudge then scored the resulting conversation against hazards defined with clinicians. Ten clinicians labeled a 240-example reference corpus, and the best reported judge reached 0.96 F1. The team used different weights for misses and false alarms when optimizing prompts.

## Key takeaways

- Define hazards with clinicians before choosing a scoring rule.
- Measure missed hazards separately and compare automated judgments with expert labels.

## Evidence

**T5**. ZenML summarizes a Ufonia presentation. The reported F1 measures agreement on the labeled hazard corpus.

## Source

[ZenML Engineering](https://www.zenml.io/llmops-database/safe-deployment-of-clinical-conversational-ai-through-simulation-based-testing) · ZenML · unknown
