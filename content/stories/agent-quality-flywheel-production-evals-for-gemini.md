---
id: "agent-quality-flywheel-production-evals-for-gemini"
title: "Agent-quality flywheel: production evals for Gemini Enterprise Agent Platform"
author: "Dima, Alex, Daniel"
organization: "Google Cloud Tech"
date: "unknown"
url: "https://www.youtube.com/watch?v=eLQAJqydXqY"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "production-monitoring-drift", "latency-cost"]
software_types: ["llm-evaluation-harness", "agentic-workflow"]
platforms_used: ["google-gemini", "slack", "github", "bigquery"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "The team shipped a GKE troubleshooter that passed offline evals but failed in production. Production failures showed cascading incidents that component evals missed. The talk presents a continuous build, test, monitor, learn, and refine flywheel using production traces and eval monitors."
key_takeaways: ["Production tests intersections that component evals miss.", "Quality needs a continuous flywheel, not a static eval suite.", "Cluster production failures before fixing individual logs.", "Keep the optimizer separate from the measurement service."]
evidence_tier: "T3"
evidence_note: "Vendor-hosted talk with named Google staff and named Geotab customer Daniel."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected passing evals to prove production readiness. Production users found cascading failures and confident wrong answers that evals did not test."
---

## Context

The team shipped a GKE troubleshooter that passed offline evals but failed in production. Production failures showed cascading incidents that component evals missed. The talk presents a continuous build, test, monitor, learn, and refine flywheel using production traces and eval monitors.



- **Other tools mentioned:** Gemini Enterprise Agent Platform, Geotab

## What went wrong

- **Agent analyzed incidents in isolation and missed cascading failures.** — *Root cause:* Evals tested components but not production intersections.
- **Production feedback volume did not scale with manual weekly review.** — *Root cause:* Team reviewed every failure mode and created individual tickets.
- **Eval cost and maintenance grew faster than production use.** — *Root cause:* Each subagent, routing, retrieval, and tool step needed its own evals.

## How to respond

- **Cluster negative-feedback traces with semantic embeddings into common failure themes.** — Team could address common failure modes one by one instead of individual logs. Trade-off: Grouping delays individual log review but prioritizes high-value themes.
- **Use eval monitors filtered by trace traits such as high token count or long duration.** — Team could target metrics without analyzing every trace. Trade-off: Filtering reduces coverage of unfiltered traces.
- **Decouple the optimizer coding agent from the eval service that measures it.** — Multiple metrics tracked together exposed tradeoffs such as routing up but escalation down. Trade-off: Requires separate optimizer and measurement components.

## Measured outcomes and stack

- **Stack:** models=Gemini | orchestration/RAG=Gemini Enterprise Agent Platform eval service, semantic embedding clustering pipelines | enterprise=GKE, CI/CD pipelines

## Playbook steps

- Ship the agent and collect production traces and user feedback.
- Filter traces by token count, duration, or other traits.
- Set pre-built or custom metrics, including LLM-as-a-judge.
- Cluster failures into common themes and prioritize high-value modes.
- Run optimization, rerun evals, and check validated delta across all metrics.
- Repeat the cycle as production data changes.
- **Trap / anti-pattern:** Treat a static eval suite as proof of production quality.
- **Trap / anti-pattern:** Test components only and miss cascading production intersections.
- **Trap / anti-pattern:** Review every production failure manually as volume grows.
- **Trap / anti-pattern:** Let developers skip or work around evals in CI/CD to close tickets faster.
- **Ask on scoping call:** Which production traces should eval monitors filter first?
- **Ask on scoping call:** Which failure themes carry the highest user or business value?
- **Ask on scoping call:** Which subagents, routing steps, and tool calls need separate evals?
- **Ask on scoping call:** What metric tradeoffs must be tracked together to prevent gaming?

## Key takeaways

- Production tests intersections that component evals miss.

- Quality needs a continuous flywheel, not a static eval suite.

- Cluster production failures before fixing individual logs.

- Keep the optimizer separate from the measurement service.

## Evidence

**T3** — Vendor-hosted talk with named Google staff and named Geotab customer Daniel.

## Source

[Dima, Alex, Daniel](https://www.youtube.com/watch?v=eLQAJqydXqY) · Google Cloud Tech · unknown
