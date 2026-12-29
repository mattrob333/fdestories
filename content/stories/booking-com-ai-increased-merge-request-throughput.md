---
id: "booking-com-ai-increased-merge-request-throughput"
title: "Booking.com: AI Increased Merge Request Throughput and Code Review Overload"
author: "Valerio Panzica La Manna"
organization: "exA.ai / Booking.com"
date: "2026-12-08"
url: "https://exa.ai/library/podcast/hz4qlwwpvsc/episode/fn1bgxdnw91"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["user-adoption-change-mgmt", "production-monitoring-drift", "security-compliance-rbac", "workflow-orchestration", "evaluation-measurement"]
software_types: ["code-engineering-ai", "agentic-workflow"]
platforms_used: ["mcp", "jira", "git"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "Booking.com gave engineers multiple AI coding tools and ran parallel pilot cohorts. AI increased merge request throughput and overloaded code review. The team built a global initiative to identify low-risk merge requests and reduce human review steps."
key_takeaways: ["AI increased shipping speed and exposed code review as a bottleneck.", "Models were good enough for most cases; infrastructure and trust were missing.", "Well-defined context enabled end-to-end agent execution in some cases.", "Trust, not model capability, gates higher autonomy."]
evidence_tier: "T3"
evidence_note: "Named Booking.com guest on podcast; first-hand account, no independent verification."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected model capability to be the main blocker. In practice, models were good enough for most cases, and the blockers were processes, trust, observability, security checks, tests, and metrics."
---

## Context

Booking.com gave engineers multiple AI coding tools and ran parallel pilot cohorts. AI increased merge request throughput and overloaded code review. The team built a global initiative to identify low-risk merge requests and reduce human review steps.

## What went wrong

- **Merge request throughput increased and overloaded the merge request process.** — *Root cause:* AI accelerated an existing process problem.
- **Engineers lacked trust to delegate work autonomously.** — *Root cause:* Emotional confidence, regulations, compliance, and security concerns for complex and critical services.
- **Missing infrastructure to support autonomous agents.** — *Root cause:* Gaps in reliable CI-CD, observability, security checks, tests, and metrics.
- **Teams were at different adoption levels.** — *Root cause:* Some teams used only tools; training and enablement were still needed.

## How to respond

- **Created a dedicated global Booking-wide initiative to tackle the code review challenge.**
- **Identified low-risk merge requests that would not require an additional human step.**
- **Ran multiple evaluations of AI tools, starting small with one tool then expanding.**
- **Used five pillars: better context, golden path, verification, centralized agent platform, and metrics.**
- **For well-defined tasks based on an existing feature, let multiple agents triage, plan, split into executable tasks, execute, validate, and deploy.** — In some cases, the flow went end-to-end without human intervention.

## Measured outcomes and stack

- **Stack:** models=n/a | orchestration/RAG=multiple agents triage, plan, split, execute, validate, and deploy tickets | enterprise=CI-CD pipeline, feature flags

## Playbook steps

- Evaluate multiple AI tools with pilot cohorts in parallel.
- Define well-defined tasks with clear context before agent execution.
- Build a golden path with opinionated workflows.
- Add verification, observability, security checks, tests, and metrics.
- Identify low-risk merge requests for reduced human review.
- Train and enable teams at different adoption levels.
- **Trap / anti-pattern:** Assume model capability is the main blocker when processes and trust are the blocker.
- **Trap / anti-pattern:** Increase agent autonomy without observability, security checks, tests, and metrics.
- **Trap / anti-pattern:** Apply end-to-end autonomy to tasks that are not well defined.
- **Ask on scoping call:** Which tasks are well defined and based on an existing feature?
- **Ask on scoping call:** Which merge requests are low risk and do not need a human step?
- **Ask on scoping call:** What CI-CD, observability, security, test, and metric gaps block autonomy?
- **Ask on scoping call:** What compliance and security rules apply to critical services?

## Key takeaways

- AI increased shipping speed and exposed code review as a bottleneck.

- Models were good enough for most cases; infrastructure and trust were missing.

- Well-defined context enabled end-to-end agent execution in some cases.

- Trust, not model capability, gates higher autonomy.

## Evidence

**T3** — Named Booking.com guest on podcast; first-hand account, no independent verification.

## Source

[Valerio Panzica La Manna](https://exa.ai/library/podcast/hz4qlwwpvsc/episode/fn1bgxdnw91) · exA.ai / Booking.com · 2026-12-08
