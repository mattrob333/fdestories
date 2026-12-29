---
id: "governing-ai-changes-to-production-databases"
title: "Governing AI Changes to Production Databases"
author: "Graham McMillan"
organization: "ex a.ai / Modern CTO"
date: "2026-12-07"
url: "https://exa.ai/library/podcast/xyywlf3g2kv/episode/5g0747w4h5z"
source_type: "interview-podcast"
industries: ["financial-services", "horizontal-enterprise"]
problem_types: ["security-compliance-rbac", "audit-evidence-governance", "production-monitoring-drift", "legacy-integration"]
software_types: ["code-engineering-ai", "agent-security-guardrails"]
platforms_used: ["openai", "anthropic-claude", "slack", "postgres", "oracle"]
engagement_phases: ["security-governance", "production-rollout", "evaluation-hardening"]
summary: "Graham McMillan states AI agents can suggest and test SQL changes. He states teams still need version control, CI/CD, automated testing, scoped database access, and audit control. He states risk-based rules can allow low-risk changes to pass and require human review for higher-risk changes."
key_takeaways: ["AI exposes missing basics in the production change chain.", "Use risk-based rules instead of blocking or allowing all AI changes.", "Audit evidence must cover who, when, and authorization."]
evidence_tier: "T3"
evidence_note: "Named podcast guest from Redgate discussing governance practices."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected AI speed to justify skipping security checks. McMillan states 58% of surveyed people said they would forgo some security checks for speed, and AI exposes missing basics in the change chain."
---

## Context

Graham McMillan states AI agents can suggest and test SQL changes. He states teams still need version control, CI/CD, automated testing, scoped database access, and audit control. He states risk-based rules can allow low-risk changes to pass and require human review for higher-risk changes.



- **Other tools mentioned:** Redgate governance product

## What went wrong

- **Teams skip security checks to allow AI to move faster.** — *Root cause:* Pressure for speed without a risk-based approval path.
- **AI changes expose missing version control, testing, access scoping, and audit controls.** — *Root cause:* Basic software engineering controls were not in place.
- **Regulators and compliance teams request evidence of who made AI changes and whether they were authorized.** — *Root cause:* New regulations require a chain of evidence for AI changes.

## How to respond

- **Use version control, CI/CD, and automated testing for agent-suggested SQL.** — Creates a testable record of each change before deployment. Trade-off: Adds pipeline steps before production.
- **Scope security access to the database and keep a human in the loop for higher-risk changes.** — Limits blast radius and adds scrutiny where SQL can run slower or break dependencies. Trade-off: Slows high-risk changes for review.
- **Maintain audit control showing who made a change, when, and whether it was authorized.** — Supports regulator and compliance requests for evidence. Trade-off: Requires consistent logging across the chain.

## Measured outcomes and stack

- **Survey respondents willing to forgo security checks for AI speed**: 58% *(vendor-claimed)*
- **Stack:** models=n/a | orchestration/RAG=n/a | enterprise=Production databases, Test environments

## Playbook steps

- Check version control for every AI-suggested change.
- Run CI/CD and automated tests before production.
- Deploy agent changes to a test environment first.
- Scope database security access to the change.
- Require human review for higher-risk changes.
- Record who made the change, when, and authorization status.
- **Trap / anti-pattern:** Skipping security checks to let AI go faster.
- **Trap / anti-pattern:** Letting agents deploy directly to production without a test step.
- **Trap / anti-pattern:** Assuming a change is safe without checking SQL performance and dependencies.
- **Ask on scoping call:** Can you show who made each AI change in the last 90 days?
- **Ask on scoping call:** Which change types can pass automatically and which need human review?
- **Ask on scoping call:** Do you have version control, CI/CD, testing, scoped access, and audit control in place?

## Key takeaways

- AI exposes missing basics in the production change chain.

- Use risk-based rules instead of blocking or allowing all AI changes.

- Audit evidence must cover who, when, and authorization.

## Evidence

**T3** — Named podcast guest from Redgate discussing governance practices.

## Source

[Graham McMillan](https://exa.ai/library/podcast/xyywlf3g2kv/episode/5g0747w4h5z) · ex a.ai / Modern CTO · 2026-12-07
