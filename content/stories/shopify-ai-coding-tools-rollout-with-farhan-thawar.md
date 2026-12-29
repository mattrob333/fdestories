---
id: "shopify-ai-coding-tools-rollout-with-farhan-thawar"
title: "Shopify AI coding tools rollout with Farhan Thawar"
author: "Farhan Thawar"
organization: "exa.ai"
date: "2025-07-02"
url: "https://exa.ai/library/podcast/fbymd77kmd0/episode/b07ykb8c5wp"
source_type: "interview-podcast"
industries: ["retail-ecommerce"]
problem_types: ["model-capability-gaps", "user-adoption-change-mgmt", "legacy-code-modernization"]
software_types: ["code-engineering-ai"]
platforms_used: ["github", "cursor", "claude-code", "mcp", "anthropic-claude", "openai", "google-gemini", "salesforce", "openai-codex", "cohere-north"]
engagement_phases: ["prototype-poc", "production-rollout", "adoption-training"]
summary: "Shopify deployed GitHub Copilot early in 2021. The team later added Cursor internally. Cursor growth spread beyond engineering to finance, sales, and support. Farhan Thawar said human review remains required for production infrastructure."
key_takeaways: ["Shopify tried Copilot and Cursor and expanded by feedback.", "Cursor adoption grew outside engineering.", "Human review remains required for production systems.", "MCP servers are growing quickly at Shopify."]
evidence_tier: "T3"
evidence_note: "Named podcast guest, head of engineering at Shopify, first-hand account."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Shopify expected AI tools to replace human judgment in code building. Thawar said models are not yet reliable for architecturally elegant production systems. Humans must stay in the loop."
---

## Context

Shopify deployed GitHub Copilot early in 2021. The team later added Cursor internally. Cursor growth spread beyond engineering to finance, sales, and support. Farhan Thawar said human review remains required for production infrastructure.



- **Other tools mentioned:** Ubiquiti APs

## What went wrong

- **AI-generated code may lack correct architecture for production infrastructure.** — *Root cause:* Models are not yet reliable for architecturally elegant systems.
- **Shopify Summit Wi-Fi failed for 7,000 people.** — *Root cause:* Insufficient network capacity at employee event.
- **Engineering system had growing exceptions and seg faults.** — *Root cause:* Unclear system behavior and growing unique exception counts.

## How to respond

- **Keep humans in the loop and iterate on prompts.** — Thawar said teams can get far but must verify intent and architecture. Trade-off: Slower than fully automated generation.
- **Deployed 300 Ubiquiti APs and 800 switches for Summit.** — Thawar said the Wi-Fi worked smoothly this year. Trade-off: Large hardware deployment before event.
- **Ran a focused effort from November for almost seven months.** — Team tracked exception counts, unique exception counts, and seg faults. Trade-off: Used 30 to 50% of engineering capacity.

## Measured outcomes and stack

- **GitHub Copilot free period**: Not charged for two years *(first-hand)*
- **Summit network hardware deployed**: 300 APs and 800 switches *(first-hand)*
- **MCP servers in use**: About two dozen *(first-hand)*
- **Stabilization effort duration**: Expected maybe three months → Almost seven months *(first-hand)*
- **Stack:** models=Anthropic, OpenAI, Gemini | orchestration/RAG=MCP servers | enterprise=Salesforce, Figma

## Playbook steps

- Deploy a coding tool to a limited group first.
- Collect feedback before wider rollout.
- Track adoption outside engineering teams.
- Keep human review for production architecture.
- Measure exceptions and seg faults during stabilization.
- **Trap / anti-pattern:** Building production infrastructure on code you do not understand.
- **Trap / anti-pattern:** Assuming vibe coding produces correct architecture today.
- **Trap / anti-pattern:** Letting a code red drag without clear stop metrics.
- **Ask on scoping call:** Which teams should use the tool first?
- **Ask on scoping call:** What metrics define a successful rollout?
- **Ask on scoping call:** Who reviews AI-generated production code?
- **Ask on scoping call:** What is the cost limit for AI tokens?

## Key takeaways

- Shopify tried Copilot and Cursor and expanded by feedback.

- Cursor adoption grew outside engineering.

- Human review remains required for production systems.

- MCP servers are growing quickly at Shopify.

## Evidence

**T3** — Named podcast guest, head of engineering at Shopify, first-hand account.

## Source

[Farhan Thawar](https://exa.ai/library/podcast/fbymd77kmd0/episode/b07ykb8c5wp) · exa.ai · 2025-07-02
