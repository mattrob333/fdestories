---
id: "aws-field-workforce-safety-multi-agent"
title: "What a field crew needs before a job safety briefing"
author: "Nicholas Moore, Pankaj Bishnoi, Roshan Thomas, and Yogesh Chaturvedi"
organization: "AWS"
date: "2025-09-02"
url: "https://aws.amazon.com/blogs/industries/transforming-business-operations-with-multi-agent-systems-field-workforce-safety-ai-assistant/"
source_type: "engineering-blog"
industries: ["energy-utilities"]
problem_types: ["security-compliance-rbac", "field-safety-offline", "workflow-orchestration", "legacy-integration"]
software_types: ["work-order-safety-assessment", "agentic-workflow"]
platforms_used: ["aws-bedrock", "aws-bedrock-agents", "strands-agents", "aws-lambda", "anthropic-claude"]
engagement_phases: ["prototype-poc", "data-integration", "production-rollout", "security-governance"]
summary: "AWS proposes an assistant that combines weather, safety and emergency information. Separate reports can disagree about conditions at the job site."
key_takeaways: ["Show the location, timestamp and source for each input. Leave the decision to proceed with the supervisor.", "Test the briefing with missing weather data."]
evidence_tier: "T4"
evidence_note: "AWS supplies sample code for the briefing. It reports no field trial with a named crew."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

AWS for Industries (September 2, 2025) positions multi-agent systems for utilities field safety, citing about 150 electrical work fatalities per year in the US (ESFI, as cited) and mandatory pre-work risk assessment under OSHA (US), EU employer risk-assessment duties, and Australian workplace health and safety law. The solution is published as an open-source sample (aws-samples) and tested in us-east-1 with Claude 3 Sonnet on Bedrock.

## What went wrong

- **Pre-work hazard assessment is mandatory but slow.** Regulatory bodies require Job Safety Assessments (JSAs) and risk assessments before work, especially for high-risk electrical field work, yet technicians face limited situational awareness and restricted access to real-time data.
- **Pressure conflicts with compliance.** Technicians must deliver prompt service while adhering to strict safety protocols; isolation and delayed emergency response add risk in remote areas.
- **Single-source briefings miss hazards.** A work order alone does not carry current weather, site incident history, or emergency notices in the work area.

## How to respond

- **Supervisor + specialized worker agents.** The supervisor analyzes the work order, delegates to a Weather Forecast Agent, a Safety Officer Agent (reported incidents/hazards at the location) and an Emergency Management Agent (notices affecting operations), then consolidates a Job Safety Assessment.
- **Work-order-centric integration.** API Gateway triggers Lambda, which retrieves work orders from DynamoDB 'representing your Enterprise Asset Management (EAM) system' and invokes the supervisor; Cognito authenticates users and S3 serves static content.
- **Extensible by design.** The post sketches future multi-agent outage workflows (grid operations, maintenance planning, field crews, customer communications, analytics) with humans in the loop, reusing specialized agents across business units.

## Playbook steps

1. Scope the first agent to one regulated artifact (the JSA) with named data sources per sub-agent, not 'a safety copilot' in general.
2. Prove the EAM/work-order feed first — the reference uses DynamoDB as a stand-in; production needs the real asset/work-order system.
3. Test offline/degraded behavior explicitly: a safety briefing that requires live weather and emergency feeds must have a defined fallback when connectivity drops.
4. Treat 'humans in the loop' as a design requirement (the post's future-state), with the technician confirming the assessment before work starts.

## Key takeaways

- This is a reference/open-source solution with no named deploying utility and no safety or productivity outcome metrics; tested configuration was us-east-1 with Claude 3 Sonnet.
- The architecture is supervisor-coordinated decomposition: weather, safety-officer and emergency-management worker agents, each implemented with Lambda, consolidated into a Job Safety Assessment.
- The EAM integration is a placeholder in the sample (DynamoDB representing the EAM system) — the hardest production work, connecting real work orders, hazard history and alerts, is not demonstrated.
- The safety case is regulatory (OSHA/EU/Australia pre-work assessment duties), so the acceptance test is a defensible JSA, not a generic 'helpful briefing'.

## Evidence

**T4** — AWS supplies sample code for the briefing. It reports no field trial with a named crew.

## Source

[Nicholas Moore, Pankaj Bishnoi, Roshan Thomas, and Yogesh Chaturvedi](https://aws.amazon.com/blogs/industries/transforming-business-operations-with-multi-agent-systems-field-workforce-safety-ai-assistant/) · AWS · 2025-09-02
