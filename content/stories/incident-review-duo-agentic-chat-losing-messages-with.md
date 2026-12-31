---
id: "incident-review-duo-agentic-chat-losing-messages-with"
title: "GitLab incident review: agentic chat lost messages after key fetch failures"
author: "Igor Drozdov"
organization: "GitLab"
date: "2026-03-09"
url: "https://gitlab.com/gitlab-com/gl-infra/production/-/work_items/21479"
source_type: "postmortem"
industries: ["horizontal-enterprise"]
problem_types: ["production-monitoring-drift", "workflow-orchestration", "latency-cost"]
software_types: ["agentic-workflow", "code-engineering-ai"]
platforms_used: []
engagement_phases: ["production-rollout", "handoff-maintenance"]
summary: "GitLab Duo agentic chat intermittently stalled with no visible error because unhealthy workflow service pods could not verify authentication tokens. Pods now exit if fetching public keys fails at startup."
key_takeaways: ["Fail a pod at startup when it cannot load the keys it needs to serve requests.", "Surface request failures in the UI and logs so users are not left with silent stalls.", "An error rate that shifts with each deployment points at per-pod startup state."]
evidence_tier: "T2"
evidence_note: "A public first-party GitLab incident review with timeline, cause and response. The page text reviewed stops partway through the investigation timeline."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

GitLab's Duo Agentic Platform offers agentic chat in a web UI and CLI, backed by the Duo Workflow Service. In March 2026 the team ran a Severity 2 incident in which between 0 and 50% of workflow service requests in each one to three hour interval were affected.

## What went wrong

Chat sometimes failed to return a response: requests appeared to start and then stalled, with nothing in the UI or logs. Two flagship customers, including T-Mobile, were blocked from giving demos. Pods that failed to fetch public keys from gitlab.com at startup stayed unhealthy and could not verify authentication tokens. The error rate depended on how many pods fetched keys at each deployment, which made it transient. The failures happened before error capture came into play, so service monitoring missed them. Responders also examined memory saturation and long-message validation errors during the investigation.

## How they fixed it

The first patch removed in-memory caching of failed public key fetches so every request re-initialized the OIDC provider. That restored reliability but added latency. The team then brought caching back with a change: if fetching keys fails at startup, the pod exits fatally instead of remaining unhealthy. A separate networking fix resolved the connection errors to gitlab.com. After the fixes, error rates returned to normal. The review notes that the service was easy to redeploy and that scoping the problem early let GitLab Rails deployments continue.

## Key takeaways

- Fail a pod at startup when it cannot load the keys it needs to serve requests.
- Surface request failures in the UI and logs so users are not left with silent stalls.
- An error rate that shifts with each deployment points at per-pod startup state.

## Evidence

**T2** — A public first-party GitLab incident review with timeline, cause and response. The page text reviewed stops partway through the investigation timeline.

## Source

[Igor Drozdov](https://gitlab.com/gitlab-com/gl-infra/production/-/work_items/21479) · GitLab · 2026-03-09
