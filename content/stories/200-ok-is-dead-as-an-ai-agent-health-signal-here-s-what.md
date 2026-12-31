---
id: "200-ok-is-dead-as-an-ai-agent-health-signal-here-s-what"
title: "Valid customer requests were refused while the service returned 200 OK"
author: "Boris Chabeda"
organization: "The New Stack"
date: "2026-11-18"
url: "https://thenewstack.io/silent-ai-agent-failures/"
source_type: "engineering-blog"
industries: ["retail-ecommerce"]
problem_types: ["production-monitoring-drift", "hallucination-reliability", "evaluation-measurement", "llm-as-judge-bias"]
software_types: ["customer-support-automation", "agentic-workflow", "llm-evaluation-harness"]
platforms_used: ["datadog"]
engagement_phases: ["evaluation-hardening", "production-rollout"]
summary: "A support agent's intent classifier rejected valid requests as out of scope while health checks stayed green. A retrospective benchmark and manual trace audit exposed the problem, and the author added a local RoBERTa evaluator."
key_takeaways: ["An HTTP success code and normal latency say nothing about whether a refusal was correct.", "Audit a sample of successful traces by hand to find the failure class your monitoring cannot see.", "Watch the front-door router first, because its wrong rejection stops every downstream specialist."]
evidence_tier: "T2"
evidence_note: "First-person engineering article with figures from the author's own audit. The held-out rates do not map to whole counts of the stated 20 examples per class, so treat them with caution."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Boris Chabeda describes a production customer support system built as a router and specialists. A triage router reads each message and sends it to Billing, Account Access or Returns, or short-circuits it as out of scope. The article illustrates the risk with a customer asking to exchange unworn boots who is told the agent cannot help, while the service returns 200 OK and the Datadog dashboard stays green.

## What went wrong

Running an offline benchmark script over three weeks of archived Datadog logs showed the primary intent classifier had dropped 4.2% in schema-valid classification accuracy. Default fallback handlers had masked it by returning 200 OK. Two engineers then manually reviewed 100 randomly sampled 200 OK traces against a spreadsheet rubric. They bucketed 62% as explicit schema violations or API timeouts, 11% as false negatives that let spam or out-of-scope queries through, and 27% as false-positive blocks of valid inquiries. That last group turns customers away without raising any error.

## How they fixed it

The team made the False Positive Block Rate its guard metric and placed an evaluator behind the classifier. Instead of a generative LLM judge, they deployed a fine-tuned RoBERTa-base natural language inference cross-encoder on existing compute, using about 1.5 GB of RAM. PyTorch is pinned to one CPU core and a warmup inference runs at container start to avoid cold-start latency. The dataset combined the 100 audited traces with 20 synthetic edge cases, split into train, dev and test. On 40 held-out queries the author reports a 91.5% true positive rate and 94.0% true negative rate, with false alarms going to an operator queue.

## Key takeaways

- An HTTP success code and normal latency say nothing about whether a refusal was correct.
- Audit a sample of successful traces by hand to find the failure class your monitoring cannot see.
- Watch the front-door router first, because its wrong rejection stops every downstream specialist.

## Evidence

**T2**: First-person engineering article with figures from the author's own audit. The held-out rates do not map to whole counts of the stated 20 examples per class, so treat them with caution.

## Source

[Boris Chabeda](https://thenewstack.io/silent-ai-agent-failures/) · The New Stack · 2026-11-18
