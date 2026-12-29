---
id: "simulation-screening-for-nubank-card-management-cx-agent"
title: "Simulation screening for Nubank Card Management CX agent at 140M scale"
author: "Edesio Alcoba, Kevin Rossell, Aman Gupta, and others"
organization: "Nubank / Guardrails AI"
date: "2026-09-24"
url: "https://arxiv.org/abs/2609.30137"
source_type: "research-paper"
industries: ["financial-services"]
problem_types: ["evaluation-measurement", "latency-cost", "hallucination-reliability"]
software_types: ["customer-support-automation", "agentic-workflow", "llm-evaluation-harness"]
platforms_used: ["openai", "openai-gpt-4", "google-gemini"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "Nubank used the Snowglobe simulator to screen Card Delivery and Card Management chat agents before live deployment. Synthetic customers and mock tools enabled multi-step tests without production backends. Simulation-guided changes improved live tNPS and self-service rate in A/B tests."
key_takeaways: ["Simulation screened agents before customers saw failures.", "Mock tools enabled multi-step workflows without production backends.", "Simulation-guided iteration produced measurable live tNPS and SSR gains."]
evidence_tier: "T2"
evidence_note: "Named Nubank authors report first-hand production A/B results in an arXiv preprint."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected manual tests and live experiments to be the main safety checks. In practice, manual tests had limited coverage and live tests exposed customers to failures, so simulation provided broader pre-deployment screening."
---

## Context

Nubank used the Snowglobe simulator to screen Card Delivery and Card Management chat agents before live deployment. Synthetic customers and mock tools enabled multi-step tests without production backends. Simulation-guided changes improved live tNPS and self-service rate in A/B tests.



- **Other tools mentioned:** Snowglobe simulator, GPT-5.2, GPT-5.1, GPT-4.1

## What went wrong

- **Manual end-to-end testing offered limited coverage.** — *Root cause:* Hand-authored cases miss tool states and edge cases real customers encounter.
- **Live experiments exposed customers to agent failures.** — *Root cause:* A/B tests measure production outcomes only after customer exposure.
- **CX agents must detect intent, follow operational policies, and use tools reliably.** — *Root cause:* Complex regulated-industry workflows increase failure modes.

## How they fixed it

- **Used hypothesis-driven simulation to screen candidate agents before deployment.** — Simulated and production version-level binary evaluator scores showed high correlation across 4 deployed versions. Trade-off: Simulator fidelity must be validated against production scores.
- **Answered tool calls with a mock tool layer and synthetic customer personas.** — Multi-step agentic workflows ran without customer exposure. Trade-off: Mock tools do not invoke production backends.
- **Screened models, reasoning settings, and prompts in simulation before live A/B tests.** — Selected model reached the highest self-service rate observed at Nubank. Trade-off: Broad exploration still required live confirmation for selected candidates.

## Measured outcomes and stack

- **Transactional net promoter score (tNPS)**: +36.69 points *(first-hand)*
- **Self-service rate (SSR)**: +8.82 percentage points *(first-hand)*
- **Simulated conversations for open-weight screening**: over 16,000 *(first-hand)*
- **Stack:** models=GPT-4.1, GPT-5.1, GPT-5.2, open-weight configurations | orchestration/RAG=Snowglobe simulator, mock tool layer, ReAct-style tool definitions | enterprise=Card Delivery agent, Card Management agent

## Playbook steps

- Define a hypothesis for each candidate agent change.
- Run synthetic customer personas against the agent in simulation.
- Answer tool calls with a mock tool layer at the tool boundary.
- Compare simulated evaluator scores with production scores for deployed versions.
- Promote only screened candidates to live A/B tests.
- **Trap / anti-pattern:** Do not rely only on hand-authored test cases.
- **Trap / anti-pattern:** Do not expose untested agent revisions to customers in live A/B tests.
- **Trap / anti-pattern:** Do not trust a simulator without checking fidelity against production results.
- **Ask on scoping call:** Which agent version and tool set will simulation screen?
- **Ask on scoping call:** How will simulated evaluator scores be validated against production?
- **Ask on scoping call:** Which live metrics will confirm a screened candidate, such as tNPS and SSR?

## Key takeaways

- Simulation screened agents before customers saw failures.

- Mock tools enabled multi-step workflows without production backends.

- Simulation-guided iteration produced measurable live tNPS and SSR gains.

## Evidence

**T2** — Named Nubank authors report first-hand production A/B results in an arXiv preprint.

## Source

[Edesio Alcoba, Kevin Rossell, Aman Gupta, and others](https://arxiv.org/abs/2609.30137) · Nubank / Guardrails AI · 2026-09-24
