---
id: "openai-and-google-engineers-on-non-determinism-and-agency"
title: "OpenAI and Google engineers on non-determinism and agency control in AI products"
author: "Aishwarya Raganthi, Kiriti Badam"
organization: "Lenny's Podcast"
date: "2026-01-11"
url: "https://exa.ai/library/podcast/hww2k2by27y/episode/29r319t4t81"
source_type: "interview-podcast"
industries: ["horizontal-enterprise", "healthcare"]
problem_types: ["hallucination-reliability", "agent-excessive-agency", "prompt-injection-exfiltration", "evaluation-measurement", "stakeholder-alignment"]
software_types: ["agentic-workflow", "copilot-assistant", "prior-authorization-automation", "code-engineering-ai"]
platforms_used: ["openai", "openai-codex", "databricks-lakehouse", "stripe", "replit", "n8n"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "Guests say AI products differ from traditional software because inputs, outputs, and process are non-deterministic. They recommend starting with low agency and high human control. Teams should increase autonomy only after the system earns trust and logs human actions for improvement."
key_takeaways: ["AI products are non-deterministic across input, output, and process.", "Agency and control trade off directly.", "Start slow, then increase autonomy as trust grows.", "Log human work to improve the system over time."]
evidence_tier: "T3"
evidence_note: "Named podcast guests describe experience across 50+ deployments."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams often assume autonomous agents should replace workflows immediately. In practice, guests say autonomy must increase gradually as reliability and trust are proven."
---

## Context

Guests say AI products differ from traditional software because inputs, outputs, and process are non-deterministic. They recommend starting with low agency and high human control. Teams should increase autonomy only after the system earns trust and logs human actions for improvement.

## What went wrong

- **Non-deterministic user and LLM behavior makes product behavior hard to predict.** — *Root cause:* Input, output, and process are all uncertain with AI systems.
- **Increasing agent agency reduces human control.** — *Root cause:* Decision-making is handed to agentic systems before trust is established.
- **Teams focus on solution complexity and forget the problem to solve.** — *Root cause:* Pressure to build agents quickly.

## How to respond

- **Start small and step by step to define the problem first.** — Forces focus on the problem before solution complexity. Trade-off: Slower initial autonomy.
- **Use staged progression from low agency to higher agency.** — Builds confidence that the system does the right work. Trade-off: Requires repeated evaluation between stages.
- **Route low-risk cases to AI and high-risk cases through human review.** — Preserves trust while allowing AI to handle simpler cases. Trade-off: Human review adds time for high-risk cases.
- **Log human actions to build an improvement flywheel.** — Creates data to improve the system over time. Trade-off: Requires logging and review processes.

## Measured outcomes and stack

- **AI product deployments led or supported**: over fifty *(vendor-claimed)*

## Playbook steps

- Define the specific problem before choosing an agent design.
- Start with high control and low agency.
- Test V1 with narrow tasks such as inline completion or simple approvals.
- Move to V2 with larger outputs that humans review.
- Log human decisions and corrections.
- Increase autonomy only after reliability is proven.
- **Trap / anti-pattern:** Ignoring non-determinism in user behavior and LLM responses.
- **Trap / anti-pattern:** Building autonomous end-to-end agents before trust is earned.
- **Trap / anti-pattern:** Chasing agent novelty instead of building improvement flywheels.
- **Trap / anti-pattern:** Assuming leader intuition is correct without hands-on learning.
- **Ask on scoping call:** Which cases are low risk and which require human review?
- **Ask on scoping call:** What evidence shows the system is reliable enough for more agency?
- **Ask on scoping call:** What human actions will be logged for improvement?
- **Ask on scoping call:** What is the smallest useful V1 task?

## Key takeaways

- AI products are non-deterministic across input, output, and process.

- Agency and control trade off directly.

- Start slow, then increase autonomy as trust grows.

- Log human work to improve the system over time.

## Evidence

**T3** — Named podcast guests describe experience across 50+ deployments.

## Source

[Aishwarya Raganthi, Kiriti Badam](https://exa.ai/library/podcast/hww2k2by27y/episode/29r319t4t81) · Lenny's Podcast · 2026-01-11
