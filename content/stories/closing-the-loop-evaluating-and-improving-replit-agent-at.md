---
id: "closing-the-loop-evaluating-and-improving-replit-agent-at"
title: "Why Replit tests the app an agent builds"
author: "Daniel Furman, Peter Zhong, Zhen Li, Michele Catasta"
organization: "Replit"
date: "2026-06-23"
url: "https://frontier.replit.com/evaluating-and-improving-agent-at-scale/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "production-monitoring-drift"]
software_types: ["code-engineering-ai", "llm-evaluation-harness"]
platforms_used: ["replit", "playwright"]
engagement_phases: ["evaluation-hardening", "production-rollout"]
summary: "Replit pairs browser tests of generated apps with production experiments after seeing offline gains coincide with worse user behavior."
key_takeaways: ["Test the next change to an application as well as the initial build.", "Check whether a longer agent run coincides with more users finishing projects."]
evidence_tier: "T2"
evidence_note: "Replit’s account describes early benchmark results and production testing. Aggregate run duration alone leaves the reason for a change in behavior unresolved."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Replit Agent builds applications from plain-language requests that may come without a repository, framework or test suite. The agent chooses how to structure the application and where to put each feature. A user can judge success by opening the result and trying the intended workflow, even without ever inspecting the code.

## What went wrong

Strong results on coding benchmarks did not consistently carry over to building complete applications. Replit also saw updates perform well under controlled conditions and then hurt user behavior after release. Extending a project introduced another problem. Most models evaluated became less effective when asked to build on code they had written themselves.

## How they fixed it

Replit built ViBench from product requirements drawn from anonymized production traces. Each task includes interaction plans describing what a finished application must do. An evaluator uses Playwright to explore the routes the builder actually created. Replit also runs controlled experiments for most agent changes, tracking whether users continue working, how costs change and whether people ship their projects.

## Key takeaways

- Test the next change to an application as well as the initial build.
- Check whether a longer agent run coincides with more users finishing projects.

## Evidence

**T2** Replit’s account describes early benchmark results and production testing. Aggregate run duration alone leaves the reason for a change in behavior unresolved.

## Source

[Daniel Furman, Peter Zhong, Zhen Li, Michele Catasta](https://frontier.replit.com/evaluating-and-improving-agent-at-scale/) · Replit · 2026-06-23
