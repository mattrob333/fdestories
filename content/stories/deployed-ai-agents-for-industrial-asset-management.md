---
id: "deployed-ai-agents-for-industrial-asset-management"
title: "How IBM linked equipment alerts to maintenance orders"
author: "Nianjun Zhou, Dhaval Patel, Anamitra Bhattacharyya"
organization: "IBM Research"
date: "2026-01-20"
url: "https://research.ibm.com/publications/deployed-ai-agents-for-industrial-asset-management-codereact-framework-for-event-analysis-and-work-order-automation"
source_type: "research-paper"
industries: ["manufacturing"]
problem_types: ["data-quality-silos", "workflow-orchestration"]
software_types: ["agentic-workflow"]
platforms_used: ["ibm-maximo"]
engagement_phases: ["data-integration", "production-rollout"]
summary: "IBM used structured records and executable Python to connect industrial alerts with work order analysis in Maximo."
key_takeaways: ["Keep equipment and work order data in a common form that analysis functions can use.", "Test whether reasoning adds value by comparing results with code execution alone."]
evidence_tier: "T1"
evidence_note: "The conference abstract reports tests on 36 maintenance requests. Site engineers separately estimated that diagnosis was 25–40% faster in production."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

At a data center, site engineers needed to diagnose problems across pumps, air handling units, chillers and other equipment. An alert could tell them something had happened. Planning maintenance also required looking back through work orders for related events and deciding whether several jobs could be done together.

## What went wrong

Inconsistent maintenance records and fragmented event data made it difficult to anticipate failures. The people responsible for the equipment had limited access to specialists who could analyze those records. That left engineers reacting to problems even when the history contained useful seasonal patterns.

## How they fixed it

IBM mapped alerts and work orders into structured business objects. In CodeReAct, an engineer could ask a question in ordinary language and the agent could execute Python during its reasoning cycle. The result of a calculation informed the next step. Functions handled tasks such as forecasting and finding related anomalies. The researchers also varied model temperature and added a reflection step to improve task completion.

## Key takeaways

- Keep equipment and work order data in a common form that analysis functions can use.
- Test whether reasoning adds value by comparing results with code execution alone.

## Evidence

**T1** The conference abstract reports tests on 36 maintenance requests. Site engineers separately estimated that diagnosis was 25–40% faster in production.

## Source

[Nianjun Zhou, Dhaval Patel, Anamitra Bhattacharyya](https://research.ibm.com/publications/deployed-ai-agents-for-industrial-asset-management-codereact-framework-for-event-analysis-and-work-order-automation) · IBM Research · 2026-01-20
