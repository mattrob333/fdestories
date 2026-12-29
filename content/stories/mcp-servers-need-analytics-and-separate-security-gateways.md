---
id: "mcp-servers-need-analytics-and-separate-security-gateways"
title: "MCP Servers Need Analytics and Separate Security Gateways"
author: "Naseem Al-Naji"
organization: "MLOps.community"
date: "2026-06-16"
url: "https://exa.ai/library/podcast/ks9kqzkkjyg/episode/t7018ls43qm"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["production-monitoring-drift", "security-compliance-rbac", "agent-excessive-agency"]
software_types: ["agentic-workflow", "llm-evaluation-harness"]
platforms_used: ["mcp", "anthropic-claude", "cursor", "github", "playwright"]
engagement_phases: ["discovery-scoping", "production-rollout", "handoff-maintenance"]
summary: "MCP Cat adds a product analytics layer for MCP servers. It collects feedback from agents and reports goal success statistically. The guest argues gateways should focus on security, not tool routing."
key_takeaways: ["MCP server builders need telemetry because clients hide usage errors.", "Security gateways should stay focused on security.", "Separate MCP servers reduce deployment coupling in large organizations."]
evidence_tier: "T3"
evidence_note: "Named podcast guest, co-founder of MCP Cat, speaking first-hand."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Gateway vendors assumed one gateway should route and select tools for all servers. The guest found MCP clients already pick tools well, so routing added an unnecessary layer."
---

## Context

MCP Cat adds a product analytics layer for MCP servers. It collects feedback from agents and reports goal success statistically. The guest argues gateways should focus on security, not tool routing.



- **Other tools mentioned:** MCP Cat, Cloudflare, Claude Desktop

## What went wrong

- **MCP server builders cannot see how end users interact through Claude or Cursor.** — *Root cause:* Client companies own a large part of the user experience and error visibility.
- **Gateways combine security scanning with productivity routing.** — *Root cause:* Security vendors expanded from LLM proxies into MCP proxies without separating concerns.
- **One large MCP server couples deployments across teams and products.** — *Root cause:* Shared deployment breaks other services when teams move at different paces.

## How to respond

- **Add analytics and telemetry to MCP servers to detect latency and goal failures before customers report them.** — The team could message a customer about slowdowns before the customer contacted them. Trade-off: Requires instrumentation and event setup on the server side.
- **Keep security gateways focused on security and scanning, not tool routing.** — MCP clients already select the right tools in observed use. Trade-off: Users still need separate usability solutions.
- **Split large organizations into separate MCP servers per product or goal set.** — Teams can deploy independently and users can enable or disable servers. Trade-off: More servers to deploy and manage.

## Measured outcomes and stack

- **Stack:** models=n/a | orchestration/RAG=mcp | enterprise=n/a

## Playbook steps

- Instrument each MCP server with analytics and latency events.
- Set deterministic alerts when latency or failure spikes occur.
- Use separate servers for separate products or clear goal sets.
- Use gateways for security scanning, not as the sole tool router.
- Review agent feedback statistically to find failed goals.
- **Trap / anti-pattern:** Building one gateway to load all servers and route every tool call.
- **Trap / anti-pattern:** Combining security scanning with productivity features in one gateway.
- **Trap / anti-pattern:** Running one overarching MCP server for a large organization.
- **Ask on scoping call:** Which client owns the user experience for this MCP server?
- **Ask on scoping call:** Should the gateway scan for security or route tools?
- **Ask on scoping call:** Which goals belong on one server versus separate servers?
- **Ask on scoping call:** What latency or failure event should trigger a customer alert?

## Key takeaways

- MCP server builders need telemetry because clients hide usage errors.

- Security gateways should stay focused on security.

- Separate MCP servers reduce deployment coupling in large organizations.

## Evidence

**T3** — Named podcast guest, co-founder of MCP Cat, speaking first-hand.

## Source

[Naseem Al-Naji](https://exa.ai/library/podcast/ks9kqzkkjyg/episode/t7018ls43qm) · MLOps.community · 2026-06-16
