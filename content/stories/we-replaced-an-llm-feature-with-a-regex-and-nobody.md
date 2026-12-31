---
id: "we-replaced-an-llm-feature-with-a-regex-and-nobody"
title: "Replacing a support email model with identifier checks"
author: "Dana Kowalski"
organization: "Dynamo Geeks"
date: "2026-09-12"
url: "https://dynamogeeks.com/posts/01a09608-4700-7ec3-af0a-00110101a43a/we-replaced-an-llm-feature-with-a-regex-and-nobody-noticed"
source_type: "engineering-blog"
industries: ["retail-ecommerce"]
problem_types: ["latency-cost", "hallucination-reliability"]
software_types: ["customer-support-automation"]
platforms_used: []
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "Pattern matching and a limited fallback cut reported daily extraction costs from about $410 to $17."
key_takeaways: ["Count false positives separately from missed codes on the same labeled emails.", "Include pasted text and interrupted identifiers when testing normalization."]
evidence_tier: "T2"
evidence_note: "Dana Kowalski reports exact matches of 96.1% for the model and 97.4% for the pattern matcher on the labeled sample. Both methods missed some identifiers."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

A support pipeline extracted order numbers, return authorizations and tracking codes before routing incoming email. For about nine months a model read each message and returned structured identifiers. At roughly 55,000 messages a day, the step cost about $410 daily and added 2.8 seconds at the 95th percentile.

## What went wrong

The model sometimes treated phone numbers and postal information as order references. In three cases it supplied order numbers absent from the email. A manual review of 2,000 messages with support leads showed that orders and returns followed predictable formats. The carriers also documented their tracking formats. Line breaks and spaces inside codes caused misses even when the intended reference seemed apparent.

## How they fixed it

The replacement normalized pasted text, matched regular expressions and checked the verification digit on UPU S10 tracking codes. Both implementations ran in parallel for two weeks before the switch. If matching found nothing in an email classified as order-related, the model could try again. Its result had to appear verbatim in the message. About 4% of messages took that path.

## Key takeaways

- Count false positives separately from missed codes on the same labeled emails.
- Include pasted text and interrupted identifiers when testing normalization.

## Evidence

**T2** Dana Kowalski reports exact matches of 96.1% for the model and 97.4% for the pattern matcher on the labeled sample. Both methods missed some identifiers.

## Source

[Dana Kowalski](https://dynamogeeks.com/posts/01a09608-4700-7ec3-af0a-00110101a43a/we-replaced-an-llm-feature-with-a-regex-and-nobody-noticed) · Dynamo Geeks · 2026-09-12
