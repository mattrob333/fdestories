---
id: "we-let-ai-run-a-mid-market-isp-s-noc-for-90-days-here-s"
title: "A five-minute alarm window hid real network faults"
author: "GoZupees Team"
organization: "GoZupees"
date: "2026-05-01"
url: "https://gozupees.ai/blog/ai-noc-90-days-what-broke/"
source_type: "postmortem"
industries: ["telecom"]
problem_types: ["production-monitoring-drift", "workflow-orchestration"]
software_types: ["sre-incident-investigation", "voice-ai"]
platforms_used: []
engagement_phases: ["evaluation-hardening", "production-rollout"]
summary: "A network operations update suppressed alarms for five minutes instead of sixty seconds. Two faults escaped detection for more than an hour."
key_takeaways: ["Replay alarms on both sides of the intended suppression interval.", "Check network conditions before closing a customer fault as local."]
evidence_tier: "T3"
evidence_note: "The vendor anonymized the provider and compared the final two weeks with a corresponding period in the prior quarter. It reports 52% of overnight calls resolved without human assistance."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

GoZupees describes a 90-day deployment at a provider serving roughly 90,000 premises across two regions. Agents handled ticket triage, alarm correlation and overnight calls. Human operators retained responsibility for network changes and escalations.

## What went wrong

In week six, an update meant to suppress duplicate alarms also silenced genuine faults. The on-call engineer checked the queue after three customers called. By then the discrepancy between incoming reports and visible alarms pointed to a problem with suppression.

The team describes relaxing rollout checks used during the initial deployment. Replaying historical alarms could have exposed the incorrect time window.

## How they fixed it

An earlier call revealed a different gap. The voice agent attributed a fault to customer equipment with confidence of 0.94 while monitoring had missed a node outage affecting roughly 600 premises. The vendor recommends corroborating individual diagnostics with wider network signals.

The team rolled back the alarm update at 02:14. It also exposed classification reasoning and accelerated feedback for engineers who had begun rechecking every ticket.

## Key takeaways

- Replay alarms on both sides of the intended suppression interval.
- Check network conditions before closing a customer fault as local.

## Evidence

**T3** The vendor anonymized the provider and compared the final two weeks with a corresponding period in the prior quarter. It reports 52% of overnight calls resolved without human assistance.

## Source

[GoZupees Team](https://gozupees.ai/blog/ai-noc-90-days-what-broke/) · GoZupees · 2026-05-01
