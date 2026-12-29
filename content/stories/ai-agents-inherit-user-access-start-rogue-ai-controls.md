---
id: "ai-agents-inherit-user-access-start-rogue-ai-controls"
title: "AI Agents Inherit User Access: Start Rogue AI Controls With Identity Governance"
author: "Justin Roy and Jeff Kushner"
organization: "exa.ai"
date: "2026-09-29"
url: "https://exa.ai/library/podcast/w42f8s4s3cd/episode/mnhq8nmc7jg"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["security-compliance-rbac", "agent-excessive-agency"]
software_types: ["agentic-workflow", "agent-security-guardrails"]
platforms_used: ["claude-code", "openai", "openai-codex", "anthropic-claude", "github"]
engagement_phases: ["discovery-scoping", "security-governance", "production-rollout"]
summary: "AI agents running on employee desktops usually inherit the user's access and entitlements. Guests argue controls must start with least privilege and just-in-time access before an agent runs. They also recommend a human control point for high-impact actions and behavioral baselines to detect abnormal agent activity."
key_takeaways: ["Agent risk starts with identity and inherited access.", "Least privilege and just-in-time access limit agent reach.", "Behavioral baselines detect activity that permission rules miss."]
evidence_tier: "T3"
evidence_note: "Named podcast guests discuss agent identity risk from first-hand security roles."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected static permission rules to stop misuse. Legitimate credentials used at AI scale cross no boundary, so rules do not fire and detection must shift to behavior."
---

## Context

AI agents running on employee desktops usually inherit the user's access and entitlements. Guests argue controls must start with least privilege and just-in-time access before an agent runs. They also recommend a human control point for high-impact actions and behavioral baselines to detect abnormal agent activity.



- **Other tools mentioned:** Ruxina, UA Test

## What went wrong

- **Agents inherit full user entitlements and can act within authorized access.** — *Root cause:* Agents are designed to run with the user's identity and permissions.
- **Static allow or deny rules do not detect legitimate but excessive agent activity.** — *Root cause:* Credentials and permissions are valid, so no boundary is crossed.
- **Group membership grants broad inherited privileges to new members.** — *Root cause:* Access is assigned to groups, and members inherit all group permissions.

## How to respond

- **Define the person's blast radius before the agent runs and apply least privilege.** — Limits overextension if the agent reaches beyond the task. Trade-off: Requires access review before agent use.
- **Use just-in-time access for agent tasks.** — Reduces standing access available to the agent. Trade-off: Adds access grant timing to workflows.
- **Place a human-in-the-loop control between intent and high-impact action.** — A human can stop an action that was not intended. Trade-off: Adds review time for destructive or broad steps.
- **Build behavioral baselines for velocity, breadth, and timing.** — Abnormal shapes, such as enumerating many resources in a minute, stand out. Trade-off: Requires baseline data for normal human work.
- **Route identity attestations to managers, security, compliance, or group owners for yes or no decisions.** — Decisions come from people who can approve or revoke access. Trade-off: Requires reviewer assignment for each identity.

## Playbook steps

- Map the user's entitlements and blast radius before agent execution.
- Apply least privilege and just-in-time access for the task.
- Add human approval for high-impact or destructive operations.
- Establish behavioral baselines for velocity, breadth, and timing.
- Alert on activity shape, not only on permission checks.
- Attest human and non-human identities through accountable reviewers.
- **Trap / anti-pattern:** Assume static permission rules will catch agent misuse.
- **Trap / anti-pattern:** Let agents inherit broad group access without review.
- **Trap / anti-pattern:** Rely on one person checking a spreadsheet for access attestation.
- **Ask on scoping call:** What entitlements does the agent inherit from the user?
- **Ask on scoping call:** What is the blast radius if the agent overextends?
- **Ask on scoping call:** Which actions require human approval before execution?
- **Ask on scoping call:** What does normal human activity look like for velocity, breadth, and timing?

## Key takeaways

- Agent risk starts with identity and inherited access.

- Least privilege and just-in-time access limit agent reach.

- Behavioral baselines detect activity that permission rules miss.

## Evidence

**T3** — Named podcast guests discuss agent identity risk from first-hand security roles.

## Source

[Justin Roy and Jeff Kushner](https://exa.ai/library/podcast/w42f8s4s3cd/episode/mnhq8nmc7jg) · exa.ai · 2026-09-29
