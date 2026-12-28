---
id: "qover-ai-claims-processing-lessons"
title: "Qover reviewed every answer on a new insurance product"
author: "Ed Ackerman"
organization: "Qover"
date: "2026-04-27"
url: "https://www.qover.com/blog/ai-claims-processing-lessons"
source_type: "war-story"
industries: ["insurance"]
problem_types: ["unstructured-documents", "hallucination-reliability", "workflow-orchestration", "user-adoption-change-mgmt", "evaluation-measurement"]
software_types: ["benefits-claims-processing", "document-extraction-idp", "voice-ai"]
platforms_used: []
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout", "adoption-training"]
summary: "Qover’s operations team describes introducing automation to claims handling. Rules learned on one policy did not cover every exception on the next."
key_takeaways: ["Review every answer during the first weeks and add missing policy details to the knowledge base.", "Reduce review only after checking a fresh sample."]
evidence_tier: "T2"
evidence_note: "Qover’s operations chief describes reviewing every answer for several weeks after adding each product."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Qover, an embedded-insurance provider, explored AI in 2024 starting from frontline customer interactions, then spent over a year putting AI into written customer communication, claim evidence capture, and (after a successful pilot) voice. The post, first written in March 2025 by then-Chief Customer Officer Ed Ackerman and updated in April 2026, is framed as lessons from hands-on experience, not a vendor product claim.

## What went wrong

- **Speed is the acceptance bar, not "AI-ness".** Customer sentiment analysis (cited as also found by Accenture) showed customers value speed of answers and settlement above all. Under the EU AI Act disclosure plus a non-AI alternative, fewer than 1% of claimants opted for the non-AI version.
- **Policy documents do not cover real-world cases.** AI is only as accurate as its training data; human agents instinctively know FAQ nuances and edge cases that AI needs documented explicitly.
- **AI inserted into a weak process breaks elsewhere.** Document capture quality, form UX, prompt engineering, and AI-human handoff all had to be fixed around the AI.
- **Expecting overnight returns.** AI alone, without operational change, did not generate substantial returns.

## How they fixed it

- **Manual review first, then expand the knowledge base.** For each new product, Qover reviewed every AI response manually for the first weeks, with human agents refining outputs until AI satisfaction scores matched human agents; post-launch, unanswered queries expanded the knowledge base, a 50% increase in resolvable queries over time.
- **Fix the form before the model.** Well-structured claim forms enabled automation of up to 50% of claims without AI; about two-thirds of automation success came from rule-based verification by improving form questions and converting policy conditions into system-run checks. AI document verification then automated up to 25% of complex claims.
- **Voice only after a successful pilot**, now live for one of Qover's largest clients, handling inbound queries in real time, in multiple languages, around the clock.
- **Invest in staff AI literacy** for awareness and proper oversight.

## Playbook steps

1. Set the acceptance bar on speed and accuracy, disclose AI use, and offer a non-AI alternative.
2. Document human-agent edge-case knowledge explicitly before training or prompting.
3. Automate the deterministic share first (forms + rule-based policy checks); reserve AI for the remaining third.
4. Manually review early AI outputs until satisfaction matches human agents; feed unanswered queries back into the knowledge base.
5. Budget for continuous optimisation — model documentation, human-in-the-loop exception flows, and QA of AI-human collaboration.

## Key takeaways

- "Hurry up and slow down": AI is transformative, but expecting AI alone to generate substantial returns overnight without broader operational changes is naive.
- A well-trained AI agent delivering fast, accurate responses is accepted; a poorly trained human agent is a major turn-off.
- Human expertise must be systematically documented to unlock AI's full potential — which takes significant time and effort.
- As of 2026, around a quarter of Qover's customer contact is automated, 80% of those interactions with no human in the loop; the claims-automation target for the year is 60%, half fully straight-through.

## Evidence

**T2** — Qover’s operations chief describes reviewing every answer for several weeks after adding each product.

## Source

[Ed Ackerman](https://www.qover.com/blog/ai-claims-processing-lessons) · Qover · 2026-04-27
