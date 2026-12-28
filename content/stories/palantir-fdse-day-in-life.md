---
id: "palantir-fdse-day-in-life"
title: "How a Palantir engineer chooses what to build"
author: "Brian (Forward Deployed Software Engineer, Palantir), via Palantir Blog"
organization: "Palantir"
date: "2020-11-02"
url: "https://blog.palantir.com/a-day-in-the-life-of-a-forward-deployed-software-engineer-45ef2de257b1"
source_type: "engineering-blog"
industries: ["defense-gov", "healthcare", "horizontal-enterprise"]
problem_types: ["data-quality-silos", "security-compliance-rbac", "legacy-integration", "production-monitoring-drift"]
software_types: ["decision-intelligence-platform"]
platforms_used: ["palantir-foundry", "palantir-gotham"]
engagement_phases: ["discovery-scoping", "data-integration", "production-rollout", "handoff-maintenance"]
summary: "A field engineer describes assembling applications from Foundry and Gotham features. A bespoke feature can duplicate a capability already available on the platform."
key_takeaways: ["Map the workflow to existing components before writing an extension.", "Check whether the customer can maintain the remaining custom code."]
evidence_tier: "T2"
evidence_note: "The engineer describes a defense project using Gotham. The account illustrates work on an established platform."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

In this 2020 Palantir Blog interview, Brian — a Forward Deployed Software Engineer (FDSE, or "Delta") focused on data integration for a US Department of Defense customer — explains how the role differs from a traditional software engineer ("Dev"). Devs create a single capability usable by many customers; FDSEs enable many capabilities for a single customer. Brian had worked across cyber, healthcare, and defense.

## What went wrong

- **Terabyte-scale, mission-critical pipelines.** Building, scaling, and maintaining a terabyte-scale data pipeline feeding a mission-critical operational workflow.
- **Regulatory access controls.** Configuring the platform to support a customer's specific data and workflow access controls under unique regulatory and compliance requirements — while keeping the solution flexible and resilient to modified access-control requirements, and encouraging self-sufficient collaboration and discovery within the platform.
- **High-noise data for non-technical users.** Designing, building, testing, deploying, and maintaining a unique workflow to let a particular non-technical customer visualize and interact with high-noise data — and generalizing the feature into the base platform so other FDSEs and clients benefit.
- **Production outages.** Investigating an outage, identifying root cause, deploying a fix, and monitoring the stack for stability while coordinating communication between product teams, the deployment team, and the customer.
- **Focus direction.** With a near-infinite number of problems, consistently identifying the most valuable thing to work on regardless of expertise or comfort.

## How they fixed it

- **Compose from ready-built playgrounds.** FDSEs work in Foundry and Gotham as ready-built platforms, composing the right architecture of features or building "new secret sauce" — rather than reinventing a patchwork solution per customer as consultants might.
- **Apply rigorous software engineering in the field.** Code reviews, engineering reviews, deployability optimization, maintenance and monitoring of production systems. "We support incredibly sensitive and important work at Palantir, and we must deploy software that works."
- **Share field solutions back to the fleet.** FDSEs share configured products and workflows with business development and product development teams so other FDSEs understand what already exists and can compound on it; some of Palantir's most valuable product additions originated in the field.
- **Learn domains fast from customers.** With no prior cyber exposure, Brian learned Foundry's cyber offering and the customer's technical challenges by leveraging mentors and teammates, talking to customers (who know the subject matter best), and independent exploration — then contributed cyber knowledge company-wide.

## Playbook steps

1. Treat the base platform as a playground to compose from; build new capability only where composition falls short.
2. Apply normal engineering discipline (reviews, monitoring, deployability) in the field — field code runs mission-critical systems.
3. After every configuration, share it back so the next deployment starts from a hardened baseline, not from zero.
4. Learn the customer's domain from the customers themselves, with mentors as accelerators.
5. When generalizing a customer-specific workflow into the platform, design it as a reusable feature from the start.

## Key takeaways

- The FDSE/Dev split is about blast radius: one capability for many customers vs. many capabilities for one customer.
- Speed comes from composition and platform reuse, not from skipping engineering rigor.
- The field is a product input: valuable product additions originated from FDSE configurations shared back.

## Evidence

**T2** — The engineer describes a defense project using Gotham. The account illustrates work on an established platform.

## Source

[Brian (Forward Deployed Software Engineer, Palantir), via Palantir Blog](https://blog.palantir.com/a-day-in-the-life-of-a-forward-deployed-software-engineer-45ef2de257b1) · Palantir · 2020-11-02
