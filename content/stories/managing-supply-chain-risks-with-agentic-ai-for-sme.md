---
id: "managing-supply-chain-risks-with-agentic-ai-for-sme"
title: "Managing Supply Chain Risks with Agentic AI for SME Manufacturers"
author: "Nishant Raj"
organization: "Made To Grow: The SME Manufacturing Podcast"
date: "2026-07-08"
url: "https://exa.ai/library/podcast/67cdth5x8jp/episode/kpww5l360cc"
source_type: "interview-podcast"
industries: ["manufacturing"]
problem_types: ["legacy-integration", "security-compliance-rbac", "user-adoption-change-mgmt", "data-quality-silos"]
software_types: ["agentic-workflow", "copilot-assistant"]
platforms_used: ["mcp", "huggingface", "google-gemini", "anthropic-claude", "openai", "whatsapp"]
engagement_phases: ["discovery-scoping", "prototype-poc", "security-governance", "production-rollout"]
summary: "Nishant Raj describes deploying AI agents for manufacturing supply chains, including supplier onboarding. He states software must now be built for AI agents as well as humans. He also states agent access needs limited, secure permissions."
key_takeaways: ["Build agent permissions into software from the start.", "Use Copilot and MCP as a simple first agent interface.", "Local open-source models can reduce data exposure."]
evidence_tier: "T3"
evidence_note: "Named podcast guest describes his company's deployment approach first-hand."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected to hire experienced supply chain experts and rely on old systems. Raj states such experts are hard to hire and old systems do not fit current needs."
---

## Context

Nishant Raj describes deploying AI agents for manufacturing supply chains, including supplier onboarding. He states software must now be built for AI agents as well as humans. He also states agent access needs limited, secure permissions.



- **Other tools mentioned:** Value Chain platform, Flowlens

## What went wrong

- **Supply chain experts are hard to hire.** — *Root cause:* Fewer people build 20 to 30 years of supplier knowledge in one business.
- **Supply chains are vulnerable to stoppages.** — *Root cause:* Companies lack data, prediction, and scenario preparation.
- **AI agents need access but must not delete data.** — *Root cause:* Software was built for humans, not agents with permissions.

## How to respond

- **Build software for AI agents along with humans.** — Agents can use the platform within trusted security layers. Trade-off: Requires new permission architecture.
- **Give customers a configuration to use with Copilot.** — LLM can access the platform and generate custom reports. Trade-off: Depends on customer subscription and LLM access.
- **Run open-source models locally for privacy.** — Execution can occur without exposing data outside. Trade-off: Requires local compute such as a $5,000 PC for 70 billion parameter models.

## Measured outcomes and stack

- **Stack:** models=GPT-3, ChatGPT, Gemini, Claude, open-source models up to 70 billion parameters | orchestration/RAG=MCP, Copilot configuration | enterprise=Value Chain platform

## Playbook steps

- Identify time-consuming supply chain tasks such as supplier onboarding.
- Build agent access with limited permissions into the platform.
- Use MCP and Copilot configuration to let LLMs query the platform.
- Choose cloud or local open-source models based on privacy and cost.
- Prepare scenarios from supply chain data to reduce stoppage risk.
- **Trap / anti-pattern:** Give agents too much permission to delete data.
- **Trap / anti-pattern:** Assume old school systems fit agentic AI.
- **Trap / anti-pattern:** Rely only on hiring experienced supply chain staff.
- **Ask on scoping call:** Which supplier onboarding steps consume the most time?
- **Ask on scoping call:** What data can agents access, and what must they never change?
- **Ask on scoping call:** Must model execution stay inside the customer environment?
- **Ask on scoping call:** Which reports do users need from the platform?

## Key takeaways

- Build agent permissions into software from the start.

- Use Copilot and MCP as a simple first agent interface.

- Local open-source models can reduce data exposure.

## Evidence

**T3** — Named podcast guest describes his company's deployment approach first-hand.

## Source

[Nishant Raj](https://exa.ai/library/podcast/67cdth5x8jp/episode/kpww5l360cc) · Made To Grow: The SME Manufacturing Podcast · 2026-07-08
