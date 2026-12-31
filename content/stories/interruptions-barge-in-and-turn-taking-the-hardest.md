---
id: "interruptions-barge-in-and-turn-taking-the-hardest"
title: "Ortavox cancels audio and resets state when callers interrupt"
author: "Ortavox Engineering"
organization: "Ortavox"
date: "2026-02-18"
url: "https://ortavox.ai/blog/interruptions-barge-in-turn-taking-voice-ai"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["latency-cost", "workflow-orchestration", "hallucination-reliability"]
software_types: ["voice-ai"]
platforms_used: []
engagement_phases: ["production-rollout", "evaluation-hardening"]
summary: "Ortavox uses short audio frames, adaptive voice activity detection and coordinated stream cancellation to handle interruptions in voice calls."
key_takeaways: ["Measure time until audible speech stops after barge-in.", "Check that discarded audio and unsaid text do not affect the next turn."]
evidence_tier: "T2"
evidence_note: "Ortavox describes its voice pipeline and reports halt latency and turn-taking results from its own deployments."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

A voice agent has to detect caller speech while the agent's audio is still playing. That requires inspecting inbound audio, deciding whether speech is intentional, stopping audio already queued to play and returning to the listening state. Ortavox describes these operations based on its production calls and treats turn completion as a related but separate decision.

## What went wrong

Background noise, coughs and echo can cause false interruptions. Higher detection thresholds or large audio frames can miss genuine interruptions. Audio buffers and synthesis streams without prompt cancellation can keep the caller hearing speech after the system already detected a barge-in. A second class of errors occurs when the next turn inherits generated text the agent never spoke.

## How they fixed it

Ortavox runs neural voice activity detection on 20-millisecond frames and adapts its threshold to the noise observed in the first two seconds. Once interruption is confirmed, the pipeline cancels text-to-speech and pending model generation, drops unsent audio and resets turn state. Ortavox reports halt latency of 94 milliseconds at the median and 210 milliseconds at the 95th percentile. It also uses prosody and partial transcripts to separate thinking pauses from the end of a turn.

## Key takeaways

- Measure time until audible speech stops after barge-in.
- Check that discarded audio and unsaid text do not affect the next turn.

## Evidence

**T2**. Ortavox describes its voice pipeline and reports halt latency and turn-taking results from its own deployments.

## Source

[Ortavox Engineering](https://ortavox.ai/blog/interruptions-barge-in-turn-taking-voice-ai) · Ortavox · 2026-02-18
