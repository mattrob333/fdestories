---
id: "box-cto-on-agent-guardrails-and-sandboxed-access"
title: "Box CTO on Agent Guardrails and Sandboxed Access to Sensitive Data"
author: "Ben Kus"
organization: "exa.ai"
date: "2026-11-05"
url: "https://exa.ai/library/podcast/y6q0bd2fffl/episode/ntnw7b93wr4"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["prompt-injection-exfiltration", "agent-excessive-agency", "security-compliance-rbac", "enterprise-search-permissions"]
software_types: ["agent-security-guardrails", "rag-enterprise-search"]
platforms_used: ["box", "anthropic-claude", "mcp", "openai"]
engagement_phases: ["security-governance", "production-rollout", "evaluation-hardening"]
summary: "Ben Kus states Box limits agents that access company data. Box restricts outside communication and adds action guardrails. The agent runs in a sandbox so misalignment causes limited damage."
key_takeaways: ["Reinforce safeguards around data access, untrusted input, or outside communication.", "Box treats permissions and compliance as its core durable value.", "Sandboxing limits blast radius when an agent misbehaves."]
evidence_tier: "T3"
evidence_note: "Named podcast guest, Box CTO, speaking first-hand about Box agent controls."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams may assume newer models resist prompt tricks enough to deploy freely. Kus states models improved, but untrusted input plus sensitive data plus outside communication still creates a problem."
---

## Context

Ben Kus states Box limits agents that access company data. Box restricts outside communication and adds action guardrails. The agent runs in a sandbox so misalignment causes limited damage.

## What went wrong

- **Agent with untrusted input, sensitive data access, and outside communication can leak data.** — *Root cause:* Prompt injection and agent misalignment can trick the agent into sending data or tokens.
- **Background agents may receive broad access to email and other sensitive data.** — *Root cause:* Agents run without human monitoring and can act on a job over time.

## How to respond

- **Severely limit agent ability to communicate with the outside world.** — Limits damage if the agent becomes misaligned. Trade-off: Reduces agent usefulness for external actions.
- **Put heavy action guardrails around the agent and run it in a secure sandbox.** — Damage stays inside the sandbox even if the agent misbehaves. Trade-off: Requires a controlled environment for agent execution.
- **Check prompts and untrusted content for injection attempts.** — Reduces attempts to trick the agent into leaking data. Trade-off: Adds a control layer before agent action.

## Measured outcomes and stack

- **Model tracking resistance improvement cited by guest**: 60% → 2% *(unverified)*
- **Share of Box code and work on permissions, security, and compliance**: 95% *(first-hand)*
- **Stack:** models=Anthropic models | orchestration/RAG=MCP servers | enterprise=Box

## Playbook steps

- Identify which systems hold sensitive data and require strict security.
- Limit agent outside communication for those systems.
- Run agents in a secure sandbox with action guardrails.
- Check prompts and untrusted content for injection.
- Do not grant broad email or data access to background agents without monitoring.
- **Trap / anti-pattern:** Giving an agent untrusted input, sensitive data, and outside communication at the same time.
- **Trap / anti-pattern:** Deploying background agents with broad access like a trusted employee.
- **Trap / anti-pattern:** Assuming model resistance alone replaces guardrails.
- **Ask on scoping call:** Which data does the agent need, and for what specific purpose?
- **Ask on scoping call:** Can the agent communicate outside the secure environment?
- **Ask on scoping call:** Who monitors the agent while it runs in the background?
- **Ask on scoping call:** What actions must the sandbox block even if the agent requests them?

## Key takeaways

- Reinforce safeguards around data access, untrusted input, or outside communication.

- Box treats permissions and compliance as its core durable value.

- Sandboxing limits blast radius when an agent misbehaves.

## Evidence

**T3** — Named podcast guest, Box CTO, speaking first-hand about Box agent controls.

## Source

[Ben Kus](https://exa.ai/library/podcast/y6q0bd2fffl/episode/ntnw7b93wr4) · exa.ai · 2026-11-05
