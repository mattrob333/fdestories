---
id: "the-1-8-seconds-after-wait-the-week-our-voice-agent"
title: "Why callers still heard the agent after cancellation"
author: "Marcus Chen"
organization: "Independent Engineering"
date: "2026-07-20"
url: "https://realmarcusai.substack.com/p/the-18-seconds-after-wait-the-week"
source_type: "war-story"
industries: ["healthcare"]
problem_types: ["latency-cost", "evaluation-measurement"]
software_types: ["voice-ai"]
platforms_used: []
engagement_phases: ["prototype-poc", "production-rollout"]
summary: "A dental appointment agent stopped generating speech while the caller still heard queued audio. Clearing the client buffer reduced hang-ups after interruptions."
key_takeaways: ["Measure the last audible frame after a caller interrupts.", "Check uninterrupted speech separately for clipping."]
evidence_tier: "T2"
evidence_note: "Chen reports that interrupted-call hang-ups fell to about 6% in the same clinic group. The account describes a rollout without a control group."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

A caller trying to move a dental appointment interrupted the agent and then hung up. Marcus Chen heard the problem in an eleven-second recording. The clinic group's dashboard showed time to first audio around 600 milliseconds, a measure of how quickly the agent began its reply.

## What went wrong

Roughly 22% of calls with an interruption ended within the next ten seconds, compared with about 4% on uninterrupted turns. Speech detection worked and the server cancelled generation promptly. The synthesizer had already sent audio in 400 millisecond frames. The client played its queue to completion and maintained another 200 milliseconds in a jitter buffer.

## How they fixed it

Chen timed the gap between detecting speech and draining the client output buffer. On confirmed interruptions the system cancelled synthesis, flushed pending playback and reset the jitter buffer. It also used smaller frames. During ordinary playback the buffer continued to absorb network variation. The team listened for clipped words during two days of shadow traffic before rolling out the change.

## Key takeaways

- Measure the last audible frame after a caller interrupts.
- Check uninterrupted speech separately for clipping.

## Evidence

**T2** Chen reports that interrupted-call hang-ups fell to about 6% in the same clinic group. The account describes a rollout without a control group.

## Source

[Marcus Chen](https://realmarcusai.substack.com/p/the-18-seconds-after-wait-the-week) · Independent Engineering · 2026-07-20
