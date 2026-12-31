---
id: "how-ai-driven-testing-enabled-sub-second-latency-for"
title: "Why Agentforce Voice tests reported 70-second delays"
author: "Angie Howard"
organization: "Salesforce"
date: "2025-12-08"
url: "https://engineering.salesforce.com/how-ai-driven-testing-enabled-sub-second-latency-for-agentforce-voice/"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["latency-cost", "evaluation-measurement"]
software_types: ["voice-ai", "customer-support-automation"]
platforms_used: ["salesforce-agentforce"]
engagement_phases: ["evaluation-hardening", "production-rollout"]
summary: "Salesforce traced inflated voice latency readings to a timer that ran until speech ended. The team built repeatable audio tests and measured the first audible response separately."
key_takeaways: ["Check the event that stops the latency timer before tuning services.", "Test pauses within an utterance alongside genuinely completed turns."]
evidence_tier: "T3"
evidence_note: "Angie Howard describes the measurement error and the replacement test pipeline in a Salesforce interview. The 70-second figure came from early performance tests."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

The Flash Reasoning Engine had a tight deadline. A caller waiting even a second and a half could lose the thread of a conversation or wonder whether the system was working. Salesforce wanted the first sound of a response to arrive in under a second while still letting callers finish speaking.

## What went wrong

Early tests reported delays of up to 70 seconds per turn. The team investigated Flash, the test harness and the audio subsystem. The timer stopped when the agent finished speaking. A long answer could therefore look like a long wait even when the first words arrived promptly.

## How they fixed it

Engineers built synthetic callers that used speech synthesis to generate controlled utterances. Replaying those recordings gave teams repeatable inputs across speech recognition, reasoning and audio generation. They tracked time to first audio separately from end-to-end latency. They also used the meaning of partial utterances to distinguish a pause in a card number from the end of a complete answer.

## Key takeaways

- Check the event that stops the latency timer before tuning services.
- Test pauses within an utterance alongside genuinely completed turns.

## Evidence

**T3** Angie Howard describes the measurement error and the replacement test pipeline in a Salesforce interview. The 70-second figure came from early performance tests.

## Source

[Angie Howard](https://engineering.salesforce.com/how-ai-driven-testing-enabled-sub-second-latency-for-agentforce-voice/) · Salesforce · 2025-12-08
