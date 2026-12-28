---
id: "fdeclub-fde-first-months-field-notes"
title: "What to learn in the first month on site"
author: "FDE Club"
organization: "FDE Club"
date: "2026-12-02"
url: "https://fdeclub.ch/field-notes/forward-deployed-engineer-first-months"
source_type: "playbook"
industries: ["horizontal-enterprise"]
problem_types: ["scope-creep", "stakeholder-alignment", "handoff-maintainability", "user-adoption-change-mgmt"]
software_types: ["agentic-workflow"]
platforms_used: []
engagement_phases: ["discovery-scoping", "prototype-poc", "production-rollout", "handoff-maintenance"]
summary: "FDE Club collected accounts of engineers starting customer projects. The initial request can omit the manual steps that determine whether the work succeeds."
key_takeaways: ["Follow a real case from intake to completion and document each handoff.", "Ask the person doing the work to correct the diagram."]
evidence_tier: "T5"
evidence_note: "FDE Club combines company handbooks and field accounts. Responsibilities differ across employers."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

FDE Club's field note (published December 2, 2026, "drawn from published sources only: two company handbooks, one company blog and two articles") traces a customer project from first day to handover: scope the problem, prove the idea, build into production, hand over. Sources are OpenAI's stages as given in The Pragmatic Engineer, PostHog's public handbook, Salesforce's team model, and a Palantir former recruiting lead's First Round Review account. FDE Club drew on these accounts rather than work with its own customers.

## What went wrong

- **The first problem is rarely the whole problem.** PostHog: "The problem the customer describes first is rarely the whole problem." OpenAI's head of the team: what the customer describes in scoping often does not match data/system reality on the ground. A Palantir former recruiting lead: "What you discover onsite is going to be so different from what was sold in the contract."
- **Loose scopes are expensive to unwind.** PostHog: "Scope small; it's cheaper to expand a tight scope than to unwind a loose one."
- **Scoping drifts into the whole project.** Ramp's first rule for the role (per The Pragmatic Engineer) is "Always Be Scoping".
- **Handover is a separate, sign-off-gated stage,** not an afterthought.

## How to respond

- **On-site scoping in days:** OpenAI's first phase is "a couple of days onsite", sitting with users, mapping processes, identifying value areas, prototyping with synthetic data, whiteboarding and prioritising. PostHog's scoping: discovery, confirm access (codebase, data, project), then a short proposal with measurable outcome, milestones, rough timeline, price and a shared definition of "done" — scoping is free for the customer, "so time-box it".
- **Validation before delivery:** agree criteria and build evals before building into production (OpenAI stages).
- **Team split at Salesforce:** one deployment strategist (best use case, overall AI strategy) plus two FDEs (design, build, deploy), focused full-time on one client for about three months or as long as it takes to deploy an agent for one or two use cases.
- **Correct the mental model:** PostHog's rule — "The strongest move is often to correct a customer's mental model rather than build exactly what they asked for." Keep asking why at every stage, not only during scoping.
- **Done means production plus evals:** OpenAI delivers when the application is in production and holds its eval scores; PostHog closes after handover and the customer's approval.

## Playbook steps

1. Spend days on site before code: users, process mapping, synthetic-data prototype, prioritisation.
2. Write a short proposal with measurable outcome, milestones, rough timeline, price and shared definition of done; time-box scoping.
3. Validate criteria and build evals before delivery; expect the described problem to change on contact with reality.
4. Scope small and expand; keep asking why throughout, and correct the customer's mental model where needed.
5. Gate closure on production + eval scores held + customer-approved handover.

## Key takeaways

- Stages converge across companies: scope, validate, deliver, hand over — but durations differ (days of scoping, ~3 months at Salesforce).
- Delivery is not done when built; it is done when in production, holding eval scores, and handed over with approval.
- The first-described problem is a starting hypothesis, not a specification.

## Evidence

**T5** — FDE Club combines company handbooks and field accounts. Responsibilities differ across employers.

## Source

[FDE Club](https://fdeclub.ch/field-notes/forward-deployed-engineer-first-months) · FDE Club · 2026-12-02
