---
id: "klarna-ai-humans-return"
title: "Klarna brought people back into customer support"
author: "Irina Ivanova (reporting Sebastian Siemiatkowski, CEO Klarna, via Bloomberg 2025-05-08)"
organization: "Fortune / Klarna"
date: "2025-05-09"
url: "https://fortune.com/2025/05/09/klarna-ai-humans-return-on-investment/"
source_type: "postmortem"
industries: ["financial-services", "retail-ecommerce"]
problem_types: ["user-adoption-change-mgmt", "evaluation-measurement", "stakeholder-alignment", "latency-cost", "scope-creep"]
software_types: ["customer-support-automation", "copilot-assistant"]
platforms_used: ["openai"]
engagement_phases: ["production-rollout", "adoption-training", "evaluation-hardening"]
summary: "Fortune reports that Klarna reconsidered its emphasis on automation costs. Lower service costs came with concerns about the quality of support."
key_takeaways: ["Keep a route to a person and review unresolved contacts alongside cost per conversation.", "Count repeat contacts about the same problem."]
evidence_tier: "T5"
evidence_note: "Fortune draws on a Bloomberg interview with Klarna’s CEO. Several staffing and service policies changed during the same period."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Fortune (Irina Ivanova, 2025-05-09) reports Klarna's reversal after the CEO's Bloomberg interview (2025-05-08). The arc: February 2024, an OpenAI-powered assistant handling two-thirds of chats in its first month, equivalent to 700 agents; December 2024, Klarna had hired no human workers for the previous year; February 2025, 'AI can already do all of the jobs that we, as humans, do'; May 2025, rehiring humans. Klarna's spokesperson maintained the company was 'very much still AI-first' with a no-replacement policy outside freelance outsourcing hiring.

## What went wrong

- **Cost as the dominant metric.** Optimizing for headcount/replacement rather than resolution quality degraded the customer experience at the moments that mattered most.
- **Bot as filter, not resolver.** Independent testing suggested fast, hallucination-light answers but limited problem-solving depth — escalations concentrated on remaining humans.
- **Brand signal.** Support is a high-visibility brand touchpoint; making it feel cheap damaged trust disproportionately to the cost saved.

## How they fixed it

- **Guarantee a human.** 'It's so critical that you are clear to your customer that there will be always a human if you want.'
- **Rebuild the human layer flexibly.** Freelance agents, an 'Uber type of setup' with self-chosen schedules from anywhere in Sweden at SEK 400/hour starting pay, potentially recruiting from Klarna's own customer base.
- **Keep AI for speed, humans for judgment.** Klarna retained its AI-first posture while restoring human presence for complex/high-stakes interactions.

## Playbook steps

1. Never make headcount-replaced the primary pilot metric; measure resolution quality and escalation outcomes for the hard tail the bot leaves behind.
2. Design the human guarantee before the bot launch: visible, fast, and not a penalty path.
3. If cost savings require cutting the human layer that absorbs bot failures, re-price the pilot — the escalation cliff is a cost, not a saving.
4. Treat support quality as brand infrastructure, not a cost centre to minimize.

## Key takeaways

- Klarna's chatbot 'does the work of 700 human agents' and handled two-thirds of chats in its first month (2024 claim) — then in May 2025 CEO Sebastian Siemiatkowski said cost was 'a too predominant evaluation factor when organizing this, what you end up having is lower quality.'
- 'Really investing in the quality of human support is the way of the future for us.' — Siemiatkowski to Bloomberg; the company was hiring freelance customer-service agents and piloting an 'Uber type of setup.'
- An outside engineer's test found the bot 'underwhelming. It recites exact docs and passes me on to human support fast' — a filter, not a resolver (Gergely Orosz, via Fortune).
- IBM survey of 2,000 CEOs (Feb–Apr 2025): only 25% of AI initiatives delivered expected ROI; only 16% scaled enterprise-wide; 64% invested before clearly understanding value.
- Fortune's paired cautionary examples: Air Canada's chatbot invented a refund policy (company paid $880 despite blaming the bot) and McDonald's three-year drive-thru AI test ended after errors like 260 Chicken McNuggets.

## Evidence

**T5** — Fortune draws on a Bloomberg interview with Klarna’s CEO. Several staffing and service policies changed during the same period.

## Source

[Irina Ivanova (reporting Sebastian Siemiatkowski, CEO Klarna, via Bloomberg 2025-05-08)](https://fortune.com/2025/05/09/klarna-ai-humans-return-on-investment/) · Fortune / Klarna · 2025-05-09
