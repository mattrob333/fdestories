---
id: "maven-clinic-built-a-staged-eval-driven-healthcare-agent"
title: "Maven Clinic Built a Staged, Eval-Driven Healthcare Agent"
author: "William Horton"
organization: "Maven Clinic / Vanishing Gradients"
date: "2026-07-17"
url: "https://exa.ai/library/podcast/d786qhkkxd5/episode/zcx6m0lzqmp"
source_type: "interview-podcast"
industries: ["healthcare"]
problem_types: ["evaluation-measurement", "hallucination-reliability", "user-adoption-change-mgmt", "production-monitoring-drift"]
software_types: ["agentic-workflow", "copilot-assistant", "rag-enterprise-search", "llm-evaluation-harness"]
platforms_used: ["zendesk", "google-gemini"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout", "adoption-training"]
summary: "Maven Clinic released Maven Assistant to help members find providers, manage appointments, navigate Maven, and get basic health information. The team used a lead agent to route to domain sub-agents for appointments, provider search, health questions, and Maven how-to questions. The team expanded access in stages and turned production failures into regression evals."
key_takeaways: ["Staged rollout found failures that internal groups had overlooked.", "Production traces became the source of new evals.", "Judge calibration and applicability checks matter before automation replaces human review.", "High-cost coverage questions need higher accuracy than general tool calls."]
evidence_tier: "T3"
evidence_note: "Named staff AI engineer guest describes first-hand rollout the day after external launch."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected a 9 out of 10 pass rate to be acceptable for tool calls. That rate was not high enough for high-cost coverage questions, such as fertility procedures costing tens of thousands of dollars."
---

## Context

Maven Clinic released Maven Assistant to help members find providers, manage appointments, navigate Maven, and get basic health information. The team used a lead agent to route to domain sub-agents for appointments, provider search, health questions, and Maven how-to questions. The team expanded access in stages and turned production failures into regression evals.



- **Other tools mentioned:** Google ADK, Maven Assistant

## What went wrong

- **Agent announced it was created by Google after a birthday question.**
- **Coverage questions for high-cost procedures did not reach required performance in internal testing.** — *Root cause:* Some questions are very high cost if answered wrong.
- **LLM judges did not always align with human judgments.** — *Root cause:* Judge calibration was incomplete; guardrail responses were counted in completeness metric.
- **New external users exposed missing capabilities and failures prior groups overlooked.** — *Root cause:* Each rollout stage brought in users who found different failures.

## How to respond

- **Turned the birthday-question failure into a regression case and ran it 20 times.** — Converted a production trace into a repeatable test.
- **Calibrated LLM judges against human reviewers and added an applicability check to decide whether a judge should run.** — Judges were aligned before use at scale. Trade-off: Human labeling still needed for calibration; automated judges could not yet replace all human review.
- **Expanded access in stages: immediate team, product and engineering, all of Maven, then external customers.** — Each stage surfaced failures the previous group had learned to overlook. Trade-off: Slower initial reach.
- **Used external conversations to expand the eval set and supply real opening messages for synthetic user cases.** — Real traces stressed the system again in controlled tests.
- **Did not build in high-cost coverage answers yet.** — Avoided shipping answers the team could not verify at required accuracy. Trade-off: Reduced capability for coverage questions.

## Measured outcomes and stack

- **Tool-call evaluation pass rate accepted**: 9 out of 10 *(first-hand)*
- **Regression runs for birthday-question failure**: 20 times *(first-hand)*
- **High-cost procedure cost example**: tens of thousands of dollars *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=Google ADK agent development kit, Lead agent routing to sub-agents, RAG over Maven content, RAG tool for how Maven works | enterprise=Zendesk, Internal appointment APIs

## Playbook steps

- Build a lead agent that routes to domain sub-agents.
- Give each sub-agent only its domain tools, such as appointment scheduling and cancellation.
- Roll out in stages and read chat traces after each stage.
- Convert every production failure into a regression eval.
- Calibrate LLM judges against human reviewers before relying on them.
- Add an applicability check before running a judge.
- **Trap / anti-pattern:** Do not treat a 9 out of 10 pass rate as ready for high-cost coverage answers.
- **Trap / anti-pattern:** Do not count guardrail boilerplate responses in a completeness metric.
- **Trap / anti-pattern:** Do not release to all users at once when trust depends on correctness.
- **Ask on scoping call:** Which questions carry high financial or safety cost if wrong?
- **Ask on scoping call:** What pass rate does each tool call and answer type require?
- **Ask on scoping call:** Which failures should block rollout to the next group?
- **Ask on scoping call:** Who will label human examples to calibrate LLM judges?

## Key takeaways

- Staged rollout found failures that internal groups had overlooked.

- Production traces became the source of new evals.

- Judge calibration and applicability checks matter before automation replaces human review.

- High-cost coverage questions need higher accuracy than general tool calls.

## Evidence

**T3** — Named staff AI engineer guest describes first-hand rollout the day after external launch.

## Source

[William Horton](https://exa.ai/library/podcast/d786qhkkxd5/episode/zcx6m0lzqmp) · Maven Clinic / Vanishing Gradients · 2026-07-17
