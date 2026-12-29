---
id: "dashboard-vs-asking-ai-review-trust-and-data-experience"
title: "Dashboard vs. Asking AI: Review, Trust, and Data Experience"
author: "Reid Havens"
organization: "ex a.ai / The Fizz"
date: "2026-11-25"
url: "https://exa.ai/library/podcast/9lrqqy3xn9q/episode/6sydq1jwqm4"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "handoff-maintainability", "stakeholder-alignment"]
software_types: ["text-to-sql-analytics"]
platforms_used: ["anthropic-claude", "whatsapp", "mcp", "hubspot"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "Reid Havens argues AI makes custom tooling cheap to build. He warns that cheap code creates bloat and technical debt without review. He favors reviewed, reusable data experiences over one-off dashboards or unreviewed AI answers."
key_takeaways: ["Cheap code does not remove the need for review.", "Trust in AI should be earned per task type.", "Automated reviews can catch silent behavior changes.", "A focused data experience beats a large toolbox."]
evidence_tier: "T3"
evidence_note: "Named podcast guest discussing his own AI-assisted work practices."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected AI-generated reports and apps to be usable as delivered. In practice, unreviewed output contained wrong numbers and hidden behavior changes, so review remained required."
---

## Context

Reid Havens argues AI makes custom tooling cheap to build. He warns that cheap code creates bloat and technical debt without review. He favors reviewed, reusable data experiences over one-off dashboards or unreviewed AI answers.



- **Other tools mentioned:** Power BI, Windhawk, Outlook

## What went wrong

- **Vibe-coded apps accumulated bloat and technical debt.** — *Root cause:* Adding features became cheap, so builders added tools users did not need.
- **AI repeated a wrong number from a prior presentation.** — *Root cause:* The model treated prior output as correct instead of checking the current data definition.
- **AI behavior changed after working correctly.** — *Root cause:* Shadow code or behavior changes occurred without a final automated check.

## How to respond

- **Require human review before sharing AI-created work with others.** — Review caught errors that the model missed. Trade-off: Review adds time to a process that AI made fast.
- **Build rule sets, smoke tests, and automated end-of-process reviews.** — Checks notified the owner when quality thresholds failed. Trade-off: Setup requires upfront work to encode quality checks.
- **Treat AI like a junior developer and earn trust over repeated correct tasks.** — Repeated correct results supported selective delegation. Trade-off: Trust must be rebuilt when the model struggles with a new task.

## Measured outcomes and stack

- **Stack:** models=Claude | orchestration/RAG=n/a | enterprise=Power BI, Outlook

## Playbook steps

- Define the data experience users need before building features.
- Add only the tools users will use.
- Encode quality rules and smoke tests for AI output.
- Run an automated review at the end of each workflow.
- Review AI output before sharing it.
- Rebuild trust when a task type starts to fail.
- **Trap / anti-pattern:** Sharing unreviewed AI output with other people.
- **Trap / anti-pattern:** Accepting a prior AI answer as proof the current answer is right.
- **Trap / anti-pattern:** Filling a trust bucket too full and skipping checks.
- **Trap / anti-pattern:** Adding every possible feature because code is cheap.
- **Ask on scoping call:** Which five tools do users actually need?
- **Ask on scoping call:** What quality rule must pass before output is shared?
- **Ask on scoping call:** Who reviews the output, and when?
- **Ask on scoping call:** What prior output could the model wrongly treat as correct?

## Key takeaways

- Cheap code does not remove the need for review.

- Trust in AI should be earned per task type.

- Automated reviews can catch silent behavior changes.

- A focused data experience beats a large toolbox.

## Evidence

**T3** — Named podcast guest discussing his own AI-assisted work practices.

## Source

[Reid Havens](https://exa.ai/library/podcast/9lrqqy3xn9q/episode/6sydq1jwqm4) · ex a.ai / The Fizz · 2026-11-25
