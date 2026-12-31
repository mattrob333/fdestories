---
id: "palana-part-1-why-grab-built-a-secure-platform-for"
title: "Grab built Palana to contain autonomous agents away from laptop credentials"
author: "Kevin Littlejohn"
organization: "Grab"
date: "2026-06-19"
url: "https://engineering.grab.com/palana-part-1-secure-platform-for-ai-agents"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["security-compliance-rbac", "agent-excessive-agency", "prompt-injection-exfiltration"]
software_types: ["agent-security-guardrails", "agentic-workflow"]
platforms_used: ["kubernetes", "anthropic-claude", "slack"]
engagement_phases: ["security-governance", "production-rollout"]
summary: "Grab found that long-running agents with tools, credentials and network access outgrew developer laptops and plain containers. Its Kubernetes platform, Palana, isolates each agent and keeps sensitive credentials in a proxy."
key_takeaways: ["Containers package a runtime but do not decide identity, egress or who can stop an agent.", "Give the agent placeholder tokens and let a proxy insert real credentials.", "Place kill switches in the control plane so stopping does not rely on the agent cooperating."]
evidence_tier: "T2"
evidence_note: "First-hand Grab engineering post about an in-house platform. It describes design rationale and reports no specific security incident or measured outcome."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Kevin Littlejohn describes Palana, a proprietary system built by Grab's CyberSecurity team to run autonomous and semi-autonomous agents. The first need was security research: running and investigating OpenClaw and related frameworks without exposing the internal network or placing raw credentials inside the runtime. It grew into remote coding, Slack automation, internal assistants and long-lived operational agents, and now runs hundreds of agents.

## What went wrong

The obstacle was the way agent use was growing. Assistants that live on a laptop lack shared access and persistent state, and they inherit whatever the machine can reach. Long-running agents also need to survive sleep, dependency drift and network changes. Teams kept asking which user an agent acts for, what credentials it can use, whether it can see another user's state or reach the internet directly, how to inspect its model, Git and HTTP activity, and how to stop it. Passing credentials as environment variables or mounted files is risky when an agent may run untrusted code or install packages.

## How they fixed it

Each agent gets its own Kubernetes namespace, service account, storage, network policy and Vault scope, with communication between agents only through explicit peering. HTTP and HTTPS egress passes through an Envoy and external authorization path with Open Policy Agent checks and structured logs. Proxy-only secrets are read by the proxy layer, so the agent sees placeholders such as TOKEN_GITHUB_PAT that are replaced on the way out. Model access goes through a LiteLLM wrapper with per-agent credentials, Git traffic goes through a bastion, and kill switches and idle shutdown act from outside the agent process. Self-service tooling aims to make the safe path the easy one.

## Key takeaways

- Containers package a runtime but do not decide identity, egress or who can stop an agent.
- Give the agent placeholder tokens and let a proxy insert real credentials.
- Place kill switches in the control plane so stopping does not rely on the agent cooperating.

## Evidence

**T2**: First-hand Grab engineering post about an in-house platform. It describes design rationale and reports no specific security incident or measured outcome.

## Source

[Kevin Littlejohn](https://engineering.grab.com/palana-part-1-secure-platform-for-ai-agents) · Grab · 2026-06-19
