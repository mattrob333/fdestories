---
id: "our-lessons-from-building-production-voice-ai-shav"
title: "SAMMY 3’s voice demo broke in real rooms"
author: "Shav Vimalendiran"
organization: "Sammy Labs"
date: "2026-01-10"
url: "https://shav.dev/blog/voice-ai-lessons"
source_type: "war-story"
industries: ["horizontal-enterprise"]
problem_types: ["latency-cost", "hallucination-reliability"]
software_types: ["voice-ai"]
platforms_used: ["deepgram", "google-gemini"]
engagement_phases: ["evaluation-hardening"]
summary: "SAMMY 3 was a screen-aware voice assistant that Shav Vimalendiran says reached hundreds of end users."
key_takeaways: ["Test background noise and mid-sentence pauses on real calls.", "Retest function calling separately when changing the audio architecture."]
evidence_tier: "T2"
evidence_note: "This firsthand engineering account documents observations from customer use and experiments. It does not quantify the effect of each mitigation on the production fleet."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

SAMMY 3 was a screen-aware voice assistant that Shav Vimalendiran says reached hundreds of end users. It combined conversation with context from a shared screen so the assistant could respond to what a user was doing. The prototype was assembled in a week-long sprint.

## What went wrong

On the first customer deployment, background noise activated the assistant and it began talking to itself. By the end of that week, the team had catalogued fourteen field failures. A sequential transcription, model and synthesis pipeline added delay at each step. Silence-based endpoint detection could also treat a thinking pause as the end of a turn, and recognition errors could pass through into spoken replies.

## How they fixed it

Vimalendiran implemented semantic endpointing, adaptive silence thresholds, selective non-response and filler sounds. He reports improvements from these changes and describes why the sequential pipeline still felt unnatural. He also tested native speech-to-speech interaction and encountered limitations when function calls worked in text but failed unpredictably in duplex audio.

## Key takeaways

- Test background noise and mid-sentence pauses on real calls.
- Retest function calling separately when changing the audio architecture.

## Evidence

**T2**. This firsthand engineering account documents observations from customer use and experiments. It does not quantify the effect of each mitigation on the production fleet.

## Source

[Shav Vimalendiran](https://shav.dev/blog/voice-ai-lessons) · Sammy Labs · 2026-01-10
