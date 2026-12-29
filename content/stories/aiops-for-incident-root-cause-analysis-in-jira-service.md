---
id: "aiops-for-incident-root-cause-analysis-in-jira-service"
title: "AIOps for Incident Root Cause Analysis in Jira Service Management"
author: "Sathish Kumar"
organization: "Developer Summit"
date: "unknown"
url: "https://www.youtube.com/watch?v=Gh2m7Kx8TIs"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["production-monitoring-drift", "workflow-orchestration", "evaluation-measurement"]
software_types: ["sre-incident-investigation", "agentic-workflow"]
platforms_used: ["jira", "mcp", "salesforce", "slack", "confluence", "bitbucket", "github", "kafka"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "Satish Kumar describes AI use for alert management, incident management, and root cause analysis in Jira Service Management. He breaks mean time to resolve into detection, engagement, mitigation, and resolution phases. He also describes challenges in complex microservice environments with many dependencies and change sources."
key_takeaways: ["MTTR splits into detection, engagement, mitigation, and resolution.", "Engagement delay often dominates incident time.", "Mitigation stops customer impact before root cause is known.", "5 Whys works only as a linked chain, not five separate questions."]
evidence_tier: "T2"
evidence_note: "Named Atlassian senior principal engineer speaking first-hand about Jira Service Management work."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected root cause analysis to focus on finding the underlying cause after an incident. In practice, incident work also requires fast detection, engagement of the right people, and short-term mitigation to stop customer impact."
---

## Context

Satish Kumar describes AI use for alert management, incident management, and root cause analysis in Jira Service Management. He breaks mean time to resolve into detection, engagement, mitigation, and resolution phases. He also describes challenges in complex microservice environments with many dependencies and change sources.

## What went wrong

- **Incidents in large microservice environments involve hundreds or thousands of services and dependencies.** — *Root cause:* Dependencies include databases, cache, and message queues, and multiple changes interact.
- **Teams must sift through change logs to find faulty changes.** — *Root cause:* Changes appear as deployments, pull requests, and commits.
- **Much incident time is spent getting the right people in the room.** — *Root cause:* Responders must identify the right service owner and subject matter experts.

## How to respond

- **Use a divide-and-conquer approach to batch changes and isolate a faulty build or release.** — The speaker cited this approach used at Facebook for broken builds and releases.
- **Use 5 Whys during post-incident review, with each why answering the previous why.** — The chain peels layers to reach the underlying cause instead of surface symptoms.
- **Track MTTD, MTTE, mitigation time, and resolution time separately under MTTR.** — Separate phases show whether delay comes from detection, engagement, mitigation, or long-term fix.

## Measured outcomes and stack

- **Stack:** models=n/a | orchestration/RAG=n/a | enterprise=Jira Service Management

## Playbook steps

- Define detection, engagement, mitigation, and resolution phases for each incident.
- Measure MTTD, MTTE, and MTTR separately.
- Mitigate customer impact first, even before the root cause is known.
- Use divide and conquer on recent deployments, pull requests, and commits.
- Run a blameless 5 Whys review after the incident.
- Convert findings into architecture and resiliency action items.
- **Trap / anti-pattern:** Writing five unrelated whys instead of a chain where each why answers the previous one.
- **Trap / anti-pattern:** Skipping blameless postmortem practice and missing the fundamental cause.
- **Trap / anti-pattern:** Focusing only on final resolution and ignoring detection and engagement delays.
- **Ask on scoping call:** Which data sources can the AI SRE agent query during an incident?
- **Ask on scoping call:** How will the agent identify the right service owner and experts?
- **Ask on scoping call:** What change sources must be searched: deployments, pull requests, or commits?
- **Ask on scoping call:** How will mitigation actions be approved before execution?

## Key takeaways

- MTTR splits into detection, engagement, mitigation, and resolution.

- Engagement delay often dominates incident time.

- Mitigation stops customer impact before root cause is known.

- 5 Whys works only as a linked chain, not five separate questions.

## Evidence

**T2** — Named Atlassian senior principal engineer speaking first-hand about Jira Service Management work.

## Source

[Sathish Kumar](https://www.youtube.com/watch?v=Gh2m7Kx8TIs) · Developer Summit · unknown
