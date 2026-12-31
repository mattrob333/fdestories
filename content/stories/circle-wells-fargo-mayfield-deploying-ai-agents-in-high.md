---
id: "circle-wells-fargo-mayfield-deploying-ai-agents-in-high"
title: "Why credit outcomes arrive too late for rapid agent evaluation"
author: "ZenML"
organization: "ZenML"
date: "unknown"
url: "https://www.zenml.io/llmops-database/deploying-ai-agents-in-high-risk-finance-and-legal-operations"
source_type: "case-study"
industries: ["financial-services"]
problem_types: ["evaluation-measurement", "audit-evidence-governance"]
software_types: ["agentic-workflow", "audit-agent-assurance"]
platforms_used: []
engagement_phases: ["discovery-scoping", "evaluation-hardening"]
summary: "ZenML describes delayed feedback in credit decisions and a parallel review method for comparing agent recommendations with compliance analysts."
key_takeaways: ["Distinguish immediate reviewer agreement from eventual credit performance.", "Record which model and harness produced each recommendation."]
evidence_tier: "T5"
evidence_note: "ZenML summarizes an executive discussion. It gives no measured loan performance for an autonomous underwriting system or evidence that shadow comparisons resolve delayed credit labels."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Circle and Wells Fargo executives discussed why experience with coding agents translates unevenly to finance and legal work. Developers can run tests and inspect a change soon after an agent produces it. An underwriter may wait years to observe the outcome of a decision.

## What went wrong

Wells Fargo described a loan or credit card decision whose outcome might only become clear five years later, when the borrower repays or defaults. That delay limits how quickly a team can evaluate a change against actual borrower outcomes.

Agreement with a reviewer supplies a timely comparison but cannot establish how a loan will perform over its lifetime.

## How they fixed it

Circle reports holding model choice, harness settings and outside variability steady to narrow investigations when evaluation results change. The account also describes an approach to compliance review that lets teams compare recommendations without exposing customers to experimental decisions.

In the shadow workflow, an agent processes the same inbound case as an analyst. The organization compares their decisions and uses the differences as feedback.

## Key takeaways

- Distinguish immediate reviewer agreement from eventual credit performance.
- Record which model and harness produced each recommendation.

## Evidence

**T5** ZenML summarizes an executive discussion. It gives no measured loan performance for an autonomous underwriting system or evidence that shadow comparisons resolve delayed credit labels.

## Source

[ZenML](https://www.zenml.io/llmops-database/deploying-ai-agents-in-high-risk-finance-and-legal-operations) · ZenML · unknown
