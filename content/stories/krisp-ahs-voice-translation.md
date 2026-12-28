---
id: "krisp-ahs-voice-translation"
title: "How AHS measured live call translation"
author: "Krisp Editorial Team (reporting AHS, incl. Martin Cronkhite)"
organization: "Krisp"
date: "2026-10-21"
url: "https://krisp.ai/customers/ahs"
source_type: "case-study"
industries: ["healthcare"]
problem_types: ["latency-cost", "user-adoption-change-mgmt", "hallucination-reliability"]
software_types: ["voice-ai", "customer-support-automation"]
platforms_used: ["krisp"]
engagement_phases: ["prototype-poc", "production-rollout", "adoption-training", "handoff-maintenance"]
summary: "Krisp reports that AHS cut call handling time by 31% with voice translation. An interpreter handoff can add delay, but a faster call can still leave a question unresolved."
key_takeaways: ["Compare translated calls by language and review a sample with bilingual staff.", "Track callbacks and resolution alongside call duration."]
evidence_tier: "T3"
evidence_note: "Krisp reports the customer’s result against a process that required a three-way interpreter call."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Automated Health Systems (AHS), a national health services management company with 3000+ professionals supporting public health programs for millions of consumers, runs contact centres as the first point of contact for coverage, eligibility, appointments and benefits. Many callers do not speak English as a first language, primarily Spanish, Portuguese, Arabic and Haitian Creole. Demand surged during the rollout: regulatory changes drove roughly 90,000 additional calls from February to August 2026 (about 15,000 a month).

## What went wrong

- **The "interpreter tax".** Every non-English call required the agent to identify the language, place the caller on hold, start a three-way call with a third-party interpreter, then resume through the interpreter. A five-minute application-processing call (script read slowly, consent captured correctly) could stretch toward 45 minutes, with a pause at every turn change.
- **Broken trust at the moment it forms.** AHS's Corporate Director of Omnichannel and Telecommunications, Martin Cronkhite: The representative described losing the thread of the conversation while arranging the transfer.
- **Added handling complexity:** language identification, hold, and three-way coordination on every non-English interaction.

## How they fixed it

- **Build multilingual support into the existing call flow** with Krisp AI Voice Translation, so agents no longer pause to bring in a third-party interpreter; complex or high-risk scenarios can still be routed to a human.
- **Score translation on 100% of calls**, reporting 96% translation accuracy and zero patient-safety or experience incidents in the pilot program.
- **Scale in one day:** the 500-agent rollout was compressed from over a month to a single day, with 9 in 10 multilingual calls completed in-flow.

## Playbook steps

1. Measure the interpreter workflow's true cost (hold + interpreter wait + turn pauses), not just interpreter fees.
2. Keep a human-escalation path for complex/high-risk scenarios; do not make in-flow translation the only route.
3. Instrument accuracy on all calls, not a sample, when the domain is benefits/eligibility.
4. Plan rollout compression explicitly — AHS went from a month-plus plan to one day.

## Key takeaways

- Krisp reports a 31% reduction in average handle time, a 32-second improvement in average speed of answer, and abandoned calls down from 5% to 3.08%.
- CSAT rose from 81% to 86% while volume surged by ~90,000 calls.
- The framing outcome: multilingual support moved from a slow dependency into an in-call capability, so agents are judged on how well they help rather than on which language the caller speaks.

## Evidence

**T3** — Krisp reports the customer’s result against a process that required a three-way interpreter call.

## Source

[Krisp Editorial Team (reporting AHS, incl. Martin Cronkhite)](https://krisp.ai/customers/ahs) · Krisp · 2026-10-21
