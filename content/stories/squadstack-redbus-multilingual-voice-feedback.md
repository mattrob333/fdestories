---
id: "squadstack-redbus-multilingual-voice-feedback"
title: "How redBus collected feedback in several languages"
author: "SquadStack Editorial Team"
organization: "SquadStack"
date: "2026-09-22"
url: "https://squadstack.ai/en/case-study/success-story-with-redbus-feedback-collection"
source_type: "case-study"
industries: ["logistics-supply-chain", "horizontal-enterprise"]
problem_types: ["latency-cost", "workflow-orchestration", "user-adoption-change-mgmt"]
software_types: ["voice-ai", "customer-support-automation"]
platforms_used: ["squadstack"]
engagement_phases: ["prototype-poc", "production-rollout", "adoption-training", "handoff-maintenance"]
summary: "SquadStack reports lower costs for multilingual feedback calls at redBus. A cheap call provides little value when the customer leaves before answering."
key_takeaways: ["Design short calls around one question and review responses in each language.", "Measure cost per usable response."]
evidence_tier: "T3"
evidence_note: "SquadStack reports rolling out one language at a time. The mix of languages and call lengths affects cost."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

redBus runs post-trip feedback campaigns across India to capture passenger ratings and flag operational issues to bus operators. The audience is multilingual (Hinglish, Tamil, Telugu, Kannada) and the useful feedback window is 1–3 days after travel. Until mid-2025 the operation was run by SquadStack-managed human telecallers across four languages.

## What went wrong

- **Multilingual at production quality, all at once** — four languages, not one pilot language.
- **Short feedback window:** memory of the trip fades quickly; reaching passengers within 1–3 days was the difference between rich feedback and silence.
- **Low rating capture on human calls:** agents asked passengers to rate via a WhatsApp link sent during or after the call; most did not return to the link, and rating capture sat in the low double digits.
- **The first Voice AI version inherited the flaw:** it also captured ratings outside the call via WhatsApp, and capture stayed near the human baseline.

## How they fixed it

- **Language-by-language rollout:** Hinglish first in August 2025 as the cleanest environment to harden the workflow, then regional languages in sequence; by June 2026 Voice AI handled ~89% of all leads.
- **On-call rating capture:** redesigned to ask for the rating conversationally, during the call, in the passenger's language — no link, no app switch, no second action.
- **Rebuilt calling logic:** same-day 1st and 2nd attempts with a next-day 3rd attempt, automated daily ratings ingestion back to redBus, and continuous script optimisation to reduce abruptly-disconnected rate. A July 2026 script redesign improved qualification ~18% and good-feedback capture ~22% without increasing average call time, with a further ~20% overall cost reduction on top of structural gains.

## Playbook steps

1. Harden the workflow in the easiest language first, then port sequentially instead of launching all languages together.
2. Remove second-action friction: capture the rating in-conversation, not via a link or app switch.
3. Encode the retry cadence (same-day x2, next-day x1) and daily ingestion into the platform, not in agent discipline.
4. Optimise scripts continuously against qualification and capture rates, holding average call time flat.

## Key takeaways

- Connectivity improved in every language: 83–91% by June 2026 (Tamil ~91%, Telugu ~87%, Kannada ~84%) versus a ~72% human baseline.
- Combined feedback collection (human + Voice AI) grew over 235% from January to June 2026, driven by on-call rating capture as Voice AI share grew.
- The headline "70% lower cost" is the blended-cost outcome of the whole transition, including on-call capture and lower per-lead Voice AI cost — not a per-call model price comparison.

## Evidence

**T3** — SquadStack reports rolling out one language at a time. The mix of languages and call lengths affects cost.

## Source

[SquadStack Editorial Team](https://squadstack.ai/en/case-study/success-story-with-redbus-feedback-collection) · SquadStack · 2026-09-22
