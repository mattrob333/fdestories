---
id: "deterministic-logic-human-in-the-loop-and-selective-ai"
title: "Deterministic logic, human-in-the-loop, and selective AI use in n8n workflows"
author: "Jan Oberhauser"
organization: "exA.ai / Dev Interrupted"
date: "2026-11-24"
url: "https://exa.ai/library/podcast/zqxrt6rsl87/episode/6p3d2tyx7sl"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["latency-cost", "model-routing-cost", "stakeholder-alignment", "production-monitoring-drift"]
software_types: ["agentic-workflow", "model-routing"]
platforms_used: ["n8n", "anthropic-claude", "mcp", "sap-s4hana", "notion-ai"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "Jan Oberhauser argues teams should use deterministic logic where possible and reserve AI for tasks that need it. He recommends human review for high-risk or irreversible decisions. He also describes shadowing, where AI predicts decisions while humans decide, so teams can later remove the human step."
key_takeaways: ["Use AI only where it adds value over deterministic logic.", "Keep humans on high-risk and irreversible decisions.", "Shadow AI against humans to earn removal of review.", "Route models by task to control cost."]
evidence_tier: "T3"
evidence_note: "Named podcast guest, founder and CEO of n8n, speaking first-hand about customer patterns."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams often assume every workflow step needs AI and that human review must stay forever. Oberhauser says many steps can stay mechanical, and human review can be temporary while AI learns from shadowed decisions."
---

## Context

Jan Oberhauser argues teams should use deterministic logic where possible and reserve AI for tasks that need it. He recommends human review for high-risk or irreversible decisions. He also describes shadowing, where AI predicts decisions while humans decide, so teams can later remove the human step.



- **Other tools mentioned:** Joule Studio

## What went wrong

- **AI applied to steps that could use deterministic logic** — *Root cause:* Teams default to AI for every workflow step
- **High-risk decisions made without human review** — *Root cause:* Irreversible or costly decisions treated like routine approvals
- **Human-in-the-loop bottlenecks persist after AI improves** — *Root cause:* No shadow comparison between human and AI decisions

## How to respond

- **Compartmentalize workflows and make mechanical steps deterministic** — Reduces AI use to steps that need judgment or language handling Trade-off: Requires upfront analysis of each step
- **Route LLM calls by task instead of using one model for everything** — Avoids overkill model use for simple tasks Trade-off: Requires routing rules and cost telemetry
- **Shadow AI decisions against human decisions before removing review** — Creates comparison data to judge when AI can decide alone Trade-off: Human review cost continues during the learning period

## Measured outcomes and stack

- **Customer monthly savings from selective AI use**: millions a month *(vendor-claimed)*
- **Monthly developers and builders using n8n**: more than 1.7 million *(vendor-claimed)*
- **Stack:** models=n/a | orchestration/RAG=n8n | enterprise=n/a

## Playbook steps

- List each workflow step and mark it mechanical or AI-dependent.
- Use deterministic logic for mechanical steps.
- Route LLM calls by task complexity and cost.
- Require human review for high-risk or irreversible decisions.
- Shadow AI predictions against human decisions during review.
- Remove human review only after AI matches or beats human accuracy.
- **Trap / anti-pattern:** Using AI for every step by default
- **Trap / anti-pattern:** Using the most capable model for simple tasks
- **Trap / anti-pattern:** Keeping human review forever without testing AI in shadow mode
- **Trap / anti-pattern:** Automating irreversible decisions without a human check
- **Ask on scoping call:** Which steps are mechanical and which need AI judgment?
- **Ask on scoping call:** Which decisions are irreversible or high cost if wrong?
- **Ask on scoping call:** What accuracy level must AI reach before humans step out?
- **Ask on scoping call:** Where does existing telemetry show a bottleneck?

## Key takeaways

- Use AI only where it adds value over deterministic logic.

- Keep humans on high-risk and irreversible decisions.

- Shadow AI against humans to earn removal of review.

- Route models by task to control cost.

## Evidence

**T3** — Named podcast guest, founder and CEO of n8n, speaking first-hand about customer patterns.

## Source

[Jan Oberhauser](https://exa.ai/library/podcast/zqxrt6rsl87/episode/6p3d2tyx7sl) · exA.ai / Dev Interrupted · 2026-11-24
