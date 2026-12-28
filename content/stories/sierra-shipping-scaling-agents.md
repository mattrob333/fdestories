---
id: "sierra-shipping-scaling-agents"
title: "Sierra wrote the return journey before the agent instructions"
author: "Zack Reneau-Wedeen"
organization: "Sierra"
date: "2024-07-25"
url: "https://sierra.ai/blog/shipping-and-scaling-ai-agents"
source_type: "engineering-blog"
industries: ["retail-ecommerce", "telecom", "horizontal-enterprise"]
problem_types: ["workflow-orchestration", "evaluation-measurement", "user-adoption-change-mgmt", "legacy-integration", "stakeholder-alignment"]
software_types: ["agentic-workflow", "customer-support-automation", "voice-ai"]
platforms_used: ["sierra-agent-os"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening", "production-rollout", "adoption-training", "handoff-maintenance"]
summary: "Sierra describes a design workshop built around customer goals. A policy document alone leaves gaps when a customer takes an unexpected route."
key_takeaways: ["Walk through a return, document the exceptions and explain why each rule exists.", "Replay the journey with a missing receipt."]
evidence_tier: "T2"
evidence_note: "Sierra describes its 90-minute workshop. The design process continues after the first production release."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Sierra describes how it designs and builds AI agents directly with customers — helping customers set up Sonos speakers, refresh SiriusXM radios, and process OluKai shoe returns — and the refinements accumulated into its Agent Development Life Cycle. The post argues for running toward complexity, equipping agents with instruction manuals, accelerating learning in production, and treating every agent as a full-fledged product.

## What went wrong

- **Easy problems are low value.** Straightforward Q&A (e.g., "what is your return policy?") is a small and least valuable portion of conversations. Complex, multi-step, action-taking journeys (returning shoes that do not fit, refreshing a satellite radio) are where value lives — and they need half-a-dozen system integrations.
- **Creativity vs. predictability.** Agents should be creative, but in moments that matter — processing an order or upgrading a plan — deterministic safeguards must strictly enforce business logic.
- **Unpredictable post-launch requests.** No matter how sophisticated the orchestration or QA, customers make requests the agent was never designed for (e.g., "My dog chewed up my shoes. Can I get a new pair?").
- **Cross-team alignment.** Deployments require CX, IT, and operations to agree on the most important jobs to be done.

## How they fixed it

- **90-minute design workshop on journeys.** A journey is a goal an end user has in mind (returning a package, debugging a technical issue). The workshop aligns CX to IT on the most important jobs to be done, then teams compose agents with the skills to execute complex processes, with access to tools and systems to actually do the work (e.g., sending a refresh signal from a satellite to a car).
- **Journey specs as instruction manuals.** Detailed specs define how to communicate return policies to different groups (e.g., premium subscribers) and which APIs process a return. Agents model not only the policy but the policy behind the policy — e.g., a 30-day return window, with exceptions up to 45 days for loyal customers.
- **Experience Manager for QA, evaluation, and optimization.** Customers review conversations manually and with AI review; when an agent makes a mistake, they pinpoint where and why, ground it in correct processes, and generate tests to ensure it never makes the same mistake twice.
- **Weekly post-launch iteration loop.** CX reviews conversations for quality while technical teams debug integrations and provision APIs; weekly stakeholder meetings review performance, ship updates, and prioritize new journeys. Manual review remains as important as AI tooling. Within a few weeks, agents often fully resolve most incoming inquiries without transfer; in some complex journeys, more than 90%.
- **Dedicated staffing per deployment.** Each deployment gets a dedicated agent engineer and product manager, translating journey design into agent code, integrating with customer systems, and partnering with operations to review conversations and iterate.

## Playbook steps

1. Start with a journey workshop (90 minutes) that forces CX and IT to agree on jobs to be done before building.
2. Target previously unsolvable, complex journeys — not Q&A demos.
3. Write a detailed journey spec as the agent's manual, including exception policy, before coding.
4. Enforce deterministic safeguards at consequential moments (orders, plan upgrades); let creativity live elsewhere.
5. Instrument every conversation; convert each mistake into a regression test.
6. Staff each deployment with a dedicated agent engineer + product manager and run a weekly review loop of CX and technical teams.

## Key takeaways

- The hardest problems tend to be the most valuable; starting simple usually optimizes for the least valuable slice of demand.
- Learning accelerates after launch — scale from 100 to 1,000 to 10,000 to 100,000 conversations per week surfaces new issues at each level, and agents improve exponentially as they handle more interactions.
- Scale does not mean steady state: businesses evolve and requests stay novel (15% of Google searches have never been searched before, in Sierra's analogy).
- Every agent is a product, tailored to brand, processes, knowledge, goals, and risk controls — one-size-fits-all abstractions at the platform layer do not fit the stakes of representing a business to its customers.

## Evidence

**T2** — Sierra describes its 90-minute workshop. The design process continues after the first production release.

## Source

[Zack Reneau-Wedeen](https://sierra.ai/blog/shipping-and-scaling-ai-agents) · Sierra · 2024-07-25
