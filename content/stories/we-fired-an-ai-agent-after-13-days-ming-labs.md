---
id: "we-fired-an-ai-agent-after-13-days-ming-labs"
title: "Why MING Labs shut down its fleet coordinator"
author: "Sebastian Mueller"
organization: "MING Labs"
date: "unknown"
url: "https://www.minglabs.com/insights/articles/we-fired-an-ai-agent"
source_type: "postmortem"
industries: ["horizontal-enterprise"]
problem_types: ["scope-creep", "user-adoption-change-mgmt"]
software_types: ["agentic-workflow"]
platforms_used: []
engagement_phases: ["discovery-scoping", "production-rollout"]
summary: "MING Labs shut down its fleet coordinator after 13 days and 764 unused messages. It shifted to assignments with a defined output and recipient."
key_takeaways: ["Give each assignment a concrete result and a recipient.", "Review whether the recipient actually uses the output."]
evidence_tier: "T2"
evidence_note: "The first-party postmortem cites an internal message audit and operations log. Its counts and timings are MING Labs' own figures."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

MING Labs tested AI agents in its own operations using existing inboxes, client work, and deadlines. Its third agent, Major Tom, was assigned fleet coordination. It was expected to keep other agents aligned, track tasks, and surface relevant activity. The role did not name a particular deliverable the team needed for a decision.

## What went wrong

Major Tom sent 764 messages in 13 days and the team used none. It summarized meetings people had attended, asked about work already in progress, and nudged agents that had already finished. MING Labs characterized the messages as mostly accurate and irrelevant to what the recipients needed to do.

## How they fixed it

MING Labs shut down Major Tom on March 30, 2026. It then planned agent assignments around the result each role owned and kept judgment and relationship work with people. Its report describes Lola providing pipeline updates, client context, and meeting briefings for actual meetings. A mistakenly escalated message was caught and corrected in the workflow.

## Key takeaways

- Give each assignment a concrete result and a recipient.
- Review whether the recipient actually uses the output.

## Evidence

**T2**. The first-party postmortem cites an internal message audit and operations log. Its counts and timings are MING Labs' own figures.

## Source

[Sebastian Mueller](https://www.minglabs.com/insights/articles/we-fired-an-ai-agent) · MING Labs · unknown
