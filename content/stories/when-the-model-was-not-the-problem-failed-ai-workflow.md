---
id: "when-the-model-was-not-the-problem-failed-ai-workflow"
title: "When the Model Was Not the Problem: Failed AI Workflow Orchestration Pilot"
author: "Ashraf Elnashar, Jules White, Douglas C. Schmidt"
organization: "Nexoviq AI"
date: "unknown"
url: "https://www.cs.wm.edu/%7Edcschmidt/PDF/Dynamic_workflow_orchestration_ase2026_industry.pdf"
source_type: "research-paper"
industries: ["horizontal-enterprise"]
problem_types: ["workflow-orchestration", "evaluation-measurement", "production-monitoring-drift", "hallucination-reliability"]
software_types: ["agentic-workflow", "code-engineering-ai", "llm-evaluation-harness"]
platforms_used: ["langchain", "langgraph"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "A dynamic intent-to-workflow system scored well in controlled benchmarking. In the real-API pilot, all automated configurations recorded 0% execution success. Controlled replication showed the initial JSON parsing diagnosis was wrong and pointed to a harness-level failure before model completion."
key_takeaways: ["Validate failure diagnoses as rigorously as models.", "Orchestration harness failures can produce uniform collapse across all configurations.", "Fallback metrics can make complete failure look like degraded performance."]
evidence_tier: "T2"
evidence_note: "Named first-hand industry study with controlled replication and pilot logs."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected free-form LLM output rejected by a strict JSON parser caused the collapse. Replication showed planner outputs were parse-valid in 80-100% of trials, and logs showed zero tokens and uniform 30-second timeouts."
---

## Context

A dynamic intent-to-workflow system scored well in controlled benchmarking. In the real-API pilot, all automated configurations recorded 0% execution success. Controlled replication showed the initial JSON parsing diagnosis was wrong and pointed to a harness-level failure before model completion.

## What went wrong

- **All automated configurations failed before component invocation in the real-API pilot.** — *Root cause:* Evidence pointed to a harness-level failure before model-call completion; exact mechanism unconfirmed due to missing runtime trace.
- **Fallback-populated metrics masked complete execution collapse.** — *Root cause:* Placeholder workflows preserved similarity, quality, and cost values despite 0% execution success.
- **Initial root-cause diagnosis was plausible but wrong.** — *Root cause:* Team attributed failure to strict JSON parser rejecting free-form LLM output without controlled replication.

## How they fixed it

- **Ran controlled replication to test the parsing hypothesis before engineering a fix.** — Planner outputs were largely parse-valid and a lightweight repair pass recovered tested parsing failures. Trade-off: Required additional replication runs to falsify the initial diagnosis.
- **Defined success only if the workflow artifact reached component invocation.** — Prevented degraded-looking metrics from hiding total execution failure. Trade-off: Fallback to a placeholder workflow scored 0% regardless of downstream metrics.
- **Recommended release gates for executable workflow artifacts, orchestration-level recovery, execution-success monitoring, and template fallback.**

## Measured outcomes and stack

- **Structural similarity to expert workflows**: 80.63% *(first-hand)*
- **Component-selection accuracy**: 88% *(first-hand)*
- **Manual-workflow output quality**: 92% *(first-hand)*
- **Real-API execution success, automated configurations**: 0% *(first-hand)*
- **Failed real-API orchestration attempts**: 1,050 *(first-hand)*
- **Planner outputs parse-valid**: 80-100% *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=LLM-driven task decomposition, Executable DAG over 25-component registry, Retries, fallback behavior, and observability | enterprise=Code generation, repository analysis, test execution, documentation, issue management, CI/CD, data services

## Playbook steps

- Define execution success as reaching component invocation, not producing a plan or fallback metrics.
- Run controlled replication to validate any proposed root cause before fixing or publishing a claim.
- Add release gates for executable workflow artifacts before real-API rollout.
- Monitor execution success, token consumption, and timeouts separately from plan quality metrics.
- Use template fallback for simple intents and reserve dynamic planning for higher-complexity intents.
- **Trap / anti-pattern:** Accepting a plausible parser-failure story without replication.
- **Trap / anti-pattern:** Letting fallback-populated metrics mask 0% execution success.
- **Trap / anti-pattern:** Treating benchmark plan quality as proof of real-API execution reliability.
- **Ask on scoping call:** What counts as execution success in this pilot?
- **Ask on scoping call:** Which components use real APIs versus simulated components?
- **Ask on scoping call:** What runtime traces prove a model call completed before parsing?
- **Ask on scoping call:** Which intents should use deterministic templates instead of dynamic planning?

## Key takeaways

- Validate failure diagnoses as rigorously as models.

- Orchestration harness failures can produce uniform collapse across all configurations.

- Fallback metrics can make complete failure look like degraded performance.

## Evidence

**T2** — Named first-hand industry study with controlled replication and pilot logs.

## Source

[Ashraf Elnashar, Jules White, Douglas C. Schmidt](https://www.cs.wm.edu/%7Edcschmidt/PDF/Dynamic_workflow_orchestration_ase2026_industry.pdf) · Nexoviq AI · unknown
