---
id: "cohere-coreweave-90-day-support"
title: "CoreWeave kept the support assistant in Slack"
author: "Cohere (customer story; Matthew Koscak, Cohere Solutions Architect)"
organization: "Cohere / CoreWeave"
date: "2026-02-03"
url: "https://cohere.com/customer-stories/coreweave"
source_type: "case-study"
industries: ["horizontal-enterprise"]
problem_types: ["workflow-orchestration", "legacy-integration", "security-compliance-rbac", "user-adoption-change-mgmt", "data-quality-silos"]
software_types: ["customer-support-automation", "agentic-workflow"]
platforms_used: ["cohere-north", "slack", "jira", "freshdesk"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "production-rollout", "adoption-training"]
summary: "Cohere describes a 90-day support deployment with CoreWeave. Support staff worked in Slack and needed to keep internal data within an approved environment."
key_takeaways: ["Bring the assistant into the existing support channel and keep retrieval inside the approved infrastructure.", "Trace a resolved ticket from the first message to the cited answer."]
evidence_tier: "T3"
evidence_note: "Cohere counts a two-day workflow review within the 90-day project. The timetable comes from the provider."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

CoreWeave, a cloud computing company providing high-performance compute for AI workloads, runs support on a "Direct to Expert" principle — connecting customers quickly with the engineers qualified to solve their issues. Facing rapid growth, it wanted to reduce third-party tools, increase automation, and remove manual steps in routing issues to engineering teams. Cohere's customer story reports the transformation with Cohere North, its agentic AI platform.

## What went wrong

- **Fragmented manual triage.** Customer support engineers (CSEs) manually pieced together context, chased missing information, submitted requests through a separate FreshDesk portal, and returned to Slack for internal troubleshooting through separate automation. It was "clunky and slow — the opposite of what we wanted."
- **Privacy perimeter.** Sensitive customer data had to stay inside CoreWeave's security perimeter; publicly hosted AI models were not acceptable.
- **Stakeholder buy-in risk.** The engagement depended on the right stakeholders staying engaged from start to finish — "the key part of a successful implementation" (Matthew Koscak, Cohere Solutions Architect).

## How they fixed it

- **Two-day on-site workflow mapping first.** Cohere worked with CoreWeave engineering and business teams to map the end-to-end process, identify specialized knowledge agents would need, and establish a timeline — starting from specific bottlenecks, not a vague "use AI for support" goal.
- **Embed in the channel of record.** North integrates via API, so it was embedded directly into Slack instead of a fixed chat UI. Flow: (1) issue arrives via Slack; (2) CSE triggers the North triage bot; (3) North pre-populates customer context (region, cluster) from backend records; (4) CSE reviews, adds nuance, confirms; (5) automation creates a Jira issue and opens a swarming channel with relevant engineering teams; (6) a North resolution agent pulls documentation and historical post-ticket reviews to suggest resolution. Human review remains at ticket confirmation and final technical resolution.
- **Private deployment and model flexibility.** North was privately deployed inside CoreWeave's own data centers, and its architecture supports multiple models and configurations matched to each use case.

## Playbook steps

1. Start with a short on-site workflow-mapping session (two days here) to name bottlenecks, required knowledge, and integration points.
2. Build inside the customer's existing communication channel (Slack) rather than imposing a new UI.
3. Keep humans confirming intake context and owning final resolution; automate assembly, not judgment.
4. Deploy privately inside the customer's perimeter when data sensitivity requires it, and choose per-step models.
5. Scope to one high-value process and prove it in a single quarter; change management and internal training here took one business week.

## Key takeaways

- Reported outcomes within a few months: mean resolution time from 4–8 days to 2–5 days; CSAT 4.9–5.0 for the vast majority of tickets; increased routing accuracy. Cohere attributes the effect to improved internal procedures coupled with North automation — not the model alone.
- Proving a high-impact use case laid the foundation for wider agentic adoption (support and critical incident response next).
- "For all of the systems we integrate with, it's been a very, very reliable platform" (Sam Odukoya, Senior Engineer, CoreWeave).

## Evidence

**T3** — Cohere counts a two-day workflow review within the 90-day project. The timetable comes from the provider.

## Source

[Cohere (customer story; Matthew Koscak, Cohere Solutions Architect)](https://cohere.com/customer-stories/coreweave) · Cohere / CoreWeave · 2026-02-03
