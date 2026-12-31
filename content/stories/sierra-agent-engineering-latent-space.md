---
id: "sierra-agent-engineering-latent-space"
title: "How Sierra chooses the customer problem to tackle first"
author: "Richard MacManus (interviewing Natalie Meurer)"
organization: "Latent Space / Sierra"
date: "2026-06-30"
url: "https://latent.space/p/forward-deployed-engineers-aiewf"
source_type: "interview-podcast"
industries: ["financial-services", "healthcare", "retail-ecommerce", "telecom", "horizontal-enterprise"]
problem_types: ["workflow-orchestration", "legacy-integration", "stakeholder-alignment", "production-monitoring-drift", "handoff-maintainability", "latency-cost"]
software_types: ["agentic-workflow", "customer-support-automation", "voice-ai"]
platforms_used: ["sierra-agent-os"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "production-rollout", "adoption-training", "handoff-maintenance"]
summary: "A Sierra engineer describes how field teams select agent workflows. An easy demonstration may cover very little of the customer’s hard work."
key_takeaways: ["Find a frequent, costly case where the team can observe the result directly.", "Agree on one end-to-end test with the people who handle the case."]
evidence_tier: "T3"
evidence_note: "Sierra’s engineering lead explains how the team chooses projects. The account gives no comparative success rate."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Latent Space interviews Natalie Meurer, Head of Agent Engineering at Sierra, who leads a global team of more than 120 engineers building conversational AI agents for enterprise customer service, after five years at Palantir. Meurer argues the FDE title now covers such a wide range of roles that it is "defined more by accountability to customers than by the shape of the role," which is why Sierra deliberately calls its field engineers "agent engineers" — to capture the technical shape of the work (systems integration plus agent development plus customer operations, product, and end-user experience), not only customer obsession.

## What went wrong

- **Undefined role label.** "Forward deployed engineering" can mean so many things that it can almost become nonsensical as a definition.
- **Work above the model layer.** Most customer-specific work takes place at the orchestration layer rather than in the models themselves — integrations with customer systems, low-latency voice and chat, and email agents.
- **Custom vs. reusable tension.** Every customer is building an agent intentionally specific to its organization — brand, APIs, systems, SOPs, tone — which resists pure productization.
- **Enterprise agent ecosystems need governance.** "Agent" can mean the phone-answering entity, a sub-agent, or a prompt with tools. Enterprises need to manage integrations, coordinate teams, and follow discrete release processes — a change-management problem as much as a technical one.
- **Voice craft.** Designing a voice agent requires taste: what sounds good and feels human, not just what is technically correct.

## How to respond

- **Discovery toward difficult, high-impact intersections.** Engagements begin with discovery to find problems that are genuinely difficult (Sierra is good at difficult problems) and have meaningful business impact — e.g., financial-services dispute processing, complex and correctness-critical but also high-emotional-intelligence when someone sees a fraudulent charge.
- **Orchestrated constellation of models.** Sierra constantly evaluates the best model for a particular job internally and brings that work to customers; in practice customer work is orchestration, integration, and applying internal knowledge and context. Sierra also integrates customers' own models at times and helps customers build agents themselves on the platform.
- **Reusable patterns under custom shells.** Capabilities like answering from a knowledge base are fairly universal; industry experts cover financial services, healthcare, travel and hospitality, and retail. Agents are still customized around each customer's APIs, systems, SOPs, brand, and tone.
- **One agent, many journeys.** Sierra models a single agent as owning an entire customer interaction, composed of subtasks called "journeys" — giving enterprises a unit for managing integrations, teams, and release processes.
- **Encode process, do not let the model improvise it.** Even with AGI-like reasoning, customer service needs encoded, consistent process: you do not want the system independently figuring out how to handle an order return for the 100,000th time that week.

## Playbook steps

1. Define the role by accountability to the customer outcome, and name the technical shape explicitly (agent engineer).
2. Discover for the intersection of "difficult" and "material business impact," not for the easiest demo.
3. Put most engineering effort into orchestration and integrations; evaluate models centrally per task.
4. Keep one agent per interaction, decomposed into named journeys, so governance and releases have a stable unit.
5. Encode SOPs and process deterministically; use model judgment at the edges, not for repetitive core handling.
6. Teach customers to build on the platform, not only to consume vendor-built agents.

## Key takeaways

- Large organizations have reached production in as little as 40 to 60 days with Sierra, despite customizing agents to each environment.
- Product engineering and forward deployed engineering are converging: product engineers should talk to customers; FDEs should build the product.
- Generalists may become more valuable as code gets cheap to author, because the scarce skill is combining engineering with customer-facing judgment.
- Customer service is not a coding-agent problem: it solves essentially the same problem, framed slightly differently, 100,000 times a week — so consistency and encoded process matter more than novelty.

## Evidence

**T3** — Sierra’s engineering lead explains how the team chooses projects. The account gives no comparative success rate.

## Source

[Richard MacManus (interviewing Natalie Meurer)](https://latent.space/p/forward-deployed-engineers-aiewf) · Latent Space / Sierra · 2026-06-30
