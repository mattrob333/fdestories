---
id: "domino-air-gapped-ai"
title: "Updating models inside an air-gapped network"
author: "Danny W. Stout, Ph.D."
organization: "Domino Data Lab"
date: "2026-10-29"
url: "https://domino.ai/blog/how-to-deploy-air-gapped-ai-in-regulated-high-security-environments"
source_type: "playbook"
industries: ["defense-gov", "healthcare", "financial-services", "life-sciences"]
problem_types: ["security-compliance-rbac", "legacy-integration", "data-quality-silos", "evaluation-measurement"]
software_types: ["agentic-workflow", "fine-tuning-mlops"]
platforms_used: ["domino-enterprise-ai"]
engagement_phases: ["discovery-scoping", "data-integration", "security-governance", "prototype-poc", "production-rollout", "handoff-maintenance"]
summary: "Domino describes how teams move software into isolated environments. A deployment can stall when a dependency tries to reach an external registry."
key_takeaways: ["Push approved artifacts into an internal mirror and install from there.", "Rebuild the environment with external connections disabled."]
evidence_tier: "T4"
evidence_note: "Domino’s deployment guide assumes a controlled path for incoming artifacts. Local approval requirements can change the process."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Domino Data Lab's 24-minute guide (Danny W. Stout, Ph.D., 2026-10-29, 'Air-Gapped AI: Architecture Patterns and Setup Guide') is written for engineers in defense, intelligence, pharma and financial services. It covers definitions (air-gapped vs isolated vs self-hosted), when an air gap is actually needed, artifact ingress order, first-install failures, hunting residual outbound calls, and what a model must bring with it to pass an audit.

## What went wrong

- **Pull-based assumptions everywhere.** Registries, package indexes, model hubs and certificate checks all assume live egress; in an air gap every one fails.
- **Underestimated call surface.** 'Engineers who have only worked in cloud-connected environments underestimate how many of those calls a typical stack makes until the first install fails.'
- **Over-isolation.** Applying a full air gap to data-residency workloads that an isolated VPC would satisfy wastes the 15–20% sovereign premium and slows delivery.
- **Residual egress.** Components that still try to phone home defeat the boundary silently.

## How to respond

- **Internal mirrors built in advance** for images, packages, weights and drivers, with staged, versioned, auditable ingress (physical media or one-way transfer for true air gaps).
- **Per-workload posture.** Air-gapped only for classified/export-controlled/IP-sensitive work; isolated for residency; self-hosted for off-vendor-API requirements.
- **Hunt outbound calls deliberately** as a deployment phase, not a surprise — inventory every runtime dependency before the first install.

## Playbook steps

1. Classify each workload: does it legally require zero egress, or does residency/isolation suffice? Budget the sovereign premium only where required.
2. Build internal mirrors (images, packages, weights, drivers, OS) before the first install; stage and version everything.
3. Inventory and redirect every runtime egress call (including certificate checks) before go-live; test with egress denied.
4. Document artifact provenance for audit: what entered, when, from where, which version.

## Key takeaways

- 'Air-gapped AI is any AI workload that runs entirely inside a network boundary with no internet connectivity, no outbound traffic, and no runtime dependency on an external provider.'
- Deployment flips from pull to push: 'everything is staged in advance and versioned deliberately.' The first install fails where a cloud-connected workspace resolved packages from a public index and pulled a base image from a public registry — 'every one of those calls has to be redirected to an internal mirror someone built in advance.'
- Choose isolation per workload, not per organization: air-gapped (physical media/one-way transfer) for classified/export-controlled/IP-sensitive work; isolated (VPC/private endpoint/sovereign region, controlled update path) for data residency and most regulated workloads; self-hosted (own infrastructure, normal outbound) for anything that must stay off a vendor API.
- 'An air gap is expensive to build and to operate, so reserve it for the workloads that require it rather than applying it as a default posture.' Gartner puts the sovereign infrastructure premium at 15–20%.
- Hidden egress is the failure mode: model downloads, package installs and certificate checks a cloud-connected team never thinks about must be re-engineered, and finding the calls that still try to leave is core work.

## Evidence

**T4** — Domino’s deployment guide assumes a controlled path for incoming artifacts. Local approval requirements can change the process.

## Source

[Danny W. Stout, Ph.D.](https://domino.ai/blog/how-to-deploy-air-gapped-ai-in-regulated-high-security-environments) · Domino Data Lab · 2026-10-29
