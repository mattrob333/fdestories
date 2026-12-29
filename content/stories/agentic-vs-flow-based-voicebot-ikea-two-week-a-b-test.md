---
id: "agentic-vs-flow-based-voicebot-ikea-two-week-a-b-test"
title: "Agentic vs Flow-Based Voicebot: IKEA Two-Week A/B Test"
author: "Luca Bernecker, Oskar Rasmusson, Marcel Urrutia Nilsson, Mateusz Slominski, Peng Liu, Simon Hellbe"
organization: "IKEA"
date: "2026-12-18"
url: "https://arxiv.org/abs/2612.30628"
source_type: "research-paper"
industries: ["retail-ecommerce"]
problem_types: ["latency-cost", "evaluation-measurement", "hallucination-reliability"]
software_types: ["voice-ai", "customer-support-automation", "agentic-workflow"]
platforms_used: ["anthropic-claude", "google-gemini"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "IKEA ran a two-week live A/B test in Australia, Italy, and Sweden. The test compared a flow-based voicebot with an agentic rebuild that selects tools at each step. The agentic version raised recorded containment by 148% overall. It also increased repeat contact, interaction length, backend response time, and model cost per conversation."
key_takeaways: ["Agentic design raised containment but increased repeat contact and call length.", "Cheaper turns did not mean cheaper conversations.", "Resolution quality remained unmeasured in the test."]
evidence_tier: "T2"
evidence_note: "Named authors report a first-hand production A/B test; preprint, not peer-reviewed."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected agentic autonomy to improve operational performance. Containment rose, but repeat contact rose 20% and calls ran longer. The test did not measure whether caller problems were solved."
---

## Context

IKEA ran a two-week live A/B test in Australia, Italy, and Sweden. The test compared a flow-based voicebot with an agentic rebuild that selects tools at each step. The agentic version raised recorded containment by 148% overall. It also increased repeat contact, interaction length, backend response time, and model cost per conversation.

## What went wrong

- **Agentic calls ran longer and backend response was slower.** — *Root cause:* Agentic conversations contained more turns and added tool-selection steps.
- **Repeat contact within 30 minutes increased despite higher containment.** — *Root cause:* Containment definition and actual resolution were not the same measure; resolution was not measured.
- **Model cost per conversation rose despite cheaper individual turns.** — *Root cause:* Conversations contained more turns, offsetting lower cost per turn.

## How they fixed it

- **Rebuilt flow steps as tools from which a language model chooses.** — The A/B test recorded a containment increase in every market. Trade-off: Higher containment came with longer calls and higher latency.
- **Added a control layer to limit tools and a judge to verify each drafted reply.** — The design kept model output checked before delivery to the caller. Trade-off: Added validation steps to the pipeline.

## Measured outcomes and stack

- **Recorded containment rate**: Baseline flow-based → +148% overall *(first-hand)*
- **Repeat contact within 30 minutes**: Baseline flow-based → 20% higher *(first-hand)*
- **Median interaction length**: Baseline flow-based → 67% longer *(first-hand)*
- **Median backend response time**: Baseline flow-based → +110% *(first-hand)*
- **Model cost per conversation**: Flow-based topic turn design → About 1.8 times as high *(first-hand)*
- **Cost per agentic turn**: Flow-based topic turn → About 40% cheaper *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=Flow-based predefined steps with parallel model and judge calls, Agentic planner selecting tools, with control layer and validation judge | enterprise=n/a

## Playbook steps

- Define containment exactly, including handover, error, early hang-up, and repeat contact within 30 minutes.
- Run both complete pipelines in a live A/B test across markets.
- Measure repeat contact, interaction length, backend response time, and cost per conversation separately from containment.
- Report only relative changes when absolute company data must stay private.
- **Trap / anti-pattern:** Treat higher containment as proof of customer resolution.
- **Trap / anti-pattern:** Judge cost per turn only and ignore turns per conversation.
- **Trap / anti-pattern:** Compare agency alone when prompts, validation, and models also differ.
- **Ask on scoping call:** Does containment match the business definition of a solved call?
- **Ask on scoping call:** What repeat-contact window will the test use?
- **Ask on scoping call:** What latency budget applies to voice interactions?
- **Ask on scoping call:** How will cost per conversation be calculated?

## Key takeaways

- Agentic design raised containment but increased repeat contact and call length.

- Cheaper turns did not mean cheaper conversations.

- Resolution quality remained unmeasured in the test.

## Evidence

**T2** — Named authors report a first-hand production A/B test; preprint, not peer-reviewed.

## Source

[Luca Bernecker, Oskar Rasmusson, Marcel Urrutia Nilsson, Mateusz Slominski, Peng Liu, Simon Hellbe](https://arxiv.org/abs/2612.30628) · IKEA · 2026-12-18
