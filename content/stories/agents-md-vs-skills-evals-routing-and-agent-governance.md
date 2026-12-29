---
id: "agents-md-vs-skills-evals-routing-and-agent-governance"
title: "AGENTS.md vs Skills: Evals, Routing, and Agent Governance"
author: "Maria Vechtomova"
organization: "exa.ai"
date: "2026-08-24"
url: "https://exa.ai/library/podcast/jttt89lqsgb/episode/vhn3gqp67xm"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "security-compliance-rbac", "handoff-maintainability"]
software_types: ["agentic-workflow", "llm-evaluation-harness", "code-engineering-ai"]
platforms_used: ["databricks-lakehouse", "kubernetes", "cursor", "openai-codex", "mcp", "hubspot", "anthropic-claude", "notion-ai"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "security-governance"]
summary: "The guest compares AGENTS.md files and skills for agent governance. She reports that a single agent outperformed skills in one test because skills did not trigger reliably. The hosts describe a router pattern that points tools to one AGENTS.md file and links skills across tool folders."
key_takeaways: ["A simple baseline can beat skills if triggers fail.", "One router file reduces drift across tools.", "Code-based checks help, but do not replace evals.", "Permission inheritance in MCP needs explicit configuration."]
evidence_tier: "T3"
evidence_note: "Named podcast guest discusses first-hand MLOps and agent work."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected skills to improve agent behavior. In practice, skills triggered unreliably, so a simple single-agent baseline performed better."
---

## Context

The guest compares AGENTS.md files and skills for agent governance. She reports that a single agent outperformed skills in one test because skills did not trigger reliably. The hosts describe a router pattern that points tools to one AGENTS.md file and links skills across tool folders.



- **Other tools mentioned:** Cauchy, MotherDoc

## What went wrong

- **Skills did not trigger reliably.** — *Root cause:* Trigger behavior varied across tools and setups.
- **Different contributors used different models and tool setups.** — *Root cause:* No single distribution point for skills across Cursor, Codex, and Claude.
- **MCP access could inherit broad user permissions.** — *Root cause:* Some integrations did not enforce per-user permissions.
- **Non-deterministic outputs failed simple checks occasionally.** — *Root cause:* Model output varied between runs.

## How to respond

- **Use AGENTS.md as a router to all skills.** — It gave Cursor, Codex, and Claude one entry point. Trade-off: Requires maintaining one central file and links.
- **Symlink skill folders across tool-specific folders.** — One skill source distributed to multiple tools. Trade-off: Symlinks add setup complexity.
- **Use code-based checks for output length, field types, and character limits.** — Checks caught structural failures without full manual review. Trade-off: Checks do not cover semantic quality.
- **Keep generic must-do and must-not-do rules in a long Claude file, not in skills.** — Generic rules applied across tasks. Trade-off: Rules remain vibe-based without strong evaluation.

## Measured outcomes and stack

- **Stack:** models=n/a | orchestration/RAG=AGENTS.md router, Skills, MCP | enterprise=Databricks, Kubernetes, HubSpot

## Playbook steps

- Test a simple single-agent baseline before adding skills.
- Measure skill trigger reliability in evals.
- Create one AGENTS.md router for all skills.
- Symlink skills into each tool folder from one source.
- Add code-based checks for output length and field types.
- Review failure ratios across many observations, not single runs.
- **Trap / anti-pattern:** Adopting MCP or skills without building evals first.
- **Trap / anti-pattern:** Assuming MCP enforces per-user permissions.
- **Trap / anti-pattern:** Treating one manual test as a full evaluation.
- **Trap / anti-pattern:** Putting generic rules only in skills instead of a shared instruction file.
- **Ask on scoping call:** Which tools and models will contributors use?
- **Ask on scoping call:** How will you measure skill trigger reliability?
- **Ask on scoping call:** Does each MCP integration enforce per-user permissions?
- **Ask on scoping call:** What code-based checks define acceptable output?

## Key takeaways

- A simple baseline can beat skills if triggers fail.

- One router file reduces drift across tools.

- Code-based checks help, but do not replace evals.

- Permission inheritance in MCP needs explicit configuration.

## Evidence

**T3** — Named podcast guest discusses first-hand MLOps and agent work.

## Source

[Maria Vechtomova](https://exa.ai/library/podcast/jttt89lqsgb/episode/vhn3gqp67xm) · exa.ai · 2026-08-24
