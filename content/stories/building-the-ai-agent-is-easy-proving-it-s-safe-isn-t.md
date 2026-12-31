---
id: "building-the-ai-agent-is-easy-proving-it-s-safe-isn-t"
title: "Why NatWest checked Cora’s scores against human reviews"
author: "Jonathan Osborne"
organization: "NatWest"
date: "2026-11-04"
url: "https://www.youtube.com/watch?v=5UgnatzpZ9E"
source_type: "interview-podcast"
industries: ["financial-services"]
problem_types: ["evaluation-measurement", "llm-as-judge-bias", "security-compliance-rbac"]
software_types: ["customer-support-automation", "agentic-workflow"]
platforms_used: []
engagement_phases: ["evaluation-hardening", "production-rollout"]
summary: "NatWest found that an automated judge scored Cora more generously than people did. Human reviews also exposed a large gap behind the overall pass rate."
key_takeaways: ["Check agreement on individual conversations as well as the average score.", "Grade usefulness separately from compliance with bank policy."]
evidence_tier: "T3"
evidence_note: "Osborne describes the routing stages in his talk. The session description reports the review gap without identifying the groups behind it."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Cora handles about 100,000 assistant conversations a day. When NatWest began moving beyond scripted replies, the bank had years of regression tests for paths it could enumerate. A customer asking the same question twice could now get different answers, each requiring a judgment about whether it actually helped.

## What went wrong

The automated judge gave substantially higher scores than human reviewers and its ratings barely correlated with theirs. Even the human results were easy to misread. An overall pass rate of 83% concealed a 54-point gap. A reply could follow bank policy and still send a customer in circles without resolving the question.

## How they fixed it

NatWest used several quality measures and made human feedback part of the release decision. The bank also limited which conversations reached a model. A contextual filter removed events such as button clicks, then rules routed requests using the message and its metadata. An intent classifier selected a destination for remaining requests, subject to a final policy check. Shadow deployments and feature flags supported gradual rollout.

## Key takeaways

- Check agreement on individual conversations as well as the average score.
- Grade usefulness separately from compliance with bank policy.

## Evidence

**T3** Osborne describes the routing stages in his talk. The session description reports the review gap without identifying the groups behind it.

## Source

[Jonathan Osborne](https://www.youtube.com/watch?v=5UgnatzpZ9E) · NatWest · 2026-11-04
