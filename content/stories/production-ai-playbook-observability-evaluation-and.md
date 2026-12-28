---
id: "production-ai-playbook-observability-evaluation-and"
title: "Production AI Playbook: Observability, Evaluation, and Governance Gaps"
author: "Sandipan Bhaumik"
organization: "AI Engineer"
date: "unknown"
url: "https://www.youtube.com/watch?v=ObTPqBGsEbA"
source_type: "playbook"
industries: ["financial-services", "horizontal-enterprise"]
problem_types: ["evaluation-measurement", "production-monitoring-drift", "model-governance-mrm", "latency-cost", "stakeholder-alignment"]
software_types: ["agentic-workflow", "llm-evaluation-harness", "prompt-regression-testing"]
platforms_used: ["openai", "anthropic-claude", "mcp", "langchain", "crewai", "databricks-lakehouse", "azure", "git"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "security-governance"]
summary: "Teams built demos on controlled data and then failed in production. The speaker identifies observability, evaluation, and governance gaps as the main causes. He proposes tracing, continuous evaluation, human-in-the-loop thresholds, and an incident playbook."
key_takeaways: ["Demo success does not predict production behavior", "Observability, evaluation, and governance must exist before scale", "Incident response needs detection, diagnosis, containment, and documentation"]
evidence_tier: "T2"
evidence_note: "Named Databricks technical lead speaking first-hand from customer work."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected model choice and a good demo to lead to production. Production behavior differed, and no system existed to trace decisions, measure business outcomes, or assign accountability."
---

## Context

Teams built demos on controlled data and then failed in production. The speaker identifies observability, evaluation, and governance gaps as the main causes. He proposes tracing, continuous evaluation, human-in-the-loop thresholds, and an incident playbook.

## What went wrong

- **No trace of AI decisions in production** — *Root cause:* Observability was not built before rollout
- **No defined business metric for evaluation** — *Root cause:* Teams discussed accuracy and latency without a continuous measurement system
- **No accountability when AI failed** — *Root cause:* Ownership of data assets, responses, and 3 a.m. incidents was undefined
- **Expensive behavioral evals on every change** — *Root cause:* Full eval sets of 300 to 500 rows ran repeatedly after tool-call fixes

## How to respond

- **Add tracing to inspect every decision the system makes** — Tracing allowed diagnosis when production answers differed from demos
- **Define one business-relevant metric and measure it continuously** — Continuous measurement showed whether behavior improved or degraded
- **Use human-in-the-loop when confidence falls below threshold** — A human could inspect agent actions and take action Trade-off: Adds human review load
- **Run a small eval subset in CI and full eval only on merge to main** — Reduced cost of repeated expensive behavioral evals Trade-off: Subset may miss rare failures
- **Version prompts and document why each change was made** — Version history allowed teams to trace changes and contain bad prompts

## Measured outcomes and stack

- **Retail bank chatbot PoC cost before production**: £85000 over six months *(vendor-claimed)*
- **Stack:** models=GPT, Claude | orchestration/RAG=Multi-agent orchestration patterns, Choreography pattern, Human-in-the-loop workflow | enterprise=n/a

## Playbook steps

- Define the business metric before model selection
- Build tracing before production rollout
- Set confidence thresholds for human review
- Detect incidents from the eval dashboard
- Diagnose incidents with tracing
- Contain by removing a bad prompt version or deflecting to a human
- **Trap / anti-pattern:** Starting every project with model selection
- **Trap / anti-pattern:** Approving production based on controlled demo data
- **Trap / anti-pattern:** Shipping without tracing, evaluation, or an owner for failures
- **Trap / anti-pattern:** Running the full eval set on every prompt change
- **Ask on scoping call:** What single business outcome will evaluation measure?
- **Ask on scoping call:** Who owns data assets and incident response at night?
- **Ask on scoping call:** What confidence threshold triggers human review?
- **Ask on scoping call:** How will prompt versions be recorded and rolled back?

## Key takeaways

- Demo success does not predict production behavior

- Observability, evaluation, and governance must exist before scale

- Incident response needs detection, diagnosis, containment, and documentation

## Evidence

**T2** — Named Databricks technical lead speaking first-hand from customer work.

## Source

[Sandipan Bhaumik](https://www.youtube.com/watch?v=ObTPqBGsEbA) · AI Engineer · unknown
