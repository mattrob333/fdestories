---
id: "building-ask-doordash-evaluation-harness"
title: "Building Ask DoorDash Evaluation Harness"
author: "Steven Xu, Fabio Flores"
organization: "DoorDash"
date: "2026-06-30"
url: "https://careersatdoordash.com/blog/building-ask-doordash-part-three-evaluation/"
source_type: "engineering-blog"
industries: ["retail-ecommerce"]
problem_types: ["evaluation-measurement", "production-monitoring-drift", "hallucination-reliability"]
software_types: ["agentic-workflow", "llm-evaluation-harness"]
platforms_used: []
engagement_phases: ["evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "DoorDash built an evaluation harness for Ask DoorDash, an agentic ordering experience. The harness uses rubrics, transcript reconstruction, simulation, and a calibrated LLM judge. It expanded quality monitoring and shortened regression testing before nationwide launch."
key_takeaways: ["Evaluation must cover visible messages and hidden tool trajectories.", "A calibrated LLM judge makes session-level evaluation scalable.", "Failure clustering turns eval scores into prioritized fixes.", "Fast regression tests make large changes such as model migration practical."]
evidence_tier: "T2"
evidence_note: "Named DoorDash engineers describe first-hand harness design and results."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected employee feedback and manual testing to guide quality. Those signals were sparse and skewed to known scenarios, so the team built auto-graded evaluation at scale."
---

## Context

DoorDash built an evaluation harness for Ask DoorDash, an agentic ordering experience. The harness uses rubrics, transcript reconstruction, simulation, and a calibrated LLM judge. It expanded quality monitoring and shortened regression testing before nationwide launch.



- **Other tools mentioned:** GEPA

## What went wrong

- **Agent quality could not be graded from conversation alone.** — *Root cause:* Hidden tool calls affected outcomes but were not visible in user-facing messages.
- **Human review did not scale for daily production evaluation.** — *Root cause:* Each session included many turns, tool calls, model outputs, and rendered widgets.
- **Past sessions could not be replayed against a modified agent.** — *Root cause:* Changes could not be vetted safely on real users.
- **Grocery agent leaked reasoning and system-oriented language to users.** — *Root cause:* Prompt design mixed internal skill language with user-facing communication rules.

## How they fixed it

- **Defined each goal as a rubric with binary criteria aggregated into a session-level score.** — Rubrics gave repeatable grading for open-ended goals. Trade-off: Criteria needed specificity for consistent grading and generality for valid alternative paths.
- **Reconstructed sessions into criterion-specific transcript views for the judge.** — Each judge received only the evidence needed for its rubric item. Trade-off: Different criteria needed different execution evidence without unrelated trace noise.
- **Calibrated the LLM judge with human labels and GEPA prompt optimization on a held-out set.** — The judge improved agreement with human reviewers. Trade-off: Calibration required ongoing fresh labels as rubrics evolved.
- **Clustered failures into themes and used Agent Skills for repeatable investigation workflows.** — Prioritization shifted from anecdotes to recurring failure modes. Trade-off: Skills required updates when they misclassified clusters or drafted weak fixes.
- **Consolidated agent communication rules and separated internal skill language.** — The diagnosis pointed to prompt design for reasoning leakage.

## Measured outcomes and stack

- **Auto-graded sessions per day**: 1 employee-submitted feedback → 2,000 auto-graded sessions per day *(first-hand)*
- **Agent quality score improvement**: 8-point improvement *(first-hand)*
- **Regression test duration**: more than 6 hours by hand → about 20 minutes *(first-hand)*
- **Latency after base-model migration**: 35% reduction *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=LLM judge, Simulated user, Transcript builder | enterprise=DoorDash system

## Playbook steps

- Define success as rubrics with binary, criterion-specific checks.
- Trace sessions and build criterion-specific transcript views.
- Generate repeatable offline sessions with a simulated user.
- Calibrate an LLM judge against human labels on a held-out set.
- Run daily online scoring and cluster failures into themes.
- Investigate recurring failures and validate fixes before shipping.
- **Trap / anti-pattern:** Do not grade agents from conversation alone when tool calls affect outcomes.
- **Trap / anti-pattern:** Do not use human review as the default grading path at production scale.
- **Trap / anti-pattern:** Do not fix the most recent or surprising failure without checking failure frequency.
- **Trap / anti-pattern:** Do not let internal skill or tool language leak into user-facing narration.
- **Ask on scoping call:** Which rubric criteria define a successful session for each agent?
- **Ask on scoping call:** What execution evidence does each criterion require?
- **Ask on scoping call:** How many human-labeled calibration examples are available?
- **Ask on scoping call:** Can sessions be simulated safely without real users?

## Key takeaways

- Evaluation must cover visible messages and hidden tool trajectories.

- A calibrated LLM judge makes session-level evaluation scalable.

- Failure clustering turns eval scores into prioritized fixes.

- Fast regression tests make large changes such as model migration practical.

## Evidence

**T2** — Named DoorDash engineers describe first-hand harness design and results.

## Source

[Steven Xu, Fabio Flores](https://careersatdoordash.com/blog/building-ask-doordash-part-three-evaluation/) · DoorDash · 2026-06-30
