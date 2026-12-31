---
id: "how-ai-driven-refactoring-cut-legacy-code-migration-to"
title: "Salesforce migrates Own Archive from Apex to Core Java"
author: "Lilach Nachmias"
organization: "Salesforce"
date: "unknown"
url: "https://engineering.salesforce.com/how-ai-driven-refactoring-cut-a-2-year-legacy-code-migration-to-4-months/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["legacy-code-modernization", "handoff-maintainability"]
software_types: ["legacy-code-modernization", "code-engineering-ai"]
platforms_used: ["salesforce"]
engagement_phases: ["evaluation-hardening"]
summary: "Salesforce translated a legacy managed package in dependency order and redesigned static Apex patterns for its multi-tenant Core platform."
key_takeaways: ["Migrate dependency leaves before the code that calls them.", "Rewrite tests around behavior and exercise complete user journeys."]
evidence_tier: "T2"
evidence_note: "The Salesforce engineering interview describes the team's migration and its four-month delivery against a two-year manual estimate."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Salesforce moved the Own Archive managed package into its Core infrastructure after acquiring Own. The work involved thousands of interdependent Apex files and a change to Core-compliant Java. Running Archive inside Core brought it under the platform's security scanning, permission enforcement, and deployment workflows.

## What went wrong

The package had accumulated undocumented logic, tightly coupled classes, and static methods over seven years. Translating individual files without their dependencies obscured behavior and could propagate errors into callers. Static global state also conflicted with a shared multi-tenant architecture. Initial deployment surfaced functional gaps that engineers found by testing complete workflows.

## How they fixed it

The team tested and translated dependencies first, then used validated lower-level classes to guide the conversion of their callers. It defined rules for service layers, dependency injection, and separation of state, with engineers reviewing and adjusting the generated code. Tests were reimplemented in Java from the original behavioral intent. Engineers also ran bug bashes with people outside the project to find missing scenarios. Salesforce reported delivery in four months and continued maintaining both versions. The same team maintained approximately 14,000 files after the project, including the legacy package and its new Core counterpart. That workload remained after the initial migration was delivered.

## Key takeaways

- Migrate dependency leaves before the code that calls them.
- Rewrite tests around behavior and exercise complete user journeys.

## Evidence

**T2**

The Salesforce engineering interview describes the team's migration and its four-month delivery against a two-year manual estimate.

## Source

[Lilach Nachmias](https://engineering.salesforce.com/how-ai-driven-refactoring-cut-a-2-year-legacy-code-migration-to-4-months/) · Salesforce · unknown
