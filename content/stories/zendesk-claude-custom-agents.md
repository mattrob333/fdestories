---
id: "zendesk-claude-custom-agents"
title: "How Zendesk compared models for a million agent runs"
author: "Anthropic (customer story; Abhinay Kathuria, Director of AI/ML, Zendesk)"
organization: "Anthropic / Zendesk"
date: "unknown"
url: "https://claude.com/customers/zendesk"
source_type: "case-study"
industries: ["horizontal-enterprise"]
problem_types: ["legacy-integration", "evaluation-measurement", "security-compliance-rbac", "latency-cost", "data-quality-silos"]
software_types: ["customer-support-automation", "agentic-workflow", "copilot-assistant"]
platforms_used: ["anthropic-claude", "aws-bedrock", "jira"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "Anthropic reports that Zendesk reached one million agent executions in seven weeks. Price per token gave an incomplete picture of what a successful task cost."
key_takeaways: ["Zendesk tested model releases on customer tasks using 15 measures, including document handling.", "Include retries and incomplete tasks in the cost calculation."]
evidence_tier: "T3"
evidence_note: "Anthropic reports early-access usage. A million executions counts runs, including tasks that may need more than one attempt."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Anthropic's Zendesk customer story describes Zendesk's custom-agent builder: customers write instructions in plain English and connect agents to Zendesk actions and tools like Jira and Google Drive. The build used a five-person team with Claude Code and the Claude Agent SDK, POC to early access in four months, with Claude served through Amazon Bedrock in the AWS hosting regions Zendesk already operates.

## What went wrong

- **One-off automations did not scale.** Larger customers built bespoke automations taking lots of engineering time and covering only the easiest cases; smaller companies handled exceptions (returns, warranties, billing) manually.
- **Model choice by price alone misled.** Competitor models reached the same conclusion in four or five planning turns where Sonnet handled many in one shot — token price hid task cost.
- **Data-residency / subprocessor friction.** Customers would need to approve and manage an additional cloud provider unless model processing stayed in Zendesk's governed AWS estate.
- **Trust requires observability.** Agents acting on real customer requests need per-run visibility, simulation and testing, not just a chat transcript.

## How they fixed it

- **Score models on real customer-shaped agents.** A 15-metric testing system run on every new model release, choosing Sonnet 4.6 for PDF reading and fewer steps to a decision.
- **Run Claude via Bedrock in existing regions.** No additional cloud subprocessor for customers to approve; data locality follows Zendesk's existing hosting footprint.
- **Plain-English agent authoring + action allowlists.** Customers define which actions each agent may take; a router sends simple tasks to one call and harder ones to a plan-then-act path, with post-run self-review saved as reusable skills.
- **Incident-triage pattern.** Detecting bursts of similar tickets, file a Jira issue, post in Slack, notify affected customers, then close related tickets with a root-cause note after the fix ships.

## Playbook steps

1. Benchmark models on agents shaped like customers will write, on metrics that include steps-to-decision, and re-benchmark on every model release.
2. Price by cost per completed task, not tokens per million.
3. Serve the model inside the hosting estate customers already govern (Bedrock) to remove subprocessor approval from the critical path.
4. Give agent owners explicit action permissions, tool-call logs, simulations and A/B tests from day one.

## Key takeaways

- 1 million custom agent executions in the first seven weeks of early access; four or five customers expected to run 20 million tickets a year through the agents.
- Model selection was empirical: Zendesk scored models on 15 metrics using agents like customers actually write, re-run when a new model ships. Claude Sonnet 4.6 'exceedingly well' on pilot tasks such as reading PDFs and needed fewer planning turns.
- 'You can't just look at token price in isolation. You have to look at the cost per task.' — Abhinay Kathuria, Zendesk.
- Data residency came from the existing estate: 'Our most important security benefit is that Claude runs through the AWS environment we already operate and govern.'
- One customer handling 14M+ service requests a year automated duplicate merging at 99% accuracy in pilot; setup took about 30 minutes vs months of engineering for one-off automations.
- Customers wanted the same observability Zendesk needed internally: tool-call logs, simulated conversations, A/B testing — plus customer-chosen action permissions.

## Evidence

**T3** — Anthropic reports early-access usage. A million executions counts runs, including tasks that may need more than one attempt.

## Source

[Anthropic (customer story; Abhinay Kathuria, Director of AI/ML, Zendesk)](https://claude.com/customers/zendesk) · Anthropic / Zendesk · unknown
