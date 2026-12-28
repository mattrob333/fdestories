---
id: "atlassian-rovo-enterprise-knowledge"
title: "Which documents should Rovo find for each employee?"
author: "Jamil Valliani"
organization: "Atlassian"
date: "2024-05-01"
url: "https://atlassian.com/blog/confluence/introducing-atlassian-rovo-ai"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["enterprise-search-permissions", "data-quality-silos", "security-compliance-rbac"]
software_types: ["rag-enterprise-search", "copilot-assistant", "agentic-workflow"]
platforms_used: ["atlassian-rovo", "confluence", "jira", "slack"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "production-rollout"]
summary: "Atlassian explains how Rovo searches across connected workspaces. A shared index can surface material from several systems with different access rules."
key_takeaways: ["Carry each source’s permissions into retrieval and check the signed-in user before returning results.", "Repeat the same search with two accounts that have different access."]
evidence_tier: "T4"
evidence_note: "Atlassian introduced Rovo in a product announcement. Check each connector’s behavior with your own permissions."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Atlassian's launch post follows Atlassian Intelligence (April 2023) with Rovo, built to solve enterprise search and knowledge discovery. The motivating context: large companies (2,000+ employees) use over 230 apps on average (Okta, as cited), and knowledge gets trapped in silos. Rovo's distinguishing claim is the "teamwork graph" — a proprietary common data model pulling data from Atlassian tools and connected SaaS apps to unlock a view of goals, knowledge, teams and work, growing with every connection, action and event.

## What went wrong

- **Search across silos.** Information lives in issues, files, chats and home-grown systems; switching tools is the tax.
- **Permission leakage risk.** Cross-tool search that ignores ACLs would surface restricted data — the post makes permission respect a headline feature, not a footnote.
- **Agents without accountability.** Virtual teammates that act in workflows need admin control and reporting back so humans remain in the driver's seat.

## How to respond

- **Find / Learn / Act.** Rovo Search for contextual results across Atlassian and selected third-party content (including custom in-house apps via API); Rovo Chat and knowledge cards for deeper, in-context understanding; Rovo Agents to synthesize data, break down tasks and act on triggers (issue created, comment, schedule).
- **Permission-respecting by design.** Atlassian says administrators control the connectors and each search follows the user’s existing access rights.
- **Accountable agents.** Admins control whether agents are enabled; agents report back as they move through workflows. Internally, over three-quarters of Atlassians testing Rovo Chat said it helped them understand unfamiliar acronyms and terms.

## Playbook steps

1. Permission enforcement is a launch requirement, not a hardening phase: connector enablement and data access are admin-controlled from day one.
2. Build the common model (people, projects, goals, knowledge) before tuning answers — relevance comes from connections, not just retrieval.
3. Keep agents trigger-based and reporting: humans stay in the loop by construction.

## Key takeaways

- This is a product-launch post: no customer deployment, adoption, or accuracy metrics are published. The only quantitative claims are third-party context (Gartner 47% struggle to find information; Okta 230+ apps) and an internal acronym-comprehension test.
- The pattern value is architectural: centralized permission-aware index + teamwork graph + admin-controlled connectors, the same shape as Glean's lessons, with an agent layer added.
- Note the date: May 2024 launch; use later Atlassian sources for current Rovo capabilities rather than this announcement.

## Evidence

**T4** — Atlassian introduced Rovo in a product announcement. Check each connector’s behavior with your own permissions.

## Source

[Jamil Valliani](https://atlassian.com/blog/confluence/introducing-atlassian-rovo-ai) · Atlassian · 2024-05-01
