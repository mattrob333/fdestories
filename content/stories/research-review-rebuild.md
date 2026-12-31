---
id: "research-review-rebuild"
title: "How a Bahmni developer chose a display control for migration"
author: "Rahul Ramesh"
organization: "Thoughtworks"
date: "2025-08-27"
url: "https://www.martinfowler.com/articles/research-review-rebuild.html"
source_type: "engineering-blog"
industries: ["healthcare"]
problem_types: ["legacy-code-modernization", "legacy-integration"]
software_types: ["legacy-code-modernization", "code-engineering-ai"]
platforms_used: ["mcp", "anthropic-claude", "hl7-fhir"]
engagement_phases: ["discovery-scoping", "prototype-poc"]
summary: "Rahul Ramesh used expert review to decide whether a Bahmni feature could move from AngularJS and OpenMRS REST to React, TypeScript and FHIR."
key_takeaways: ["Check resource coverage before committing to an API migration.", "Have domain experts decide whether a feature is sufficiently isolated to rebuild."]
evidence_tier: "T2"
evidence_note: "Ramesh reports completing one control in under an hour for less than $2. His estimate of three to six days of manual work applies to that unit of work."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Bahmni gives hospitals configurable display controls that appear on different pages of the medical record system. With more than 30 controls built over time, Ramesh had a set of relatively independent features from which to choose a first migration. He wanted to change both the interface and the way it retrieved data.

## What went wrong

Core workflows still depended on AngularJS after long-term support ended in December 2021. That complicated onboarding and limited compatibility with newer libraries. The data interface had its own history. When Bahmni development began, OpenMRS offered a mature REST API. Its later support for FHIR remained experimental for some time and lacked coverage for essential resources.

## How they fixed it

Ramesh selected a control and used Cline with Claude 3.5 Sonnet and MCP servers for Atlassian and filesystem access to research the existing behavior. Domain experts checked the proposed approach against project conventions and architecture. The workflow deferred features with too many dependencies and allowed a rebuild after review. Ramesh then refactored the generated code.

## Key takeaways

- Check resource coverage before committing to an API migration.
- Have domain experts decide whether a feature is sufficiently isolated to rebuild.

## Evidence

**T2** Ramesh reports completing one control in under an hour for less than $2. His estimate of three to six days of manual work applies to that unit of work.

## Source

[Rahul Ramesh](https://www.martinfowler.com/articles/research-review-rebuild.html) · Thoughtworks · 2025-08-27
