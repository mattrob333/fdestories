---
id: "13-ai-testing-founders-say-ai-cannot-test-software-alone"
title: "13 AI Testing Founders Say AI Cannot Test Software Alone"
author: "Joe Colantonio"
organization: "TestGuild Automation Podcast"
date: "2026-09-22"
url: "https://exa.ai/library/podcast/l2vkxl8q560/episode/l0dw4ml5xl1"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "latency-cost", "hallucination-reliability", "audit-evidence-governance", "stakeholder-alignment"]
software_types: ["llm-evaluation-harness", "prompt-regression-testing"]
platforms_used: ["playwright"]
engagement_phases: ["evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "Joe Colantonio asked 13 AI testing founders and leads if AI can test software for them. None said yes. The work shifts from writing tests to supervising systems that write tests. AI testing remains non-deterministic, slow, expensive, and unauditable."
key_takeaways: ["None of the 13 interviewees said AI can test software for them.", "AI removes one bottleneck and moves it to supervision and review.", "Non-determinism breaks the assumption that a failure means a change.", "Confidence to ship, not writing speed, is the real constraint."]
evidence_tier: "T3"
evidence_note: "Host synthesizes 13 named on-record interviews from the prior 12 months."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected AI to remove the testing bottleneck and decide what ships. In practice, AI moved the bottleneck to human review and left confidence and audit proof unresolved."
---

## Context

Joe Colantonio asked 13 AI testing founders and leads if AI can test software for them. None said yes. The work shifts from writing tests to supervising systems that write tests. AI testing remains non-deterministic, slow, expensive, and unauditable.



- **Other tools mentioned:** Applitools, Maestro, Bright Security, QATech, Cucumber, Selenium, Appium, Cypress

## What went wrong

- **AI test results are non-deterministic.** — *Root cause:* The same input can produce different output, so a failure may not mean something changed.
- **AI testing is slow and expensive at scale.** — *Root cause:* Seconds per step replace milliseconds, and token cost grows across thousands of tests and every commit.
- **AI test passes are unauditable.** — *Root cause:* When AI passes a test, reviewers do not know what it checked or can produce proof for regulators.
- **Faster test and code generation creates a review bottleneck.** — *Root cause:* Producing 10 to 15 pull requests per day leaves humans to review all generated code.

## How to respond

- **Guide AI with full context, then rerun the exact unit test to validate the fix.** — Bright Security still does not trust AI output and confirms the vulnerability is gone with a validation scan. Trade-off: Human guidance and validation remain required after AI action.
- **Shift review from each line of code to processes that ensure code is good and safe.** — Review capacity no longer blocks development when standards are enforced by process. Trade-off: Teams must build and maintain those processes and check product intent in production.

## Playbook steps

- Ask whether AI can test for you, not only whether it can help write tests.
- Keep a human decision on what ships.
- Rerun deterministic tests after AI fixes to validate the result.
- Measure cost and runtime per step before running AI tests on every commit.
- Require proof of what was checked for regulated releases.
- Plan review capacity for generated tests and pull requests.
- **Trap / anti-pattern:** Trusting AI to fix AI without validation.
- **Trap / anti-pattern:** Treating a pass as proof of what was checked.
- **Trap / anti-pattern:** Running AI tests on every commit without a cost and latency budget.
- **Trap / anti-pattern:** Outsourcing architecture decisions to generated code without human review.
- **Ask on scoping call:** Who reviews AI-generated tests before release?
- **Ask on scoping call:** What deterministic test proves an AI fix worked?
- **Ask on scoping call:** What audit proof do regulators require for a pass?
- **Ask on scoping call:** What is the cost per step across the full test suite?
- **Ask on scoping call:** How many generated pull requests per day can reviewers handle?

## Key takeaways

- None of the 13 interviewees said AI can test software for them.

- AI removes one bottleneck and moves it to supervision and review.

- Non-determinism breaks the assumption that a failure means a change.

- Confidence to ship, not writing speed, is the real constraint.

## Evidence

**T3** — Host synthesizes 13 named on-record interviews from the prior 12 months.

## Source

[Joe Colantonio](https://exa.ai/library/podcast/l2vkxl8q560/episode/l0dw4ml5xl1) · TestGuild Automation Podcast · 2026-09-22
