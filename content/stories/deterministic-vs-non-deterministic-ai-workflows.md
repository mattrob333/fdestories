---
id: "deterministic-vs-non-deterministic-ai-workflows"
title: "Deterministic vs Non-Deterministic AI Workflows for Developers"
author: "Brandon Mathis, Coston Perkins"
organization: "exa.ai"
date: "2026-06-05"
url: "https://exa.ai/library/podcast/znqzj6kj36x/episode/95qx41jx58v"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["hallucination-reliability", "legacy-integration", "evaluation-measurement", "handoff-maintainability"]
software_types: ["code-engineering-ai", "agentic-workflow"]
platforms_used: ["mcp", "postgres", "anthropic-claude", "openai", "claude-code", "github", "playwright"]
engagement_phases: ["prototype-poc", "data-integration", "evaluation-hardening", "production-rollout"]
summary: "Hosts argue agents should build a repeatable tool, not perform the task directly. They use database migrations as an example of work that needs predictable results. Non-deterministic agents can hallucinate schemas, types, and data mappings."
key_takeaways: ["Use agents to build tools for repeatable work.", "Reserve free-form agents for prototyping and exploration.", "Verify agent-built scripts before they touch production data."]
evidence_tier: "T3"
evidence_note: "Named podcast hosts and guests discuss first-hand engineering practice."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected clear markdown instructions to produce correct migrations. Results were often wrong because the agent executed the work directly without a verified, repeatable script."
---

## Context

Hosts argue agents should build a repeatable tool, not perform the task directly. They use database migrations as an example of work that needs predictable results. Non-deterministic agents can hallucinate schemas, types, and data mappings.

## What went wrong

- **Agents hallucinated new systems, types, and migration results.** — *Root cause:* Agents executed tasks directly in non-deterministic mode instead of building a verifiable script.
- **Markdown instructions alone did not guarantee correct data output.** — *Root cause:* No repeatable, inspectable process existed to verify and fix errors.

## How to respond

- **Use the agent to plan and build a migration script, then verify and execute it.** — The script is repeatable and errors can be fixed in one place. Trade-off: Requires human review before execution.
- **Use non-deterministic agents for prototyping, then move repeatable work into deterministic code.** — Exploration stays flexible while production work stays predictable. Trade-off: Prototype results do not transfer directly to production.

## Measured outcomes and stack

- **Stack:** models=Claude | orchestration/RAG=MCP | enterprise=PostgreSQL, Windows SQL Server

## Playbook steps

- Prototype the workflow with a non-deterministic agent.
- Have the agent build a script or workflow for the task.
- Review the schema, dependencies, and logic with the agent.
- Verify the script before execution.
- Store the script for repeat use and error fixes.
- **Trap / anti-pattern:** Snap MCPs into an agent and ask it to migrate data directly.
- **Trap / anti-pattern:** Treat a markdown file as sufficient code for production work.
- **Trap / anti-pattern:** Let the agent do the thing instead of building the tool that does the thing.
- **Ask on scoping call:** Does this task need repeatable, predictable results?
- **Ask on scoping call:** Can the output be verified before execution?
- **Ask on scoping call:** Should the agent prototype, build a tool, or execute directly?

## Key takeaways

- Use agents to build tools for repeatable work.

- Reserve free-form agents for prototyping and exploration.

- Verify agent-built scripts before they touch production data.

## Evidence

**T3** — Named podcast hosts and guests discuss first-hand engineering practice.

## Source

[Brandon Mathis, Coston Perkins](https://exa.ai/library/podcast/znqzj6kj36x/episode/95qx41jx58v) · exa.ai · 2026-06-05
