---
id: "atlassian-ai-prototype-to-production"
title: "Atlassian’s prototype outpaced its reviewers"
author: "Anand Shastri"
organization: "Atlassian"
date: "2026-08-26"
url: "https://www.atlassian.com/blog/jira/ai-built-prototype-to-production"
source_type: "postmortem"
industries: ["horizontal-enterprise"]
problem_types: ["legacy-integration", "security-compliance-rbac", "data-quality-silos", "evaluation-measurement", "handoff-maintainability", "stakeholder-alignment"]
software_types: ["code-engineering-ai", "agentic-workflow"]
platforms_used: ["jira", "confluence", "bitbucket", "atlassian-rovo"]
engagement_phases: ["prototype-poc", "data-integration", "evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "Atlassian engineers describe scaling software they built with AI assistance. Code arrived faster than the team could review and maintain it."
key_takeaways: ["Choose a feature small enough to ship in two weeks and review the whole path to production.", "Measure how long the change spends waiting for review."]
evidence_tier: "T2"
evidence_note: "Five Atlassian engineers describe a weekend prototype. Output during that sprint says little about long-term delivery speed."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The prototype assumed the live database would match the mock. The schema differed enough that a simple data conversion failed."
---

## Context

Atlassian Principal Software Engineer Anand Shastri recounts an internal build: a PRD-driven multi-agent prototype (planner, coder, reviewer, human escalation via shared message board), a failed mock-to-real transition, a human-first reset, and a measured 5x comparison. The account is unusually specific about costs (sessions, rejections, escalations) and about what was deleted rather than kept.

## What went wrong

- **Mock assumptions baked in.** Personas/rules existed but were mock-based; the real DB schema did not hold and data could not simply be transformed to fit.
- **E2E tests defeated themselves.** Every PR came with E2E test changes, and with thin domain knowledge the team could not tell right from wrong in review.
- **No architecture to steer by.** Code grew complex, agents linked domains incorrectly, and cyclic dependencies recurred.
- **Discovery while building.** Edge cases surfaced after merge; product kept catching wrong behavior. Reviews flagged gaps because major decisions were made without the whole team.

## How they fixed it

- **Make the problem smaller on purpose.** Pick one feature the team could digest and ship in a couple of weeks to work out how to build, then generalize.
- **Plan before any agent touches code.** Real planning and grooming up front with no AI crutch; an interactive planner with codebase/PRD access asked clarifying questions and surfaced gaps before tickets were shaped.
- **One work item, one PR.** Smaller PRs kept reviewers' mental maps intact; a PR-review buddy (codebase + PRD + work item) answered questions about changes.
- **Capture decisions where agents can query them.** Note-taker agent for meeting decisions, chat agent for pivots in threads; skills for repeatable hand-work (workspace setup, test suites, mock integrations).

## Playbook steps

1. Prototype with agents, but treat the prototype as scaffolding: expect to divide the codebase into keep/delete before real integrations.
2. Lock E2E behavior, then swap mocks for real auth/schema/permissions in small steps; if tests change with every PR, domain understanding — not test tooling — is the blocker.
3. Before scaling generation, pick one feature, groom it fully with edge cases, and only then let agents execute tickets.
4. Keep humans on architecture/product decisions and risk gates; agents accelerate execution. Feed every decision into a queryable long-term memory store.

## Key takeaways

- The prototype was fast (~15 hours, ~250 agent sessions, 100+ review rejections, 10+ human escalations) and the production jump failed: 'The agents could produce code faster than we could understand the domain, and no amount of generated code can fix a problem we don't yet understand. The bottleneck is human context.'
- Mock-first assumptions broke on contact: 'The real schema differed from the mock... the prototype had baked in incorrect assumptions and a lot of shortcuts.'
- 'One-shotting a production app, or just "running loops" over it, didn't work for us. The single line quietly holding the app together is exactly the one an agent will happily change.'
- The fix was sequencing: 'Owning the domain up front paid for itself. The time spent digesting the spec and enumerating edge cases before any agent ran is what made the fast part fast.'
- Result: team of 5, weekend prototype to enterprise-grade production in about 5 months, roughly 5x output per engineer vs a real internal baseline of a similar-class product shipped the traditional way.

## Evidence

**T2** — Five Atlassian engineers describe a weekend prototype. Output during that sprint says little about long-term delivery speed.

## Source

[Anand Shastri](https://www.atlassian.com/blog/jira/ai-built-prototype-to-production) · Atlassian · 2026-08-26
