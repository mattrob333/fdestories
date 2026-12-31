---
id: "hill-climbing-how-we-built-enterprise-ai-agents-workflow"
title: "How ServiceNow measured service-desk agent resolution quality"
author: "Bhagirath Addepalli, Nitin Aggarwal, and Srinivas Sunkara"
organization: "ServiceNow"
date: "2026-10-23"
url: "https://www.servicenow.com/br/workflow/ai/hill-climbing-how-we-built-enterprise-ai-agents.html"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "llm-as-judge-bias"]
software_types: ["itsm-case-resolution", "llm-evaluation-harness"]
platforms_used: ["servicenow"]
engagement_phases: ["evaluation-hardening", "production-rollout"]
summary: "ServiceNow evaluated its L1 service-desk agent using immediate automated grading and later ticket outcomes. The team tracked deflection alongside resolution quality to catch changes that improved only one measure."
key_takeaways: ["Track deflection and resolution quality together.", "Calibrate quick grading against later outcomes such as reopened tickets."]
evidence_tier: "T2"
evidence_note: "ServiceNow describes the evaluation process used to develop its L1 AI Specialist. The excerpt explains the measurement obstacles and controls without quantified outcome gains."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

ServiceNow's L1 Service Desk AI Specialist was built to resolve incidents end to end and hand off cases it could not handle reliably. ServiceNow describes customer instances with different knowledge bases, ticket mixes, and closure habits. These differences make broad performance judgments difficult when tests omit representative cases or combine results across customers.

## What went wrong

The team faced a delay between issuing a resolution and learning whether it worked. A ticket can be reopened after an immediate evaluation viewed its answer favorably. Optimizing the share of incidents handled without a human can degrade resolution quality, while allowing the agent to resolve only simple cases can leave service-desk workloads largely unchanged.

## How they fixed it

ServiceNow built test sets from closed incidents and retained each customer's own knowledge boundary. It compared automated grades with expert assessments, repeated grading to test stability, and fed later results back into the incident library and reviewer. Experiments used documented hypotheses and had to improve familiar and unseen cases before advancing.

## Key takeaways

- Track deflection and resolution quality together.
- Calibrate quick grading against later outcomes such as reopened tickets.

## Evidence

**T2**. ServiceNow describes the evaluation process used to develop its L1 AI Specialist. The excerpt explains the measurement obstacles and controls without quantified outcome gains.

## Source

[Bhagirath Addepalli, Nitin Aggarwal, and Srinivas Sunkara](https://www.servicenow.com/br/workflow/ai/hill-climbing-how-we-built-enterprise-ai-agents.html) · ServiceNow · 2026-10-23
