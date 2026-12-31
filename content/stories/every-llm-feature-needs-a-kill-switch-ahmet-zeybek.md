---
id: "every-llm-feature-needs-a-kill-switch-ahmet-zeybek"
title: "Handled provider errors left inbox summaries blank for four hours"
author: "Ahmet Zeybek"
organization: "Zeybek"
date: "2026-06-16"
url: "https://zeybek.dev/blog/every-llm-feature-needs-a-kill-switch"
source_type: "postmortem"
industries: ["horizontal-enterprise"]
problem_types: ["production-monitoring-drift", "handoff-maintainability"]
software_types: ["copilot-assistant"]
platforms_used: []
engagement_phases: ["evaluation-hardening", "handoff-maintenance"]
summary: "Provider overload produced empty summary boxes for four hours. The service caught the errors and the on-call graph showed only a modest increase."
key_takeaways: ["Check whether a request produced usable text after error handling.", "Exercise the secondary provider while the primary is healthy."]
evidence_tier: "T2"
evidence_note: "Zeybek describes the outage and a later credential failure. The estimated alert time for the original incident is retrospective."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

The feature generated three sentences when a customer opened a long thread and cached the result. It had been in production for five months when the model provider began returning 529 responses on a Tuesday in May.

## What went wrong

The application logged the error and returned an empty string. The interface treated that string as a summary and rendered a blank rectangle. The error graph gave the engineer little indication of what customers actually saw.

An existing rollout flag could hide the feature, but the runbook omitted it and the engineer handling the incident did not know it existed.

## How they fixed it

The team added a secondary provider for timeouts and server errors. A Redis counter tracks token consumption against hourly and daily budgets. A synthetic request checks summary content every two minutes, and an hourly fallback exercise exposed an expired secondary credential.

A dedicated switch now hides the summary box without a deployment. The incident runbook explains how to use it and what customers will see.

## Key takeaways

- Check whether a request produced usable text after error handling.
- Exercise the secondary provider while the primary is healthy.

## Evidence

**T2** Zeybek describes the outage and a later credential failure. The estimated alert time for the original incident is retrospective.

## Source

[Ahmet Zeybek](https://zeybek.dev/blog/every-llm-feature-needs-a-kill-switch) · Zeybek · 2026-06-16
