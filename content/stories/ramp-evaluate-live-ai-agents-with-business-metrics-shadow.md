---
id: "ramp-evaluate-live-ai-agents-with-business-metrics-shadow"
title: "Ramp: Evaluate Live AI Agents With Business Metrics, Shadow Mode, and Continuous Grading"
author: "Ryan Stevens"
organization: "exa.ai / Data Analytics Chat"
date: "2026-10-27"
url: "https://exa.ai/library/podcast/1kkqz4dcchd/episode/stbftrdkv7f"
source_type: "interview-podcast"
industries: ["financial-services"]
problem_types: ["evaluation-measurement", "latency-cost", "data-quality-silos"]
software_types: ["agentic-workflow", "llm-evaluation-harness"]
platforms_used: []
engagement_phases: ["evaluation-hardening", "production-rollout", "adoption-training"]
summary: "Ryan Stevens of Ramp argues live AI must be judged on business outcome metrics such as precision and recall, not model scores alone. He recommends continuous grading of every agent interaction, shadow mode before decisions affect users, and product-like evaluation rituals. He also warns teams to define the customer pain and task first, and to try deterministic controls before building an agent."
key_takeaways: ["Launch is not proof of value; continuous evaluation is required.", "Precision and recall tie model quality to business outcomes.", "Shadow mode separates real-data testing from customer impact.", "Tool errors and latency are early warning signs.", "Context matters; siloed data limits agent reasoning."]
evidence_tier: "T3"
evidence_note: "Named podcast guest, senior director at Ramp, speaking first-hand about Ramp practice."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams often assume building an agent proves value. In practice, a functional system can solve the wrong task, so evaluation must test accuracy, usefulness, latency, and customer impact after launch."
---

## Context

Ryan Stevens of Ramp argues live AI must be judged on business outcome metrics such as precision and recall, not model scores alone. He recommends continuous grading of every agent interaction, shadow mode before decisions affect users, and product-like evaluation rituals. He also warns teams to define the customer pain and task first, and to try deterministic controls before building an agent.



- **Other tools mentioned:** Stack

## What went wrong

- **Evaluation gaps after AI launch** — *Root cause:* Teams build and launch without continuous checks for accuracy, safety, and usefulness
- **Unstructured chat output is hard to grade** — *Root cause:* Chat agents produce free-form output unlike structured human-in-the-loop output
- **Tool errors and latency signal failure before complaints** — *Root cause:* Tools may fail on database access or be too complex for the agent to use
- **Data silos limit agent context** — *Root cause:* Enterprises siloed data for security or duplicate initiatives

## How to respond

- **Judge models with business outcome metrics such as precision and recall** — Metrics map directly to whether fraud was flagged and caught Trade-off: Requires defining what counts as a correct business outcome for each task
- **Grade and monitor every chat interaction continuously** — Evaluation covers live use, not only offline tests Trade-off: Grading unstructured output is more difficult than structured output
- **Use shadow mode with live production data before making decisions** — Tests the system on real data without affecting customers Trade-off: Adds a rollout stage before user impact
- **Track latency, error rates, and tool errors internally** — Signals failure early, before users complain Trade-off: Latency is harder to interpret than error rates
- **Start deterministic when possible before building an agent** — Gives full control and a functional baseline Trade-off: May limit flexibility for complex reasoning tasks

## Playbook steps

- Define the customer pain and exact task before building an agent.
- Try a deterministic solution first when full control is possible.
- Set business outcome metrics such as precision and recall.
- Run the agent in shadow mode on live production data.
- Grade every interaction continuously after launch.
- Track latency, error rates, and tool errors.
- **Trap / anti-pattern:** Building an agent before defining the customer pain or task.
- **Trap / anti-pattern:** Cost-optimizing before building with capable models.
- **Trap / anti-pattern:** Testing in production when the cost of error is high.
- **Trap / anti-pattern:** Assuming no complaints means the system is healthy.
- **Trap / anti-pattern:** Treating agents as different from other products for evaluation.
- **Ask on scoping call:** What customer pain and task does this agent solve?
- **Ask on scoping call:** What is the cost of an error for this use case?
- **Ask on scoping call:** Is the output structured or unstructured chat?
- **Ask on scoping call:** Must the response be synchronous and fast, or can it run in the background?
- **Ask on scoping call:** What business outcome metric defines success?

## Key takeaways

- Launch is not proof of value; continuous evaluation is required.

- Precision and recall tie model quality to business outcomes.

- Shadow mode separates real-data testing from customer impact.

- Tool errors and latency are early warning signs.

- Context matters; siloed data limits agent reasoning.

## Evidence

**T3** — Named podcast guest, senior director at Ramp, speaking first-hand about Ramp practice.

## Source

[Ryan Stevens](https://exa.ai/library/podcast/1kkqz4dcchd/episode/stbftrdkv7f) · exa.ai / Data Analytics Chat · 2026-10-27
