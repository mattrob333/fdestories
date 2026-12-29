---
id: "ermis-voice-cpu-telephone-voice-agents-bounded"
title: "Ermis Voice: CPU Telephone Voice Agents Bounded by Listening and Turn Control"
author: "Lucas Rafael Stefanel Gris"
organization: "Independent Engineering"
date: "2026-12-08"
url: "https://arxiv.org/abs/2612.12906"
source_type: "research-paper"
industries: ["horizontal-enterprise"]
problem_types: ["latency-cost", "model-capability-gaps", "evaluation-measurement", "production-monitoring-drift"]
software_types: ["voice-ai", "agentic-workflow"]
platforms_used: ["google-gemini", "pipecat", "livekit", "openai-whisper", "twilio", "oracle"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "Ermis Voice runs telephone voice agents on commodity CPUs. It resolves 99.3% of caller turns locally without a cloud LLM. Task success depends on recognition over degraded 8 kHz mu-law audio and on not cutting mid-turn pauses. The fastest-deciding profile cut 45.0% of mid-turn pauses prematurely versus 17.8% for the balanced default."
key_takeaways: ["Listening and turn-boundary control bound success more than raw latency.", "Local-first hierarchy cut LLM use sharply without a significant success drop in paired tests.", "Human-speech tests exposed premature closures hidden by simulated calls."]
evidence_tier: "T5"
evidence_note: "ArXiv preprint, not peer-reviewed; authors report first-hand experiments."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected lower decision latency to improve calls. Human speech showed the fastest profile cut callers far more often, despite similar calibrated latency and a tie on simulated calls."
---

## Context

Ermis Voice runs telephone voice agents on commodity CPUs. It resolves 99.3% of caller turns locally without a cloud LLM. Task success depends on recognition over degraded 8 kHz mu-law audio and on not cutting mid-turn pauses. The fastest-deciding profile cut 45.0% of mid-turn pauses prematurely versus 17.8% for the balanced default.



- **Other tools mentioned:** Ermis Voice, Ermis Listen, Ermis Speak, Ermis Decide, Zipformer, Whisper large-v3-turbo

## What went wrong

- **Audio-only failures exceeded text-oracle failures.** — *Root cause:* Recognition and turn-boundary errors on degraded 8 kHz audio.
- **Fastest profile prematurely closed mid-turn pauses.** — *Root cause:* Latency tuning traded turn-boundary control for speed.
- **Untuned 16 kHz recogniser failed on 8 kHz audio.** — *Root cause:* Sample-rate and telephony channel mismatch.

## How they fixed it

- **Use balanced production default instead of fastest-deciding profile.** — Human-speech eot-bench showed 17.8% premature closure versus 45.0%. Trade-off: Accepts higher false-cut rate than ideal, but far lower than latency profile.
- **Use three-layer hierarchy to resolve most turns locally.** — LLM calls fell from 58% to 0.7% of turns with no significant task-success difference. Trade-off: Adds local decision layer complexity.
- **Evaluate with paired text oracle and human-recorded samples.** — Separated audio failures from task failures and exposed simulated-call blind spots. Trade-off: Requires paired call design and human data collection.

## Measured outcomes and stack

- **Local turn resolution**: 99.3% *(unverified)*
- **Premature closure, latency profile**: 45.0% *(unverified)*
- **Premature closure, balanced default**: 17.8% *(unverified)*
- **Audio-only failures vs text oracle**: 2% → 13% *(unverified)*
- **LLM share of turns**: 58% → 0.7% *(unverified)*
- **Production concurrency latency**: p50 0.36 s / p95 0.43 s at 16 concurrent calls *(unverified)*
- **Stack:** models=Gemini 2.5 Flash, Whisper large-v3-turbo | orchestration/RAG=Three-layer hierarchy, Ermis Decide, Typed WebSocket events | enterprise=16-vCPU AMD EPYC Turin servers

## Playbook steps

- Test recognition on degraded 8 kHz mu-law audio, not clean wideband audio.
- Pair audio calls with a text oracle to isolate listening failures.
- Measure premature closure on human mid-turn pauses, not only simulated calls.
- Keep a balanced turn-boundary default over the fastest-deciding profile.
- Resolve most turns locally and reserve the LLM for the remaining turns.
- Load-test concurrency on the target CPU hardware before rollout.
- **Trap / anti-pattern:** Optimising a single acoustic latency number.
- **Trap / anti-pattern:** Trusting simulated-call ties to predict human-speech turn control.
- **Trap / anti-pattern:** Using an untuned 16 kHz recogniser on 8 kHz telephony audio.
- **Trap / anti-pattern:** Tuning end-of-turn thresholds post-hoc without held-out checks.
- **Ask on scoping call:** What share of turns must resolve without a cloud LLM?
- **Ask on scoping call:** What is the target channel: 8 kHz mu-law, G.711, or wideband?
- **Ask on scoping call:** What false-cut budget applies to mid-turn pauses?
- **Ask on scoping call:** How many concurrent calls must one CPU machine sustain?
- **Ask on scoping call:** Which languages and dictated-data formats must recognition handle?

## Key takeaways

- Listening and turn-boundary control bound success more than raw latency.

- Local-first hierarchy cut LLM use sharply without a significant success drop in paired tests.

- Human-speech tests exposed premature closures hidden by simulated calls.

## Evidence

**T5** — ArXiv preprint, not peer-reviewed; authors report first-hand experiments.

## Source

[Lucas Rafael Stefanel Gris](https://arxiv.org/abs/2612.12906) · Independent Engineering · 2026-12-08
