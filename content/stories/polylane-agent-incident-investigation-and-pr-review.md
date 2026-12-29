---
id: "polylane-agent-incident-investigation-and-pr-review"
title: "Polylane: Agent Incident Investigation and PR Review Bottleneck"
author: "Boris Tane"
organization: "devtools.fm"
date: "2026-10-19"
url: "https://exa.ai/library/podcast/f8yz8x9p3zv/episode/y5pdnp2zb06"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["production-monitoring-drift", "agent-excessive-agency", "user-adoption-change-mgmt", "handoff-maintainability"]
software_types: ["sre-incident-investigation", "code-engineering-ai"]
platforms_used: ["datadog", "slack", "mcp", "openai-codex", "github"]
engagement_phases: ["prototype-poc", "production-rollout", "adoption-training"]
summary: "Boris Tane built Polylane to investigate incidents across multiple observability sources. The agent uses memory of prior investigations to avoid false positives. Polylane opens pull requests instead of deploying directly to production."
key_takeaways: ["Cross-platform data access matters more than a single observability source.", "Investigation memory prevents repeated false-positive investigations.", "Autonomous fixing shifts work to code review rather than removing it."]
evidence_tier: "T3"
evidence_note: "Named podcast guest describes his startup Polylane first-hand."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected agents could fix problems and deploy directly. In practice, teams still require human review, so the bottleneck shifts from fixing bugs to reviewing pull requests."
---

## Context

Boris Tane built Polylane to investigate incidents across multiple observability sources. The agent uses memory of prior investigations to avoid false positives. Polylane opens pull requests instead of deploying directly to production.



- **Other tools mentioned:** Honeycomb, ClickHouse, Vercel, Cloudflare Workers, PagerDuty

## What went wrong

- **On-call engineers lack visibility into application behavior during outages.** — *Root cause:* Observability data is split across platforms and tools.
- **Agents flag known slow systems as new latency problems.** — *Root cause:* Agent lacks memory of prior investigation findings.
- **Autonomous fixes create a pull request review overload.** — *Root cause:* Teams do not fully trust model-written code and cannot deploy directly.

## How to respond

- **Connect Polylane to Honeycomb, Datadog, Vercel, and Cloudflare to investigate holistically.** — Investigation uses data beyond a single existing source. Trade-off: Requires integration with multiple legacy platforms.
- **Store post-investigation learnings, such as a ClickHouse database taking at least three seconds, in agent memory.** — Agent can stop investigation when latency matches a known baseline. Trade-off: Memory must distinguish normal system behavior from real faults.
- **Require a pull request before production deployment and allow tuning of which issues submit pull requests.** — Teams retain control while lower-priority issues can be filed without pull requests. Trade-off: Review work remains and can become the new bottleneck.

## Measured outcomes and stack

- **Stack:** models=n/a | orchestration/RAG=MCP, Agent memory systems | enterprise=Datadog, Honeycomb, Vercel, Cloudflare, Slack

## Playbook steps

- Connect the investigation agent to all relevant observability sources.
- Record investigation findings in persistent memory.
- Check memory before treating high latency as a new fault.
- Open pull requests instead of deploying directly to production.
- Tune pull request submission by issue criticality.
- **Trap / anti-pattern:** Deploying agent fixes directly to production without review.
- **Trap / anti-pattern:** Treating an observability platform as only a database accessible via MCP or API.
- **Trap / anti-pattern:** Enabling fixes for every low-level bug without a trusted code review agent.
- **Ask on scoping call:** Which observability platforms must the agent query?
- **Ask on scoping call:** What known system baselines should the agent store in memory?
- **Ask on scoping call:** Which issue types may open pull requests automatically?
- **Ask on scoping call:** How will teams review agent-generated code at scale?

## Key takeaways

- Cross-platform data access matters more than a single observability source.

- Investigation memory prevents repeated false-positive investigations.

- Autonomous fixing shifts work to code review rather than removing it.

## Evidence

**T3** — Named podcast guest describes his startup Polylane first-hand.

## Source

[Boris Tane](https://exa.ai/library/podcast/f8yz8x9p3zv/episode/y5pdnp2zb06) · devtools.fm · 2026-10-19
