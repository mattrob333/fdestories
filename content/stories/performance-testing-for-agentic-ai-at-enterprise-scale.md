---
id: "performance-testing-for-agentic-ai-at-enterprise-scale"
title: "Performance Testing for Agentic AI at Enterprise Scale"
author: "Kandasamy Selvaraj"
organization: "TestGuild Automation Podcast / exa.ai"
date: "2026-09-08"
url: "https://exa.ai/library/podcast/l2vkxl8q560/episode/8w3gpr3cs8j"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["latency-cost", "evaluation-measurement", "production-monitoring-drift", "model-routing-cost"]
software_types: ["agentic-workflow", "llm-evaluation-harness", "model-routing", "llm-caching"]
platforms_used: ["anthropic-claude"]
engagement_phases: ["discovery-scoping", "evaluation-hardening", "production-rollout"]
summary: "The guest argues agentic AI needs performance testing beyond demo use. He proposes outcome-based SLOs at trace level and baseline comparisons. He also recommends prompt caching and model routing to control token cost."
key_takeaways: ["Performance for agents must include reasoning time and token cost.", "Stubbed and end-to-end tests answer different questions.", "Model routing can cut cost when simple queries use simpler models."]
evidence_tier: "T3"
evidence_note: "Named podcast guest with first-hand performance engineering experience."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected response time, throughput, and error rate to show performance problems. In reality, an agent could pass those checks while using five times the baseline tokens."
---

## Context

The guest argues agentic AI needs performance testing beyond demo use. He proposes outcome-based SLOs at trace level and baseline comparisons. He also recommends prompt caching and model routing to control token cost.

## What went wrong

- **Non-deterministic agent behavior makes repeatable performance tests hard.** — *Root cause:* The same conversation may take three steps or four steps.
- **Good latency and throughput can hide token cost growth.** — *Root cause:* Reasoning time and token use vary with query and growing context.
- **External dependencies distort scalability tests.** — *Root cause:* A slow external vendor slows the application under test.

## How to respond

- **Set a baseline for a fixed input and compare later runs against it.** — It exposes changes in reasoning time and token use. Trade-off: Output may still vary, so baseline comparison needs care.
- **Use latency stubbing sampled from production traces for isolated tests.** — It keeps one variable constant and isolates the application under test. Trade-off: Stubs can drift from real provider behavior.
- **Classify utterances as simple, medium, or complex and route simple queries to a simpler model.** — Simple queries do not need a premium reasoning model. Trade-off: Classification must be accurate to avoid quality loss.

## Measured outcomes and stack

- **Stack:** models=n/a | orchestration/RAG=latency stubbing, synthetic monitoring | enterprise=n/a

## Playbook steps

- Define outcome-based SLOs at trace level, not only response time.
- Capture a baseline for a fixed conversation input.
- Run stubbed tests to isolate your application from external dependencies.
- Run end-to-end tests to cover the full user path.
- Measure reasoning time and token use against baseline.
- Route simple, medium, and complex queries to different models.
- **Trap / anti-pattern:** Fixing one expensive model for every user query.
- **Trap / anti-pattern:** Judging performance only by response time, throughput, and errors.
- **Trap / anti-pattern:** Running end-to-end scalability tests against live external vendors.
- **Trap / anti-pattern:** Testing only for demo scale instead of millions of conversations.
- **Ask on scoping call:** What does the system allow the agent to do when the agent is wrong?
- **Ask on scoping call:** What is the baseline token use for a fixed conversation?
- **Ask on scoping call:** Which queries are simple, medium, or complex?
- **Ask on scoping call:** Which external dependencies need stubbing for isolated tests?

## Key takeaways

- Performance for agents must include reasoning time and token cost.

- Stubbed and end-to-end tests answer different questions.

- Model routing can cut cost when simple queries use simpler models.

## Evidence

**T3** — Named podcast guest with first-hand performance engineering experience.

## Source

[Kandasamy Selvaraj](https://exa.ai/library/podcast/l2vkxl8q560/episode/8w3gpr3cs8j) · TestGuild Automation Podcast / exa.ai · 2026-09-08
