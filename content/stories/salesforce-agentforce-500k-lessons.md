---
id: "salesforce-agentforce-500k-lessons"
title: "Why Salesforce kept a handoff in its support agent"
author: "Bernard Slowey (SVP, Digital Customer Success), via Salesforce News"
organization: "Salesforce"
date: "2025-04-22"
url: "https://salesforce.com/news/stories/agentforce-customer-support-lessons-learned/"
source_type: "case-study"
industries: ["horizontal-enterprise"]
problem_types: ["user-adoption-change-mgmt", "evaluation-measurement", "stakeholder-alignment", "data-quality-silos", "workflow-orchestration"]
software_types: ["customer-support-automation", "agentic-workflow", "copilot-assistant"]
platforms_used: ["salesforce", "salesforce-agentforce", "salesforce-data-cloud"]
engagement_phases: ["discovery-scoping", "data-integration", "prototype-poc", "production-rollout", "adoption-training", "evaluation-hardening"]
summary: "Salesforce describes lessons from half a million customer conversations. Some requests need a person even when the assistant can keep talking."
key_takeaways: ["Define the conditions for transfer and pass the conversation history to the next person.", "Check whether customers have to repeat their request."]
evidence_tier: "T2"
evidence_note: "Salesforce reports that 4% of conversations went to human engineers. Its team deliberately preserved some transfers."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Salesforce News (2025-04-22) interviews Bernard Slowey, SVP of Digital Customer Success, about Agentforce as 'customer zero' — Salesforce's own Help site deployment, one of the world's largest agentic deployments at the time. The piece is vendor-authored but unusually specific about the 4% handoff philosophy and the content-ingestion foundation.

## What went wrong

- **Knowledge foundation.** An agent without unified, current help content hallucinates or deflects; fragmented sources across systems undercut personalization.
- **Off-topic / off-brand answers.** Without explicit coaching, agents comment on arbitrary topics instead of representing the company.
- **Handoff quality.** Some conversations (renewals) suit humans; forcing them through the agent damages trust.

## How they fixed it

- **Ingest the knowledge base first.** ~740,000 help-portal items via Data Cloud One before scaling agent use.
- **Coach like a new employee.** Phrases such as 'act in Salesforce's best interest' and topic boundaries in Agent Builder prompts.
- **Route by suitability, not just confidence.** Renewals go to live engineers by rule; 4% handoff is tuned as a mix, not minimized.
- **Mine handoffs.** Sticking-point analysis drives skill-set refinements.

## Playbook steps

1. Build the governed knowledge foundation (unified, current, searchable) before agent rollout; measure content coverage per intent.
2. Set guardrails as coaching prompts plus hard routing rules for human-suited topics.
3. Define success as resolution quality and handoff appropriateness — explicitly refuse to set 'lower handoffs' as a KPI.
4. Instrument every handoff with a reason and review them weekly to find knowledge gaps.

## Key takeaways

- 500,000+ conversations in a few months from the October 11, 2024 go-live, resolving more than 84% of questions on help.salesforce.com (editor's note: 1M+ by July 2025).
- Only 4% handed off to a human support engineer — and 'we do not aim to lower this rate; the 4% is purposeful.' The metric to optimize is the quality of the handoff mix, not the handoff rate.
- 'Good data is truly the greatest unlock to success' — nearly 740,000 pieces of help-portal content ingested via Data Cloud One gave Agentforce its knowledge foundation.
- Guardrails worked as coaching: instructing Agentforce to prioritize Salesforce's interests and avoid arbitrary topics; routing renewal questions to live engineers because those conversations suit humans.
- Surprise adoption driver: customers ask AI questions they would hesitate to ask a human 'out of fear of judgment or embarrassment' — a psychological dynamic that helps AI find information.
- Handoff analysis is the improvement loop: analyze conversations where customers transition to humans, evaluate what a human would have done differently, and refine the skill set.

## Evidence

**T2** — Salesforce reports that 4% of conversations went to human engineers. Its team deliberately preserved some transfers.

## Source

[Bernard Slowey (SVP, Digital Customer Success), via Salesforce News](https://salesforce.com/news/stories/agentforce-customer-support-lessons-learned/) · Salesforce · 2025-04-22
