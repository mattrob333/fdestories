---
id: "shopify-built-slack-agent-river-on-a-monorepo-and-nix"
title: "Shopify Built Slack Agent River on a Monorepo and Nix Substrate"
author: "Burke Libbey"
organization: "Shopify"
date: "2026-05-28"
url: "https://shopify.engineering/under-the-river"
source_type: "engineering-blog"
industries: ["retail-ecommerce"]
problem_types: ["legacy-integration", "handoff-maintainability", "production-monitoring-drift"]
software_types: ["agentic-workflow", "code-engineering-ai"]
platforms_used: ["slack", "github", "anthropic-claude", "postgres", "shopify"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "production-rollout"]
summary: "Shopify moved to one monorepo called World and built environments with Nix in early 2024. The team then shipped River, a Slack-native coding agent. River reads code, runs tests, opens pull requests, and queries production data."
key_takeaways: ["Agent-friendly work matched the human engineering wishlist.", "Public River threads created a reusable corpus for skills and defaults.", "World became an intelligence layer, not only a code repository.", "Aquifer separated the platform substrate from the visible River agent."]
evidence_tier: "T2"
evidence_note: "Named Shopify engineers report first-hand deployment details and usage counts."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected monorepo and reproducible-environment work to be low-priority hygiene. In practice, that substrate made cross-repo agent work possible, but CI and merge queues required major scaling."
---

## Context

Shopify moved to one monorepo called World and built environments with Nix in early 2024. The team then shipped River, a Slack-native coding agent. River reads code, runs tests, opens pull requests, and queries production data.



- **Other tools mentioned:** Nix, World monorepo, River, Aquifer

## What went wrong

- **Monorepo migration broke CI and merge workflows.** — *Root cause:* CI had to scale by an order of magnitude and test infrastructure assumed any change might recompile a large share of the graph.
- **Local agents did not share learning.** — *Root cause:* Each engineer ran a private agent session, so investigation methods died with the session.
- **River alone could not support many agent variants.** — *Root cause:* The team had built one agent, not a reusable platform for multiple durable, multiplayer workflows.

## How they fixed it

- **Consolidated code into World and standardized dev, CI, and production images with Nix.** — Agents gained one navigable repo and reproducible environments. Trade-off: Migration was painful and required rebuilding test infrastructure and merge queues.
- **Required River conversations in public Slack channels, not direct messages.** — The team mined transcripts and fed patterns back into skills, prompts, and defaults. Trade-off: Work became visible to other employees by default.
- **Built Aquifer as a shared substrate with session, sandbox, and gateway planes.** — Multiple agent modes could reuse the same durable session model. Trade-off: The platform was still rolling out profile by profile.

## Measured outcomes and stack

- **Share of merged pull requests coauthored by River**: one in eight *(first-hand)*
- **Median River session length**: 19 minutes *(first-hand)*
- **Median tool calls per River session**: 50 *(first-hand)*
- **River-coauthored pull requests merged in 30 days**: 3,536 *(first-hand)*
- **River sessions in recent 30-day period**: 59,918 *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=Aquifer platform, durable threaded sessions, sandbox plane, gateway | enterprise=Slack, World monorepo, data warehouse, production traces

## Playbook steps

- Make the repository navigable across zones before adding agent features.
- Standardize dev, CI, and production environments with one reproducible build system.
- Store skills, conventions, runbooks, and AGENTS.md files in the repo.
- Run the agent in public channels so transcripts can be searched and reused.
- Feed successful thread patterns back into skills, prompts, and defaults.
- Separate session, sandbox, and gateway planes before building many agent variants.
- **Trap / anti-pattern:** Treating agent readiness as separate from human engineering debt.
- **Trap / anti-pattern:** Keeping agent work in private sessions with no shared memory.
- **Trap / anti-pattern:** Building one agent without a reusable substrate for the next variants.
- **Trap / anti-pattern:** Assuming a monorepo migration needs no CI and merge-queue redesign.
- **Ask on scoping call:** Can the agent navigate the full codebase from one workspace?
- **Ask on scoping call:** Are dev, CI, and production environments reproducible from the same build?
- **Ask on scoping call:** Where will skills and runbooks live so agents can load them on demand?
- **Ask on scoping call:** Will agent conversations be public and searchable by default?
- **Ask on scoping call:** Which session, sandbox, and gateway abstractions will multiple agents share?

## Key takeaways

- Agent-friendly work matched the human engineering wishlist.

- Public River threads created a reusable corpus for skills and defaults.

- World became an intelligence layer, not only a code repository.

- Aquifer separated the platform substrate from the visible River agent.

## Evidence

**T2** — Named Shopify engineers report first-hand deployment details and usage counts.

## Source

[Burke Libbey](https://shopify.engineering/under-the-river) · Shopify · 2026-05-28
