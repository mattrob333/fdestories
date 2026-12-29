---
id: "coding-agents-fail-from-missing-engineering-not-model"
title: "Coding Agents Fail From Missing Engineering, Not Model Capability"
author: "Renan Batas"
organization: "ex a.ai / Machine Learning Tech Brief By HackerNoon"
date: "2026-11-17"
url: "https://exa.ai/library/podcast/lh8wx2dzpns/episode/2xrr005mlnf"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["handoff-maintainability", "evaluation-measurement", "agent-excessive-agency", "workflow-orchestration"]
software_types: ["code-engineering-ai"]
platforms_used: ["claude-code", "anthropic-claude", "mcp", "langsmith", "braintrust"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "The guest argues coding agents fail less from model capability than from missing engineering around the model. Instructions, rules, skills, sub-agents, hooks, permissions, and memory form software that needs testing. Hooks and permissions guarantee effects. Instructions only request behavior."
key_takeaways: ["The context window is the scarce resource.", "An instruction is a request. A hook is a guarantee.", "Agents copy what they see in the codebase.", "When an agent errs, fix the missing layer, not the next prompt."]
evidence_tier: "T3"
evidence_note: "Named podcast guest presenting first-hand coding-agent setup experience."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The author expected longer instruction files to fix agent errors. In reality, carefully written rules were never loaded, referenced wrong paths, and a trusted block let everything through for weeks."
---

## Context

The guest argues coding agents fail less from model capability than from missing engineering around the model. Instructions, rules, skills, sub-agents, hooks, permissions, and memory form software that needs testing. Hooks and permissions guarantee effects. Instructions only request behavior.

## What went wrong

- **Agent put network calls inside screen components and duplicated existing helpers.** — *Root cause:* Fixes were added as sentences to the next request instead of tested configuration.
- **Carefully written rules were never read by the tool.** — *Root cause:* Rules expected folder names different from real ones and an old duplicate file contradicted the new one.
- **A trusted protective block let everything through for weeks.** — *Root cause:* Original hooks called an interpreter that did not exist on the machine.
- **Vague briefs made sub-agents duplicate work, leave gaps, or misread tasks.** — *Root cause:* Briefs lacked goal, acceptance criteria, decided files, limits, and report format.

## How to respond

- **Treat instruction files as software. Inspect what the tool actually loads and test the files.** — Revealed unread rules, wrong paths, stale test counts, and a contradictory duplicate file.
- **Use hooks and permissions for effects that cannot fail. Use instructions only for judgment-based guidance.** — Guarantees do not depend on the model obeying an instruction. Trade-off: Hooks and permissions require deterministic checks.
- **Use sub-agents with fresh context, restricted tools, and fixed report formats.** — Isolates context, restricts permissions, and provides a second opinion. Trade-off: Requires complete briefs with acceptance criteria and limits.
- **Have the main agent verify acceptance criteria, run verification commands, and compare error counts before review.** — Prevents trusting reports without checking code and results. Trade-off: Adds supervision steps after each sub-agent report.

## Measured outcomes and stack

- **Stack:** models=n/a | orchestration/RAG=skills, sub-agents, hooks, permissions, path-scoped rules | enterprise=n/a

## Playbook steps

- Inspect which instruction files the tool actually loads.
- Remove duplicate or contradictory instruction files.
- Put non-negotiable effects in hooks or permissions.
- Put judgment guidance in instructions or path-scoped rules.
- Use skills for focused, reusable task procedures.
- Use sub-agents for isolated context and read-only review.
- **Trap / anti-pattern:** Adding one more sentence to the next request after an agent error.
- **Trap / anti-pattern:** Treating instruction files as notes to a colleague instead of software.
- **Trap / anti-pattern:** Assuming a rule in context guarantees obedience in long tasks.
- **Trap / anti-pattern:** Letting an agent work in a codebase full of duplication and giant files.
- **Trap / anti-pattern:** Trusting a sub-agent report without checking the code.
- **Ask on scoping call:** Who decides that this piece comes into play?
- **Ask on scoping call:** What happens when it fails?
- **Ask on scoping call:** How would a person check it?
- **Ask on scoping call:** Can this rule be violated? If not, use a hook or permission.

## Key takeaways

- The context window is the scarce resource.

- An instruction is a request. A hook is a guarantee.

- Agents copy what they see in the codebase.

- When an agent errs, fix the missing layer, not the next prompt.

## Evidence

**T3** — Named podcast guest presenting first-hand coding-agent setup experience.

## Source

[Renan Batas](https://exa.ai/library/podcast/lh8wx2dzpns/episode/2xrr005mlnf) · ex a.ai / Machine Learning Tech Brief By HackerNoon · 2026-11-17
