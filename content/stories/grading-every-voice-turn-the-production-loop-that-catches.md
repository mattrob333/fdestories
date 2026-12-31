---
id: "grading-every-voice-turn-the-production-loop-that-catches"
title: "Vorel checks each spoken claim against operator policies"
author: "Vorel Engineering"
organization: "Vorel"
date: "2026-05-24"
url: "https://vorel.ai/blog/per-turn-hallucination-grader"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["hallucination-reliability", "production-monitoring-drift"]
software_types: ["voice-ai", "llm-evaluation-harness"]
platforms_used: []
engagement_phases: ["evaluation-hardening", "production-rollout"]
summary: "Vorel grades each voice reply against tenant facts. Operators investigate unsupported claims and distinguish invented policies from gaps in the reference list."
key_takeaways: ["Separate missing reference facts from confirmed falsehoods.", "Track critical claims individually even when most turns are accurate."]
evidence_tier: "T2"
evidence_note: "Vorel reports roughly one to three flags per hundred turns on a well-prompted agent. That figure includes gaps in tenant documentation."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

A voice agent might quote a plausible price, offer an unavailable transfer or promise a refund the business does not provide. Those statements can occupy a single turn in an otherwise useful call. A weekly sample leaves time for the same claim to reach other callers before a reviewer notices.

## What went wrong

Vorel found that a missing fact had more than one explanation. Sometimes the agent filled a gap with an unsupported claim. More often the operator considered the statement correct but had never added the fact to the tenant's list. Recently deployed tenants with incomplete lists generated more flags.

## How they fixed it

Vorel runs a grader asynchronously on each spoken turn. It compares the utterance with tenant constraints and returns a verdict, rationale, reference and confidence score. Unsupported claims enter an operator queue and critical cases page the on-call responder. A weekly evaluation checks calibration. Because grading runs outside the voice loop, a flag can arrive after the caller has heard the claim.

## Key takeaways

- Separate missing reference facts from confirmed falsehoods.
- Track critical claims individually even when most turns are accurate.

## Evidence

**T2** Vorel reports roughly one to three flags per hundred turns on a well-prompted agent. That figure includes gaps in tenant documentation.

## Source

[Vorel Engineering](https://vorel.ai/blog/per-turn-hallucination-grader) · Vorel · 2026-05-24
