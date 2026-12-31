---
id: "post-mortem-march-12-2026-support-all-pods-intermittent"
title: "An inactive dialog sent Zendesk conversations into a loop"
author: "Zendesk Engineering"
organization: "Zendesk"
date: "2026-03-12"
url: "https://support.zendesk.com/hc/en-us/articles/10429207224346-Post-mortem-March-12-2026-Support-All-Pods-Intermittent-Issues-Impacting-Support-Services-in-the-Europe-Region"
source_type: "postmortem"
industries: ["horizontal-enterprise"]
problem_types: ["runaway-cost-loops", "workflow-orchestration"]
software_types: ["customer-support-automation"]
platforms_used: ["zendesk"]
engagement_phases: ["evaluation-hardening", "production-rollout"]
summary: "A default reply pointed to an inactive dialog. Repeated processing overloaded Zendesk services and delayed chat and email automation across Europe."
key_takeaways: ["Exercise default replies after a referenced dialog becomes inactive.", "Track whether a single conversation can disrupt unrelated support traffic."]
evidence_tier: "T2"
evidence_note: "The postmortem distinguishes the deployed loop correction from proposed regional isolation and alerting improvements. It gives no count of affected conversations."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

On March 12, 2026, some customers across all European pods experienced intermittent disruption from approximately 02:23 to 05:50 UTC. Customers saw slow conversations, errors and delays in automated email handling. Zendesk also received reports of dashboards failing to load.

## What went wrong

The AI Agents chat middleware began restarting frequently as errors rose. Internal services kept processing the same conversations, consuming resources shared with other support traffic.

An agent configuration referenced an inactive dialog in its default reply. The resulting cycle of work continued long enough to overload the services involved.

## How they fixed it

Increasing memory and other resources initially left the clusters unstable. Zendesk retained higher memory limits temporarily after deploying a code change. The company listed a hard limit on automated actions and stronger isolation between conversations as further work.

Engineers changed the code to stop the looping bot behavior. Error rates fell and the affected conversations cleared after deployment.

## Key takeaways

- Exercise default replies after a referenced dialog becomes inactive.
- Track whether a single conversation can disrupt unrelated support traffic.

## Evidence

**T2** The postmortem distinguishes the deployed loop correction from proposed regional isolation and alerting improvements. It gives no count of affected conversations.

## Source

[Zendesk Engineering](https://support.zendesk.com/hc/en-us/articles/10429207224346-Post-mortem-March-12-2026-Support-All-Pods-Intermittent-Issues-Impacting-Support-Services-in-the-Europe-Region) · Zendesk · 2026-03-12
