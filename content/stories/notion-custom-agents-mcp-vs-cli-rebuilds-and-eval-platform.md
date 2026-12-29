---
id: "notion-custom-agents-mcp-vs-cli-rebuilds-and-eval-platform"
title: "Notion Custom Agents: MCP vs CLI, Rebuilds, and Eval Platform"
author: "Simon Last & Sarah Sachs"
organization: "Latent Space: The AI Engineer Podcast"
date: "2026-04-15"
url: "https://exa.ai/library/podcast/fq11nzvyjv4/episode/srg038kqds2"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "handoff-maintainability", "security-compliance-rbac", "stakeholder-alignment"]
software_types: ["agentic-workflow", "copilot-assistant", "llm-evaluation-harness"]
platforms_used: ["notion-ai", "mcp", "google-gemini", "openai", "openai-gpt-4", "anthropic-claude", "slack", "github", "datadog", "workday"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "security-governance", "production-rollout"]
summary: "Notion rebuilt its custom agents feature four or five times. The team favors CLIs for coding agents and MCP for narrow, tightly permissioned agents. Notion maintains an eval framework while product teams own their own evals."
key_takeaways: ["MCP fits narrow, permissioned agents; CLIs fit coding agents.", "Eval ownership must move with the feature, not stay with the prototype builder.", "Daily prototyping, not scheduled hackathons, drove new Notion features."]
evidence_tier: "T3"
evidence_note: "Named Notion guests speaking first-hand on a podcast."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected hackathons to drive new AI work. In practice, daily prototyping by curious engineers drove shipping, and prototypes still required platform, compliance, and eval work before production."
---

## Context

Notion rebuilt its custom agents feature four or five times. The team favors CLIs for coding agents and MCP for narrow, tightly permissioned agents. Notion maintains an eval framework while product teams own their own evals.

## What went wrong

- **Prototypes did not reach production quickly.** — *Root cause:* Platform work, HIPAA and ZDR compliance, vendor contracting, and evals were still needed after dev.
- **Prototype ownership broke after shipping.** — *Root cause:* A small prototype group could not maintain features built by others.
- **MCP and full coding agents fit different use cases.** — *Root cause:* Full coding agents need a compute runtime; narrow agents need tighter permissions.

## How to respond

- **Use MCP for narrow, lightweight, tightly permissioned agents and CLIs for coding agents.** — MCP limits actions to tool calls, which gives a strong permission model. Trade-off: Teams must choose the right interface per use case.
- **Central team maintains the eval framework; each product team owns its evals and runs them in CI or nightly.** — Teams can maintain evals after shipping and detect major failures. Trade-off: Adds intensity to the platform team.
- **Allow daily prototyping by interested engineers with eval and platform support.** — Image generation for cover photos started as an individual prototype and became a full project. Trade-off: Direction can change daily in the skunkworks group.

## Measured outcomes and stack

- **Stack:** models=Google Gemini | orchestration/RAG=MCP, CLI-based coding agents | enterprise=Notion

## Playbook steps

- Choose MCP for narrow agents that only need tool calls.
- Choose a CLI and compute runtime for full coding agents.
- Give prototypes eval support and platform access early.
- Require HIPAA, ZDR, and vendor contracting checks before production.
- Keep the eval framework central and eval ownership with product teams.
- Run team evals in CI or nightly and route major failures to owners.
- **Trap / anti-pattern:** Treating a quarterly hackathon as the only way to build new AI features.
- **Trap / anti-pattern:** Letting a small prototype group own maintenance after shipping.
- **Trap / anti-pattern:** Shipping a prototype without eval, compliance, and platform hardening.
- **Ask on scoping call:** Does the agent need a compute runtime, or only tool calls?
- **Ask on scoping call:** Who owns evals after the prototype ships?
- **Ask on scoping call:** Which compliance rules apply before production?
- **Ask on scoping call:** How will model releases trigger re-evaluation?

## Key takeaways

- MCP fits narrow, permissioned agents; CLIs fit coding agents.

- Eval ownership must move with the feature, not stay with the prototype builder.

- Daily prototyping, not scheduled hackathons, drove new Notion features.

## Evidence

**T3** — Named Notion guests speaking first-hand on a podcast.

## Source

[Simon Last & Sarah Sachs](https://exa.ai/library/podcast/fq11nzvyjv4/episode/srg038kqds2) · Latent Space: The AI Engineer Podcast · 2026-04-15
