---
id: "lubu-labs-clinical-grade-patient-education-agent-with"
title: "A patient education error took three days to surface"
author: "ZenML Engineering"
organization: "ZenML"
date: "unknown"
url: "https://www.zenml.io/llmops-database/clinical-grade-patient-education-agent-with-langgraph-and-langsmith"
source_type: "case-study"
industries: ["healthcare"]
problem_types: ["hallucination-reliability", "production-monitoring-drift"]
software_types: ["clinical-workflow-automation", "rag-enterprise-search"]
platforms_used: ["langgraph", "langsmith", "postgres"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "Lubu Labs made clinician referrals depend on retrieval confidence and review flags after a delayed discovery during testing."
key_takeaways: ["Check the referral decision independently of the confidence conveyed by the wording.", "Preserve the evidence score and review decision when a patient resumes a conversation."]
evidence_tier: "T5"
evidence_note: "ZenML’s secondary account reports clinician validation of routing decisions at 80% accuracy. The reported reduction in unnecessary referrals does not measure missed escalations."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Lubu Labs built a conversational agent to explain dermatology findings from camera-based health scans. Patients could ask follow-up questions and return to the conversation later. The system needed to distinguish explanations supported by approved educational material from questions requiring a clinician. Reviewers also needed to reconstruct what information supported a reply.

## What went wrong

In an early test, a manual reviewer discovered a hallucination three days after the conversation. The model could sound confident even when retrieval had returned weak evidence. The team also lacked a clear programmatic way to determine when a question should leave the automated education workflow.

## How they fixed it

The team represented the conversation as a LangGraph state machine. Retrieval scored both similarity and source authority against a versioned knowledge base. A routing function examined confidence and review flags, sending cases below 0.7 to clinicians. PostgreSQL checkpoints preserved conversation state across visits, and LangSmith supported inspection. ZenML reports that threshold tuning reduced false positive reviews by 40%.

## Key takeaways

- Check the referral decision independently of the confidence conveyed by the wording.
- Preserve the evidence score and review decision when a patient resumes a conversation.

## Evidence

**T5** ZenML’s secondary account reports clinician validation of routing decisions at 80% accuracy. The reported reduction in unnecessary referrals does not measure missed escalations.

## Source

[ZenML Engineering](https://www.zenml.io/llmops-database/clinical-grade-patient-education-agent-with-langgraph-and-langsmith) · ZenML · unknown
