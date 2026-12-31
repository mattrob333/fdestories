---
id: "voice-agent-latency-budget-and-turn-detection"
title: "Cutting a delivery-status voice agent from about 2.6 seconds to 800 milliseconds"
author: "Aarav Mehta"
organization: "Independent Engineering"
date: "2025-07-16"
url: "https://www.hibug.me/voice-agent-latency-turn-detection"
source_type: "engineering-blog"
industries: ["logistics-supply-chain"]
problem_types: ["latency-cost", "workflow-orchestration", "evaluation-measurement"]
software_types: ["voice-ai", "customer-support-automation"]
platforms_used: []
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "A phone agent for delivery status questions took two to three seconds to reply and callers talked over it. Stage-level measurement, semantic turn detection, streaming and barge-in handling brought first audio to about 800 milliseconds."
key_takeaways: ["Measure from the moment the caller stops speaking to the first reply audio.", "A fixed silence timeout was the largest single delay; pair a shorter one with completeness checks.", "On barge-in, store only what the caller actually heard."]
evidence_tier: "T2"
evidence_note: "A first-hand engineering post with per-stage medians, measured initially over 200 test calls. It does not publish task success figures."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

The team built a voice assistant that answered delivery status questions over the phone using a cascaded pipeline: audio transport, end-of-turn detection, speech to text, a language model with tools, and text to speech. The first prototype typically answered after two to three seconds.

## What went wrong

Callers repeated themselves, talked over the agent or hung up. The language model was the suspect but accounted for less than a third of the delay. Median measurements showed an 800 ms silence timeout for end of turn, 350 ms for the final transcript, 450 ms to first model token, a wait for the full 900 ms model response before synthesis, 400 ms to first audio and 150 ms of transport. Each stage waited for the previous one to finish. Once replies got faster, callers interrupting the agent became the next visible problem.

## How they fixed it

The silence threshold dropped to about 300 ms, but a turn ended only when the partial transcript looked complete, with a longer wait while callers read numbers. The team switched to streaming speech to text, streamed model tokens, trimmed a 3,000 token prompt, used a smaller conversational model and sent short phrases to streaming synthesis. Tool lookups began with a spoken acknowledgement. They removed an unneeded jitter buffer and co-located services. First audio fell from about 2,600 ms to about 800 ms. Barge-in handling stops playback, cancels in-flight streams within about 200 ms and records what was heard.

## Key takeaways

- Measure from the moment the caller stops speaking to the first reply audio.
- A fixed silence timeout was the largest single delay; pair a shorter one with completeness checks.
- On barge-in, store only what the caller actually heard.

## Evidence

**T2** — A first-hand engineering post with per-stage medians, measured initially over 200 test calls. It does not publish task success figures.

## Source

[Aarav Mehta](https://www.hibug.me/voice-agent-latency-turn-detection) · Independent Engineering · 2025-07-16
