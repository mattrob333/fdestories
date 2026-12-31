---
id: "service-incident-july-14-2026-ai-agents-multiple-pods-ai"
title: "A cleanup job caused Zendesk AI Agents to repeat messages"
author: "Zendesk Engineering"
organization: "Zendesk"
date: "2026-07-14"
url: "https://support.zendesk.com/hc/en-us/articles/11046894936218-Service-Incident-July-14-2026-AI-Agents-Multiple-Pods-AI-Agents-Repeating-Messages"
source_type: "postmortem"
industries: ["horizontal-enterprise"]
problem_types: ["production-monitoring-drift", "workflow-orchestration"]
software_types: ["customer-support-automation"]
platforms_used: ["zendesk"]
engagement_phases: ["production-rollout"]
summary: "A cleanup query held database locks that blocked live webhook processing, so conversation state stopped updating and bots repeated messages. Zendesk rolled back the change."
key_takeaways: ["Verify that background cleanup leaves live webhook state updates available under load.", "Track lock waits alongside conversation failures to identify the underlying contention."]
evidence_tier: "T2"
evidence_note: "Zendesk's postmortem provides an incident timeline, a reproduced cause, and observations after rollback. It lists follow-up safeguards separately."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Zendesk reported repeated AI Agent messages across multiple pods on July 14, 2026. Some affected conversations continued receiving bot messages after the end user had stopped responding or after a human agent had replied. Zendesk placed the customer impact between 14:40 and 17:00 UTC.

## What went wrong

A background cleanup job had a growing backlog. A change increased its query timeouts, and under production load the query held locks on tables that live webhook processing needed. Inbound webhooks encountered lock wait timeouts. Conversation state could not be updated, leaving the bot to repeat or loop messages.

## How they fixed it

Zendesk used logs and a test account to confirm the failure and rolled back the cleanup change. The incident update at 17:37 UTC reported falling conversation errors. Zendesk said customer reports indicated the repeating behavior stopped and announced resolution at 18:13 UTC. It described query optimization, earlier lock monitoring, and rollout safeguards as subsequent remediation work.

## Key takeaways

- Verify that background cleanup leaves live webhook state updates available under load.
- Track lock waits alongside conversation failures to identify the underlying contention.

## Evidence

**T2**. Zendesk's postmortem provides an incident timeline, a reproduced cause, and observations after rollback. It lists follow-up safeguards separately.

## Source

[Zendesk Engineering](https://support.zendesk.com/hc/en-us/articles/11046894936218-Service-Incident-July-14-2026-AI-Agents-Multiple-Pods-AI-Agents-Repeating-Messages) · Zendesk · 2026-07-14
