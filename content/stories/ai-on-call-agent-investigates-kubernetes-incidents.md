---
id: "ai-on-call-agent-investigates-kubernetes-incidents"
title: "AI On-Call Agent Investigates Kubernetes Incidents and Opens Fix PRs for Human Review"
author: "Nawaz Dhandala"
organization: "DevOps Paradox / OneUptime"
date: "2026-11-25"
url: "https://exa.ai/library/podcast/pflx55kbyf0/episode/rpltfcm7bb8"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["production-monitoring-drift", "agent-excessive-agency", "handoff-maintainability"]
software_types: ["sre-incident-investigation", "code-engineering-ai"]
platforms_used: ["kubernetes", "github", "openai", "anthropic-claude", "datadog"]
engagement_phases: ["prototype-poc", "production-rollout", "handoff-maintenance"]
summary: "The guest describes an AI agent connected to a Kubernetes cluster. The agent investigates live incidents and can create a fix PR on GitHub. A human reviews and merges the PR before deployment. The guest argues production still needs a human in the loop, while test or staging can allow auto-ship."
key_takeaways: ["Investigation can be automated while merge stays human-controlled.", "Surface fixes can hide upstream root causes.", "Staging is the safer boundary for autonomous shipping.", "Review focus shifts from code details to architecture and data model changes."]
evidence_tier: "T3"
evidence_note: "Named podcast guest from OneUptime describes his product workflow first-hand."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected AI could eventually fix and ship code on its own. The guest says current models often apply a surface fix, such as a null check, instead of finding the upstream cause."
---

## Context

The guest describes an AI agent connected to a Kubernetes cluster. The agent investigates live incidents and can create a fix PR on GitHub. A human reviews and merges the PR before deployment. The guest argues production still needs a human in the loop, while test or staging can allow auto-ship.



- **Other tools mentioned:** OneUptime, Quinn

## What went wrong

- **Agent may apply a knee-jerk fix for a null pointer exception instead of finding the upstream cause.** — *Root cause:* Model choice and shallow remediation logic; cheaper models were cited as an example.
- **Auto-remediation in production carries risk if the agent changes source code without review.** — *Root cause:* Code-writing agents change source, unlike older remediation that only restarted, failed over, rolled back, or scaled.
- **Some teams lack a usable test environment for safe auto-ship.** — *Root cause:* No test environment exists, or startup from zero takes about three hours.

## How to respond

- **Require human review and merge of the agent-created PR before deployment to Kubernetes.** — Guest states the end-to-end loop completes only after merge. Trade-off: Human still wakes for review, but investigation and fix preparation happen first.
- **Allow auto-remediate and auto-ship only in test or staging environments identical to production.** — Guest presents staging as the safe place for autonomous shipping. Trade-off: Requires a continuously running staging environment.
- **Shift human review from code nitty-gritties to architecture and model changes, such as new database tables.** — Guest says this is the current human-in-the-loop point in his team. Trade-off: Reviewers must judge design impact rather than line-level code.

## Measured outcomes and stack

- **Estimated API cost per employee per year**: $100,000 a year per employee *(vendor-claimed)*
- **Estimated output per AI-assisted employee**: 10 engineers or 15 engineers worth of work *(vendor-claimed)*
- **Stack:** models=n/a | orchestration/RAG=OneUptime agent | enterprise=Kubernetes cluster, GitHub

## Playbook steps

- Connect the agent to the Kubernetes cluster and host.
- Let the agent investigate the live incident, such as a crash loop backoff.
- Have the agent create a fix PR on GitHub instead of deploying directly.
- Page the human after investigation finishes.
- Require human review of architecture and model changes before merge.
- Deploy only after merge.
- **Trap / anti-pattern:** Do not let a cheaper model apply a null check without checking the upstream cause.
- **Trap / anti-pattern:** Do not auto-ship agent code to production without human review.
- **Trap / anti-pattern:** Do not assume a test environment exists or starts quickly enough for incident use.
- **Ask on scoping call:** Do you have a staging environment that runs continuously and matches production?
- **Ask on scoping call:** Who reviews architecture and model changes before merge?
- **Ask on scoping call:** Which model will the agent use, and what is the cost per employee?
- **Ask on scoping call:** What actions may the agent take live: investigate only, or also restart, fail over, roll back, or scale?

## Key takeaways

- Investigation can be automated while merge stays human-controlled.

- Surface fixes can hide upstream root causes.

- Staging is the safer boundary for autonomous shipping.

- Review focus shifts from code details to architecture and data model changes.

## Evidence

**T3** — Named podcast guest from OneUptime describes his product workflow first-hand.

## Source

[Nawaz Dhandala](https://exa.ai/library/podcast/pflx55kbyf0/episode/rpltfcm7bb8) · DevOps Paradox / OneUptime · 2026-11-25
