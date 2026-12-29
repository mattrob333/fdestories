---
id: "ai-defaults-set-by-power-users-become-hidden-policy"
title: "AI Defaults Set by Power Users Become Hidden Policy"
author: "Markus Bernhardt"
organization: "exa.ai"
date: "2026-09-25"
url: "https://exa.ai/library/podcast/ps7j53zh4ld/episode/pyx21y5k3nf"
source_type: "interview-podcast"
industries: ["horizontal-enterprise", "legal"]
problem_types: ["recruiting-bias-governance", "evaluation-measurement", "model-capability-gaps", "stakeholder-alignment", "security-compliance-rbac"]
software_types: ["recruiting-conversational-ai", "llm-evaluation-harness", "model-routing"]
platforms_used: ["openai-codex", "claude-code", "openai", "anthropic-claude", "zapier"]
engagement_phases: ["discovery-scoping", "evaluation-hardening", "security-governance", "production-rollout"]
summary: "Technical power users often set AI defaults that all later users inherit. Those defaults act as policy, not neutral settings. The hosts argue teams must review permissions, thresholds, and routing choices with the right stakeholders present."
key_takeaways: ["Defaults set by power users become hidden policy.", "High confidence does not prove a result is correct.", "Route work by task type before choosing a model.", "Review permissions when rollout expands to new groups."]
evidence_tier: "T3"
evidence_note: "Named podcast guest discusses defaults, thresholds, and routing from first-hand testing."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected a confidence threshold to separate good from bad results. A wrong answer returned 95% confidence, so the threshold did not catch the error."
---

## Context

Technical power users often set AI defaults that all later users inherit. Those defaults act as policy, not neutral settings. The hosts argue teams must review permissions, thresholds, and routing choices with the right stakeholders present.



- **Other tools mentioned:** IBM Watson

## What went wrong

- **Power users set defaults that downstream users inherit as fact.** — *Root cause:* Defaults were set once by whoever was most comfortable with the tool.
- **Confidence threshold failed to separate good from bad classifier results.** — *Root cause:* A wrong answer returned high confidence.
- **A general model was used for a judgment task that looked like sorting.** — *Root cause:* Task type was not classified before routing to a model.

## How to respond

- **Review permission settings regularly, especially when a tool rolls out to a new group.** — Hosts present it as a starting point to prevent inherited defaults from going unchecked. Trade-off: Adds a new review workflow and meeting overhead.
- **Include legal from the start with a seat in review meetings.** — Early involvement prevents teams feeling brought in at the last minute. Trade-off: Requires coordination with two to four right people, not a large group.
- **Route by job type: rules to code, sorting to a classifier, judgment to reasoning or a person.** — A scripted rule beats a confidence score for deterministic checks. Trade-off: Requires deciding task type before using a general model.

## Measured outcomes and stack

- **Classifier wrong answer confidence**: 95% confident *(first-hand)*
- **Legal source support check misses**: 3 out of 22 missed *(first-hand)*

## Playbook steps

- Identify who set each AI default and who inherits it.
- Review permission settings on a regular basis.
- Re-review permissions when the tool rolls out to a new group.
- Put two to four right people in the room, including legal from the start.
- Classify each task as rule, sort, or judgment before routing.
- Send rules to code, sorts to a classifier, and judgments to reasoning or a person.
- **Trap / anti-pattern:** Treating a confidence threshold as a fact instead of a policy.
- **Trap / anti-pattern:** Moving a cutoff after seeing results to make separation look better.
- **Trap / anti-pattern:** Using a general model by default for sorting or judgment tasks.
- **Trap / anti-pattern:** Trusting high confidence without checks and balances.
- **Ask on scoping call:** Who set the defaults everyone else inherits?
- **Ask on scoping call:** Which tasks are rules, sorts, or judgments?
- **Ask on scoping call:** What confidence threshold is used, and who approved it?
- **Ask on scoping call:** When were permission settings last reviewed?
- **Ask on scoping call:** Who must be in the room for sign-off and review?

## Key takeaways

- Defaults set by power users become hidden policy.

- High confidence does not prove a result is correct.

- Route work by task type before choosing a model.

- Review permissions when rollout expands to new groups.

## Evidence

**T3** — Named podcast guest discusses defaults, thresholds, and routing from first-hand testing.

## Source

[Markus Bernhardt](https://exa.ai/library/podcast/ps7j53zh4ld/episode/pyx21y5k3nf) · exa.ai · 2026-09-25
