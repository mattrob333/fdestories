---
id: "livekit-multi-cloud-overlay-for-voice-ai-scaling"
title: "LiveKit Multi-Cloud Overlay for Voice AI Scaling"
author: "Russ d’Sa"
organization: "ex a.ai / The Engineering Leadership Podcast"
date: "2026-06-23"
url: "https://exa.ai/library/podcast/yvtj2661qhj/episode/1vxjdg35m1b"
source_type: "interview-podcast"
industries: ["financial-services", "healthcare", "retail-ecommerce", "horizontal-enterprise"]
problem_types: ["latency-cost", "production-monitoring-drift", "dependency-lock-in"]
software_types: ["voice-ai", "agentic-workflow"]
platforms_used: ["livekit", "openai", "google-gemini", "azure", "openai-codex", "anthropic-claude", "claude-code", "slack", "github", "whatsapp"]
engagement_phases: ["discovery-scoping", "prototype-poc", "production-rollout", "handoff-maintenance"]
summary: "LiveKit built a global network of media servers to route voice and video with low latency. The team chose a multi-cloud overlay from the start. They accepted early outages to avoid dependence on one cloud provider."
key_takeaways: ["Multi-cloud from day one avoids a hard migration later.", "Global media server placement supports low-latency voice.", "Early adopters of voice AI include financial services, healthcare, customer support, and retail."]
evidence_tier: "T3"
evidence_note: "Named podcast guest, CEO and co-founder at Livekit, first-hand account."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected a single cloud provider could support the system. Reality showed one provider outage would take the system down, so they built across multiple providers."
---

## Context

LiveKit built a global network of media servers to route voice and video with low latency. The team chose a multi-cloud overlay from the start. They accepted early outages to avoid dependence on one cloud provider.



- **Other tools mentioned:** AWS, GCP, DigitalOcean, Linode, Akamai, Character AI, Eleven Labs, WebRTC

## What went wrong

- **Dependence on a single cloud provider created outage risk.** — *Root cause:* Media servers ran in one provider region or account.
- **Novel real-time voice system had no software mitigations for new failure modes.** — *Root cause:* Technology was new and unproven at scale.
- **Transitioning to multi-cloud while live is extremely difficult.** — *Root cause:* System was already running in production.

## How to respond

- **Built an overlay network across AWS, GCP, Azure, DigitalOcean, Linode, and Akamai.** — Servers could route media across providers and survive one provider outage. Trade-off: Accepted many early outages during the novel build.
- **Deployed media servers globally as a network.** — Global placement gave scale, performance, and reliability for low-latency routing. Trade-off: Required about two years of work on the routing system.

## Measured outcomes and stack

- **Stack:** models=GPT-3.5 | orchestration/RAG=LiveKit Cloud global media server network, Overlay network across cloud providers | enterprise=n/a

## Playbook steps

- Decide multi-cloud architecture before production scale.
- Build an overlay network to route media across providers.
- Deploy media servers globally for low latency.
- Expect outages in a novel system and plan mitigations over time.
- **Trap / anti-pattern:** Depend on one cloud provider for a real-time system.
- **Trap / anti-pattern:** Wait to add multi-cloud support until after scale.
- **Trap / anti-pattern:** Assume a system can be perfect forever.
- **Ask on scoping call:** Which cloud providers will host media servers?
- **Ask on scoping call:** What happens if one provider goes down?
- **Ask on scoping call:** What latency target applies for voice routing?
- **Ask on scoping call:** Which industries will use phone-based voice first?

## Key takeaways

- Multi-cloud from day one avoids a hard migration later.

- Global media server placement supports low-latency voice.

- Early adopters of voice AI include financial services, healthcare, customer support, and retail.

## Evidence

**T3** — Named podcast guest, CEO and co-founder at Livekit, first-hand account.

## Source

[Russ d’Sa](https://exa.ai/library/podcast/yvtj2661qhj/episode/1vxjdg35m1b) · ex a.ai / The Engineering Leadership Podcast · 2026-06-23
