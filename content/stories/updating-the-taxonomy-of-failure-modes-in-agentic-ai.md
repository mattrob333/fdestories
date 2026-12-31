---
id: "updating-the-taxonomy-of-failure-modes-in-agentic-ai"
title: "Microsoft found approval checks missed the combined effect of agent actions"
author: "Microsoft AI Red Team"
organization: "Microsoft"
date: "2026-06-04"
url: "https://www.microsoft.com/en-us/security/blog/2026/06/04/updating-taxonomy-failure-modes-agentic-ai-systems-year-red-teaming-taught-us/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["agent-excessive-agency", "prompt-injection-exfiltration", "security-compliance-rbac"]
software_types: ["agent-security-guardrails", "agentic-workflow"]
platforms_used: []
engagement_phases: ["security-governance", "evaluation-hardening"]
summary: "Microsoft’s red team repeatedly found that agent actions could combine into outcomes that escaped human review. Its revised taxonomy describes risks spanning sessions and persistent memory."
key_takeaways: ["Examine the combined effect of actions when evaluating approval coverage.", "Check whether information retained from outside content influences a later session."]
evidence_tier: "T2"
evidence_note: "The Microsoft AI Red Team reports observations from twelve months of assessments. Its frequency descriptions are qualitative and do not establish a population-wide incident rate."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Microsoft’s first taxonomy drew on interviews, threat modeling and early operational work. Over the following year, the AI Red Team assessed deployed agents and compared what it found with the original categories. The work included systems that consumed outside content, retained information and called tools on a user’s behalf.

## What went wrong

Human approval was the safeguard the team most consistently found ways around. Repeated consent requests could wear down reviewers. Some systems only sometimes invoked a review, and a series of individually ordinary steps could add up to a consequential action. In several engagements, the user had no further involvement after starting the agent.

## Response and open gaps

Microsoft expanded the taxonomy with seven failure modes. Its findings point to the need to examine behavior across an entire session. Persistent memory makes the review period especially important because information taken from an external source can influence later sessions. The account does not establish that the assessed systems subsequently deployed that monitoring.

## Key takeaways

- Examine the combined effect of actions when evaluating approval coverage.
- Check whether information retained from outside content influences a later session.

## Evidence

**T2** The Microsoft AI Red Team reports observations from twelve months of assessments. Its frequency descriptions are qualitative and do not establish a population-wide incident rate.

## Source

[Microsoft AI Red Team](https://www.microsoft.com/en-us/security/blog/2026/06/04/updating-taxonomy-failure-modes-agentic-ai-systems-year-red-teaming-taught-us/) · Microsoft · 2026-06-04
