---
id: "building-ai-developers-for-enterprise-platforms-echelon"
title: "Why Echelon added verification to its ServiceNow agents"
author: "Anand Sainath and Eddie Guo"
organization: "Echelon"
date: "2025-12-17"
url: "https://echelonai.com/blog/building-ai-agents-for-enterprise-platforms"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["legacy-integration", "workflow-orchestration"]
software_types: ["code-engineering-ai", "agentic-workflow"]
platforms_used: ["servicenow"]
engagement_phases: ["prototype-poc", "evaluation-hardening"]
summary: "Echelon found that identical prompts and raw ServiceNow APIs did not give its development agents repeatable decisions. It added verification between phases and built tools that encode platform relationships."
key_takeaways: ["Verify structural and semantic correctness at phase boundaries.", "Use domain-aware tools for schema lookups that repeatedly require the same series of calls."]
evidence_tier: "T2"
evidence_note: "Echelon reports lessons from hundreds of production tasks. The post describes the resulting architecture without a controlled comparison."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Echelon built AI developers to implement changes on ServiceNow. Customer instances contain their own business rules, workflows, integrations, and interface components. An agent has to discover relationships in the configured platform before choosing an implementation. A decision made early in a task can limit which changes remain possible later.

## What went wrong

The team initially exposed platform APIs directly to the agent. That approach failed because the calls left the agent responsible for chaining lookups and interpreting relationships across the platform. Echelon also observed different architectural decisions with identical prompts. Some incompatibilities surfaced only during human review after dependent work had been completed.

## How they fixed it

Echelon decomposed tasks into orchestrated sub-agents with interface contracts. Each phase ran programmatic structural checks and a model-based semantic review. The team built semantic tools that turn requirements into schema queries and traverse implicit relationships, collapsing several raw calls. ServiceNow experts joined the engineering team to write evaluations and review outputs, and users could validate decisions at critical points.

## Key takeaways

- Verify structural and semantic correctness at phase boundaries.
- Use domain-aware tools for schema lookups that repeatedly require the same series of calls.

## Evidence

**T2**. Echelon reports lessons from hundreds of production tasks. The post describes the resulting architecture without a controlled comparison.

## Source

[Anand Sainath and Eddie Guo](https://echelonai.com/blog/building-ai-agents-for-enterprise-platforms) · Echelon · 2025-12-17
