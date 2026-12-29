---
id: "agent-identity-and-intent-monitoring-to-control-cost"
title: "Agent Identity and Intent Monitoring to Control Cost and Drift"
author: "Amir Ofek"
organization: "Hacker Valley Studio / exa.ai"
date: "2026-09-16"
url: "https://exa.ai/library/podcast/0n1g46s14s0/episode/s8nh27mn412"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["agent-excessive-agency", "runaway-cost-loops", "security-compliance-rbac", "production-monitoring-drift", "prompt-injection-exfiltration"]
software_types: ["agentic-workflow", "agent-security-guardrails"]
platforms_used: ["anthropic-claude", "salesforce", "servicenow", "sap-s4hana", "google-gemini", "huggingface", "workday", "notion-ai", "kubernetes"]
engagement_phases: ["security-governance", "production-rollout", "evaluation-hardening"]
summary: "Amir Ofek argues AI agents need separate identities and intent monitoring, not only careful prompting. Agents inherit user permissions and can act without oversight. He reports client concern about runaway token cost before security incidents."
key_takeaways: ["Agents need identities separate from the users who deploy them.", "Intent monitoring must run continuously, not only at prompt time.", "Financial risk from runaway agents can appear before security incidents.", "A supervisor layer is needed for high-volume, high-speed agent activity."]
evidence_tier: "T3"
evidence_note: "Named podcast guest, CEO and co-founder of Azome, speaking first-hand about client concerns."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams assumed careful prompting gave visibility into agent intent. In practice, agents drifted from their original purpose and ran unchecked until costs appeared."
---

## Context

Amir Ofek argues AI agents need separate identities and intent monitoring, not only careful prompting. Agents inherit user permissions and can act without oversight. He reports client concern about runaway token cost before security incidents.



- **Other tools mentioned:** Azome

## What went wrong

- **Agents inherited user permissions and acted without separate identity controls.** — *Root cause:* Teams deployed agents on personal devices and in production without identity enforcement.
- **Agents drifted from original prompt intent during runtime.** — *Root cause:* Prompting alone did not provide continuous intent measurement.
- **Unmonitored agents consumed large token budgets before detection.** — *Root cause:* No supervisor monitored agent activity or cost in real time.

## How to respond

- **Grant agents a distinct identity with defined authorization, similar to employee onboarding.** — It separates agent access from the human user who created it.
- **Monitor agent intent continuously against the original design purpose and flag drift.** — Agent intent can be compared to the original prompt direction over time.
- **Deploy a supervisor agent, named ITO, to hover over all agents constantly.** — A dedicated monitor watches high-volume agent activity that humans cannot track.

## Measured outcomes and stack

- **Single-day agent cost reported by a client**: $150,000 *(vendor-claimed)*

## Playbook steps

- Assign each enterprise agent its own identity and permission scope.
- Record the original intended purpose from the initial prompt.
- Measure current intent against that purpose during runtime.
- Alert on intent drift before the agent completes unintended actions.
- Monitor token spend continuously, not only at month end.
- **Trap / anti-pattern:** Assume careful prompting gives full visibility into agent behavior.
- **Trap / anti-pattern:** Let agents inherit a human user's full permissions by default.
- **Trap / anti-pattern:** Treat prompt injection as the first risk before runaway cost and drift.
- **Trap / anti-pattern:** Wait for the monthly bill to discover uncontrolled agent activity.
- **Ask on scoping call:** Which agents inherit which human permissions today?
- **Ask on scoping call:** What is the defined intent for each agent, and how is drift detected?
- **Ask on scoping call:** What cost limit stops an agent automatically?
- **Ask on scoping call:** Who reviews agent actions outside business hours?

## Key takeaways

- Agents need identities separate from the users who deploy them.

- Intent monitoring must run continuously, not only at prompt time.

- Financial risk from runaway agents can appear before security incidents.

- A supervisor layer is needed for high-volume, high-speed agent activity.

## Evidence

**T3** — Named podcast guest, CEO and co-founder of Azome, speaking first-hand about client concerns.

## Source

[Amir Ofek](https://exa.ai/library/podcast/0n1g46s14s0/episode/s8nh27mn412) · Hacker Valley Studio / exa.ai · 2026-09-16
