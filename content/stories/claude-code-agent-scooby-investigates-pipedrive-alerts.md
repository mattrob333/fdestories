---
id: "claude-code-agent-scooby-investigates-pipedrive-alerts"
title: "Claude Code Agent Scooby Investigates Pipedrive Alerts Read-Only"
author: "Aleksandr Smirnov"
organization: "exa.ai"
date: "2026-11-30"
url: "https://exa.ai/library/podcast/cxqm3t2sr4k/episode/2k299s0l90s"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["production-monitoring-drift", "hallucination-reliability", "security-compliance-rbac", "latency-cost", "handoff-maintainability"]
software_types: ["sre-incident-investigation", "agentic-workflow"]
platforms_used: ["claude-code", "kubernetes", "slack", "confluence", "jira", "mcp", "anthropic-claude", "github"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "Aleksandr Smirnov built Scooby, a Claude Code agent, to investigate Pipedrive alerts. Scooby uses an orchestrator skill and expert skills for logs, metrics, traces, CI/CD, and Kubernetes. Scooby stays read-only and the triggering engineer or on-call person owns the decision to act."
key_takeaways: ["Read-only access limits blast radius for an on-call agent.", "Split skills by domain to route investigations correctly.", "Internal context matters more than generic alert handling.", "Human verification remains required because output can sound convincing but be wrong."]
evidence_tier: "T3"
evidence_note: "Named podcast guest describes first-hand build at Pipedrive."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected an off-the-shelf tool to handle Pipedrive alerts. Holmes GPT gave generic answers and required 5 to 10 minutes of YAML setup per alert, so Smirnov built a custom agent instead."
---

## Context

Aleksandr Smirnov built Scooby, a Claude Code agent, to investigate Pipedrive alerts. Scooby uses an orchestrator skill and expert skills for logs, metrics, traces, CI/CD, and Kubernetes. Scooby stays read-only and the triggering engineer or on-call person owns the decision to act.



- **Other tools mentioned:** Holmes GPT, Grafana, kubectl

## What went wrong

- **Holmes GPT required heavy setup for every alert.** — *Root cause:* Environment and YAML configuration per investigation.
- **Off-the-shelf tool lacked Pipedrive-specific context.** — *Root cause:* Generic instructions did not match internal infrastructure and alert channels.
- **Scooby can hallucinate with convincing output.** — *Root cause:* LLM generation without guaranteed correctness.
- **Infrastructure changes can make skills stale.** — *Root cause:* Skills contain investigation instructions that drift from real systems.

## How to respond

- **Split one large skill into an orchestrator skill and expert skills.** — Orchestrator selects the needed expert skill and its MCP tools per investigation. Trade-off: More skills to maintain, but routing is clearer.
- **Teach Scooby Pipedrive Slack alert channels and internal MCP group.** — Agent checks internal service documentation before investigation. Trade-off: Requires internal knowledge curation.
- **Restrict Scooby to read-only tools.** — Agent cannot modify state and break systems. Trade-off: Agent cannot fix infrastructure directly.
- **Add release disclaimer and keep human decision ownership.** — Triggering person or on-call person decides action. Trade-off: Engineers must still verify output.

## Measured outcomes and stack

- **Alert investigations**: 6.5K *(vendor-claimed)*
- **Typical investigation time**: five minutes *(first-hand)*
- **Typical investigation cost**: $1.6 *(first-hand)*
- **Holmes GPT setup time per alert**: five or 10 minutes *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=Claude Code skills, Orchestrator skill, Expert skills, MCP tools | enterprise=Kubernetes, Slack, Confluence, Jira, Grafana

## Playbook steps

- Build an orchestrator skill that routes to expert skills.
- Define expert skills for logs, metrics, traces, CI/CD, and Kubernetes.
- List allowed read-only MCP tools in each skill.
- Teach the agent internal alert channels and architecture documentation.
- Keep skills generic and check current documentation before investigation.
- Keep the agent read-only and assign action ownership to a human.
- **Trap / anti-pattern:** Do not blindly trust a confident LLM summary.
- **Trap / anti-pattern:** Do not give an investigation agent write access by default.
- **Trap / anti-pattern:** Do not put all investigation logic in one huge skill file.
- **Trap / anti-pattern:** Do not assume generic tools know internal infrastructure.
- **Ask on scoping call:** Which read-only data sources can the agent access?
- **Ask on scoping call:** Who owns the decision to act on an investigation?
- **Ask on scoping call:** How will engineers verify hallucinated or wrong summaries?
- **Ask on scoping call:** How often will skills drift from real infrastructure?

## Key takeaways

- Read-only access limits blast radius for an on-call agent.

- Split skills by domain to route investigations correctly.

- Internal context matters more than generic alert handling.

- Human verification remains required because output can sound convincing but be wrong.

## Evidence

**T3** — Named podcast guest describes first-hand build at Pipedrive.

## Source

[Aleksandr Smirnov](https://exa.ai/library/podcast/cxqm3t2sr4k/episode/2k299s0l90s) · exa.ai · 2026-11-30
