---
id: "dist-exa_podcasts_w2_914d59759572"
title: "SRE Agents With Human Approval for GPU Clusters"
author: "Akash Verma"
organization: "Overcommitted"
date: "2026-12-08"
url: "https://exa.ai/library/podcast/ps47sh2g811/episode/8r4qhhdg2ww"
source_type: "interview-podcast"
industries: ["financial-services", "horizontal-enterprise"]
problem_types: ["agent-excessive-agency", "security-compliance-rbac", "production-monitoring-drift", "workflow-orchestration"]
software_types: ["sre-incident-investigation", "agentic-workflow"]
platforms_used: ["kubernetes", "slack", "microsoft-teams", "aws-eks", "azure", "google-cloud-run", "mcp", "jira", "github", "docker"]
engagement_phases: ["discovery-scoping", "prototype-poc", "security-governance", "production-rollout"]
summary: "Akash Verma describes SRE agents for GPU clusters in Kubernetes. The agent gathers initial issue information and notifies the on-call SRE. The agent does not take production actions. A human decides and acts."
key_takeaways: ["SRE agents work best as investigators and notifiers in production.", "Humans should keep decision control for cluster actions.", "Reuse existing automation before building new agent workflows.", "Finance compliance changes the guardrail requirements."]
evidence_tier: "T3"
evidence_note: "Named podcast guest describes first-hand SRE agent work."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected agents could act end to end in production. In practice, one wrong command could affect a cluster, so humans kept decision and action control."
---

## Context

Akash Verma describes SRE agents for GPU clusters in Kubernetes. The agent gathers initial issue information and notifies the on-call SRE. The agent does not take production actions. A human decides and acts.



- **Other tools mentioned:** Jenkins, Ansible, Terraform, GKE, AKS, VMware, Kubernetes RIS

## What went wrong

- **Agent action in production could issue a wrong command and affect a cluster.** — *Root cause:* Agents can make errors in operational decisions.
- **Finance workloads involve PCI compliance and cardholder data.** — *Root cause:* Sensitive data requires guardrails and egress and ingress controls.
- **AI workloads are often underutilized or not properly configured.** — *Root cause:* GPU cluster provisioning and performance need separate tuning.

## How to respond

- **Limit the agent to investigation and notification. Send initial findings to the on-call SRE via Slack or Teams.** — The human keeps final decision control for production actions. Trade-off: Human response time remains in the loop.
- **Reuse pre-built Jenkins pipelines instead of building new automation from scratch.** — Half of the automation already exists and can be evaluated before use. Trade-off: Agent choices are limited to existing approved pipelines.
- **Add guardrails and security controls before building agentic applications with PII or cardholder data.** — Security is the main factor in finance environments. Trade-off: More setup work before rollout.

## Measured outcomes and stack

- No quantified before/after metrics stated in the source excerpt.
- **Stack:** models=n/a | orchestration/RAG=Pre-built Jenkins pipelines integrated with agents | enterprise=Kubernetes, GKE, AKS, EKS, Slack, Microsoft Teams

## Playbook steps

- Scope the agent to investigation and notification first.
- Connect the agent to Slack or Teams to reach the on-call SRE.
- Reuse existing Jenkins pipelines for approved automation.
- Keep production actions manual until trust and evaluation improve.
- Add guardrails and ingress and egress controls for sensitive data.
- **Trap / anti-pattern:** Do not give agents production action rights early.
- **Trap / anti-pattern:** Do not build new automation when approved pipelines already exist.
- **Trap / anti-pattern:** Do not send transaction or cardholder data to AI without guardrails.
- **Ask on scoping call:** Which actions must stay manual in production?
- **Ask on scoping call:** Which existing pipelines can the agent safely trigger?
- **Ask on scoping call:** What data types require guardrails and egress controls?
- **Ask on scoping call:** How will the agent notify the on-call SRE?

## Key takeaways

- SRE agents work best as investigators and notifiers in production.

- Humans should keep decision control for cluster actions.

- Reuse existing automation before building new agent workflows.

- Finance compliance changes the guardrail requirements.

## Evidence

**T3** — Named podcast guest describes first-hand SRE agent work.

## Source

[Akash Verma](https://exa.ai/library/podcast/ps47sh2g811/episode/8r4qhhdg2ww) · Overcommitted · 2026-12-08
