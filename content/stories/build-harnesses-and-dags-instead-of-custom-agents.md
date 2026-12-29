---
id: "build-harnesses-and-dags-instead-of-custom-agents"
title: "Build Harnesses and DAGs Instead of Custom Agents"
author: "Hamza Tahir"
organization: "exa.ai"
date: "2026-06-06"
url: "https://exa.ai/library/podcast/h17r1wl0ntv/episode/h2z71pk740t"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["workflow-orchestration", "latency-cost", "agent-excessive-agency", "handoff-maintainability"]
software_types: ["agentic-workflow", "llm-evaluation-harness"]
platforms_used: ["claude-code", "openai-codex", "openai", "anthropic-claude", "docker", "airflow", "n8n", "kubernetes"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "production-rollout"]
summary: "Hamza Tahir argues teams should build harnesses and defined DAG processes instead of custom agents. A harness stores state and completes a defined process. Agent swarms create recovery and steering problems when sub-agents or parent agents fail."
key_takeaways: ["Build a harness that stores state and completes a defined process.", "Use agents for delegation, not for every step.", "Treat context size as a cost control.", "Prefer smaller models when agentic loops drive token spend."]
evidence_tier: "T3"
evidence_note: "Named podcast guest, CTO of ZenML, speaking first-hand."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams assume custom agents and swarms will handle delegation and recovery. In practice, parent and sub-agent failures leave context recovery and steering undefined in business logic."
---

## Context

Hamza Tahir argues teams should build harnesses and defined DAG processes instead of custom agents. A harness stores state and completes a defined process. Agent swarms create recovery and steering problems when sub-agents or parent agents fail.



- **Other tools mentioned:** ZenML, Kitaru, OpenClaw, NemoClaw

## What went wrong

- **Sub-agent or parent agent failure in agent swarms.** — *Root cause:* Recovery and context handling are not defined in business logic.
- **Token spend rises with context size.** — *Root cause:* More context in agents costs more at inference time.
- **Frontier models are unaffordable for many use cases.** — *Root cause:* Agentic loops increase token spend.

## How to respond

- **Define the process once as a DAG and store state in the harness.** — The defined process can complete without ad hoc agent recovery logic. Trade-off: Requires upfront process definition instead of open-ended agent behavior.
- **Limit context size while preserving information.** — Less context reduces token spend. Trade-off: Requires data engineering work to compress context.
- **Use smaller, more economical models trained or distilled for the task.** — Inference cost falls compared with frontier models. Trade-off: Requires training or distillation effort.

## Measured outcomes and stack

- **Stack:** models=n/a | orchestration/RAG=DAG process, agent harness | enterprise=n/a

## Playbook steps

- Define the workflow as a DAG before building agents.
- Store state in the harness, not in agent memory.
- Add human or agent review only where delegation is required.
- Limit context size and measure token spend.
- Test failure of parent and sub-agents before rollout.
- **Trap / anti-pattern:** Building a custom agent when an existing harness fits.
- **Trap / anti-pattern:** Using a frontier model for basic categorization.
- **Trap / anti-pattern:** Wiring agent recovery into business logic for every swarm.
- **Trap / anti-pattern:** Letting context grow without a token budget.
- **Ask on scoping call:** Can the process be defined once as a DAG?
- **Ask on scoping call:** Where must a human or another agent stay in the loop?
- **Ask on scoping call:** What happens if a sub-agent or parent agent dies?
- **Ask on scoping call:** What is the token budget per run?

## Key takeaways

- Build a harness that stores state and completes a defined process.

- Use agents for delegation, not for every step.

- Treat context size as a cost control.

- Prefer smaller models when agentic loops drive token spend.

## Evidence

**T3** — Named podcast guest, CTO of ZenML, speaking first-hand.

## Source

[Hamza Tahir](https://exa.ai/library/podcast/h17r1wl0ntv/episode/h2z71pk740t) · exa.ai · 2026-06-06
