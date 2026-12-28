---
id: "io4-microsoft-365-copilot-sharepoint-readiness"
title: "Audit SharePoint access before enabling Copilot"
author: "io4 Technologies"
organization: "io4 Technologies"
date: "unknown"
url: "https://io4tech.com/en/case-studies/secure-microsoft-365-copilot-deployment"
source_type: "case-study"
industries: ["horizontal-enterprise"]
problem_types: ["enterprise-search-permissions", "security-compliance-rbac", "data-quality-silos", "user-adoption-change-mgmt"]
software_types: ["copilot-assistant", "rag-enterprise-search"]
platforms_used: ["microsoft-365-copilot", "microsoft-purview", "microsoft-sharepoint", "microsoft-onedrive"]
engagement_phases: ["discovery-scoping", "security-governance", "data-integration", "prototype-poc", "production-rollout", "adoption-training"]
summary: "An implementation partner describes preparing a customer for Microsoft 365 Copilot. Broad sharing settings made old documents visible to more employees than their owners expected."
key_takeaways: ["Review shared links and group permissions with site owners before enabling search.", "Use a standard account to check access to sensitive libraries."]
evidence_tier: "T4"
evidence_note: "The implementation partner audited about 60 sites for one Quebec firm. The exposure depended on that firm’s earlier sharing choices."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The firm intended to restrict payroll and financial records. The review found that many more employees could open them."
---

## Context

The firm had worked in Microsoft 365 for several years — email, Teams, some sixty SharePoint sites and a OneDrive per person. Leadership wanted Copilot for writing, file summaries and meeting preparation. The blocker was structural: Copilot respects existing permissions, so it finds everything a user is allowed to open — and years of free sharing had multiplied access. HR folders, payroll files and financial forecasts were open to far more people than intended. Constraints: employee/client personal information under Quebec's Law 25, an eager leadership team, a small internal IT team, and employees used to sharing freely.

## What went wrong

- **Oversharing at scale.** Thousands of open sharing links, Anyone/organization-wide links, sites whose owner had left.
- **No sensitivity classification.** HR and finance content sat unlabeled next to ordinary documents.
- **Small IT capacity.** Cleanup had to be guided, prioritized and sustainable, not a one-off heroic effort.

## How they fixed it

- **Audit first (3 weeks).** SharePoint Advanced Management data-access governance reports mapped oversharing site by site; Purview DSPM for AI pinpointed where Copilot could surface sensitive content. Leadership got a prioritized list.
- **Protect before enabling (5 weeks).** Four simple sensitivity labels (Public, Internal, Confidential, Highly Confidential) with HR/finance defaults and auto-labeling for social-insurance numbers and banking details; restricted content discovery kept the most sensitive sites out of Copilot results during cleanup; open links replaced with people-scoped links; every site got a designated owner.
- **Pilot then rollout (3 weeks + rollout).** ~30 users from several departments on specific use cases (Teams meeting summaries, proposal first drafts, client-file search), department workshops and a best-practices guide, then extension to ~120 users with Copilot Analytics tracking adoption. About ten Copilot champions, one per department.

## Playbook steps

1. Audit access before turning on the first license — Copilot follows existing permissions, and well-ordered access produces reliable answers.
2. Keep labels simple (four levels) and auto-label the most sensitive documents.
3. Start with a focused pilot (~30 users, named use cases) and a decision point with leadership before wider rollout.
4. Give every site a named owner; orphaned sites are a permission risk.

## Key takeaways

- Vendor/consultancy-reported, anonymized client, rounded figures: ~85% open links removed, ~90% sensitive documents labeled, ~75% weekly active users, ~2 hours saved per user per week (survey + Copilot Analytics), zero Copilot data leaks over 3 months.
- Timeline is the transferable fact: 14 weeks total, with data protection (5 weeks) exceeding the pilot (3 weeks) — readiness is the project, not a pre-step.
- "Zero leaks" is a 3-month observation on a small rollout, not a guarantee; the controls (labels, restricted discovery, DSPM policies) are the evidence, not the zero.

## Evidence

**T4** — The implementation partner audited about 60 sites for one Quebec firm. The exposure depended on that firm’s earlier sharing choices.

## Source

[io4 Technologies](https://io4tech.com/en/case-studies/secure-microsoft-365-copilot-deployment) · io4 Technologies · unknown
