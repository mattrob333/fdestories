---
id: "salesforce-first-american-agentforce"
title: "First American kept sales reps in charge of outbound messages"
author: "Salesforce (reporting Julie Trinh and Rob Law, First American)"
organization: "Salesforce / First American"
date: "unknown"
url: "https://salesforce.com/customer-stories/firstamerican"
source_type: "case-study"
industries: ["financial-services", "horizontal-enterprise"]
problem_types: ["crm-data-hygiene", "data-quality-silos", "stakeholder-alignment", "security-compliance-rbac"]
software_types: ["revops-crm-automation", "copilot-assistant"]
platforms_used: ["salesforce-agentforce", "salesforce", "salesforce-data-cloud"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "production-rollout", "adoption-training"]
summary: "Salesforce describes five use cases developed with First American in eight weeks. An inaccurate message could reach a customer under a representative’s name."
key_takeaways: ["Show the generated draft to the rep and require approval before sending.", "Measure how often reps change a material fact."]
evidence_tier: "T3"
evidence_note: "Salesforce describes a project that followed a year of bringing sales data together. The eight-week build excludes that preparation."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

First American Title Insurance backs more than 1 million title insurance policies a year. Its sales problem was consumption, not collection: reps could touch four different systems and spend over 30 minutes on pre-call prep, and managers had to manually review pipeline health, coaching signals and activity patterns. The prior year's foundational work — aggregating account history, activity, pipeline and sales playbooks into Salesforce — created the next opportunity: helping reps consume, interpret and act on trusted data in the flow of work.

## What went wrong

- **Data without a next step.** More trusted data made it harder for reps to know what to do around process change and the data at their fingertips.
- **Manual pipeline visibility.** Surfacing pipeline health and coaching signals required manual review.
- **Trust in a regulated business.** A title insurer needs explicit guardrails before an agent touches CRM records or customer communications.

## How they fixed it

- **Playbook-grounded Sales Assistant.** Agentforce sits on existing Salesforce (Financial Services Cloud, Service Cloud, Data 360) with no migrations or new infrastructure; the sales playbook in Data 360 grounds every response. Five use cases shipped in eight weeks with Salesforce Professional Services: Daily Digest, Post-Meeting Support, Records Summarization, Audit Report, and Record updates.
- **Propose, don't write.** Record updates are proposed and reps review and approve before anything changes. Next up: a Digital Sales Rep (Slalom-led) that warms leads and hands off to a human rep when readiness signals appear.
- **Hard guardrails.** No record created/updated/deleted and no customer communication sent without rep consent; the agent answers only in scope, redirects off-topic requests, never speculates beyond accessible data, and refuses prompts trying to override its rules. Einstein Trust Layer grounds responses in First American data.

## Playbook steps

1. Sequence: aggregate trusted data and playbooks into the CRM first; add the agent second. Agentforce here is a consumption layer, not a data fix.
2. Ship a small umbrella (five use cases, one assistant) to an initial cohort (500 reps) in weeks, not a big-bang rollout.
3. Make consent the architecture: propose-then-approve for every write and every outbound message, enforced by rule, not by training.

## Key takeaways

- Vendor/customer-reported deployment facts: 5 use cases in 8 weeks, 500 reps, targeting 30–40% productivity gain. The story reports no measured productivity, pipeline or accuracy outcome — do not cite the target as a result.
- CRM hygiene here is achieved by capture-in-flow (post-meeting logging) plus propose-then-approve updates, not by asking reps to clean data later.
- A digital sales rep is deliberately deferred until the human assistant is live, and hands off on readiness signals.

## Evidence

**T3** — Salesforce describes a project that followed a year of bringing sales data together. The eight-week build excludes that preparation.

## Source

[Salesforce (reporting Julie Trinh and Rob Law, First American)](https://salesforce.com/customer-stories/firstamerican) · Salesforce / First American · unknown
