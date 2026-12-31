---
id: "anterior-domain-native-llm-application-for-healthcare"
title: "Anterior put clinicians in the failure review loop for medical necessity decisions"
author: "Christopher Lovejoy"
organization: "Anterior"
date: "unknown"
url: "https://www.zenml.io/llmops-database/domain-native-llm-application-for-healthcare-insurance-administration"
source_type: "case-study"
industries: ["insurance", "healthcare"]
problem_types: ["semantic-business-logic", "evaluation-measurement", "hallucination-reliability"]
software_types: ["prior-authorization-automation", "llm-evaluation-harness", "decision-intelligence-platform"]
platforms_used: []
engagement_phases: ["evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "Anterior's medical necessity review system met ambiguous guideline language that model and pipeline changes did not fully resolve. Domain experts label failure modes and add knowledge that is tested before release, with a reported rise from 95% to 99% accuracy."
key_takeaways: ["Ask domain experts to label why an output failed as well as whether it failed.", "Pick the one or two metrics a customer cares about, such as false approvals.", "Test each expert knowledge addition against failure sets before production."]
evidence_tier: "T5"
evidence_note: "Third-party summary of a company presentation that the summary itself calls promotional. The evaluation method and dataset behind the 99% figure are not detailed."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Anterior is a New York-based clinician-led company whose system, Florence, reviews whether recommended treatments are medically necessary. Its customers are health insurers covering about 50 million lives in the United States. Christopher Lovejoy, a doctor turned AI engineer, presented the approach, summarized in ZenML's LLMOps database.

## What went wrong

A guideline question can hide several judgments. In the example of a 78-year-old patient recommended for knee arthroscopy, the system must decide whether there is documentation of unsuccessful conservative therapy for at least six weeks. What counts as conservative varies by context, unsuccessful needs a threshold between partial and full improvement, and six weeks of documentation may or may not be inferred from implicit continuation. Anterior reports that model and pipeline improvements alone reached a 95% baseline. It groups failures into medical record extraction, clinical reasoning and rules interpretation, and it treats false approvals as the primary concern.

## How they fixed it

The company built a dashboard showing the patient record and guidelines beside the system's decision and reasoning. Experts mark each output correct or incorrect and assign a failure mode from the shared ontology. Charts relate failure modes to critical metrics so work can be prioritized, and the labeled sets serve for targeted improvement and regression testing on real input distributions. Non-technical experts can also suggest knowledge base additions, which are evaluated automatically against those sets before deployment, sometimes allowing a same-day fix. A domain expert product manager coordinates the loop. The company reports reaching 99% accuracy on approving care requests.

## Key takeaways

- Ask domain experts to label why an output failed as well as whether it failed.
- Pick the one or two metrics a customer cares about, such as false approvals.
- Test each expert knowledge addition against failure sets before production.

## Evidence

**T5**: Third-party summary of a company presentation that the summary itself calls promotional. The evaluation method and dataset behind the 99% figure are not detailed.

## Source

[Christopher Lovejoy](https://www.zenml.io/llmops-database/domain-native-llm-application-for-healthcare-insurance-administration) · Anterior · unknown
