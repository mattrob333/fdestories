---
id: "zapier-ceo-on-automation-bench-mcp-and-deterministic"
title: "Zapier CEO on Automation Bench, MCP, and Deterministic Workflows"
author: "Wade Foster"
organization: "exa.ai"
date: "2026-09-17"
url: "https://exa.ai/library/podcast/tqhqxvshndn/episode/f9w3ckygszw"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["model-capability-gaps", "dependency-lock-in", "latency-cost", "workflow-orchestration", "production-monitoring-drift"]
software_types: ["agentic-workflow", "llm-evaluation-harness", "model-routing"]
platforms_used: ["zapier", "mcp", "cursor", "slack", "google-gemini", "openai", "anthropic-claude", "salesforce"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "Wade Foster says most users now work through one daily driver agent. Zapier therefore exposes tools through MCP and agents. Models still fail many knowledge work tasks. Deterministic workflows with AI at key points work better than pure agent execution."
key_takeaways: ["The best model tested completed about 40% of automation tasks accurately.", "Deterministic workflows with AI at key points beat pure agent runs.", "MCP lets Zapier work inside user daily drivers.", "Cost and accuracy trade off by task. Route accordingly."]
evidence_tier: "T3"
evidence_note: "Named podcast guest, Zapier co-founder and CEO, speaking first-hand."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected white-collar work to change sharply as models improved. In reality, work changed much less. The best model still completed only about 40% of automation bench tasks accurately."
---

## Context

Wade Foster says most users now work through one daily driver agent. Zapier therefore exposes tools through MCP and agents. Models still fail many knowledge work tasks. Deterministic workflows with AI at key points work better than pure agent execution.



- **Other tools mentioned:** Gmail, Astra, GPT-6, Gemini 3.7

## What went wrong

- **Models fail many business automation tasks.** — *Root cause:* Benchmark tasks require multi-step knowledge work across marketing, sales, HR, and operations.
- **Users become locked to one model provider.** — *Root cause:* Daily driver tools tie work to a single model or suite.
- **Pure agent execution is unreliable and costly.** — *Root cause:* Agents lack deterministic structure and validation for repeat workflows.

## How to respond

- **Install Zapier alongside the agent to improve benchmark output.** — Zapier teaches the model the workflow actions and structure. Trade-off: Adds a platform layer between user and model.
- **Harden successful agent work into deterministic workflows.** — Deterministic steps run reliably. The agent can troubleshoot failures and fix the workflow. Trade-off: Requires upfront structuring and validation time.
- **Route tasks by model cost and performance.** — Cheaper models handle suitable tasks. Stronger models handle harder tasks. Trade-off: Requires cost and accuracy data per task type.
- **Use dashboards instead of limits for employee AI use.** — Employees can see and manage their own usage. Trade-off: Usage may grow without hard caps.

## Measured outcomes and stack

- **Automation bench task accuracy, best model**: 40% *(first-hand)*
- **Automation bench size**: about 600 tasks *(first-hand)*
- **Prior Zapier AI task delegation**: more than 100 million tasks *(vendor-claimed)*
- **Stack:** models=Astra, GPT-6, Gemini 3.7 | orchestration/RAG=Zapier MCP server, Zapier agents, Zapier SDK | enterprise=Gmail, Slack, Cursor

## Playbook steps

- Measure models on real knowledge work tasks before rollout.
- Expose tools through MCP so agents in daily drivers can use them.
- Build the workflow with the agent first.
- Harden the workflow into deterministic steps.
- Let the agent troubleshoot failures and repair the workflow.
- Route tasks by measured accuracy and cost.
- **Trap / anti-pattern:** Do not rely on one model provider.
- **Trap / anti-pattern:** Do not leave repeat work as pure agent execution.
- **Trap / anti-pattern:** Do not assume benchmark gains mean the task set is saturated.
- **Trap / anti-pattern:** Do not ship AI-assisted work without a human able to explain it.
- **Ask on scoping call:** Which tasks repeat often enough to harden into deterministic workflows?
- **Ask on scoping call:** What accuracy and cost does each model show on your own tasks?
- **Ask on scoping call:** Which daily driver do users already use?
- **Ask on scoping call:** What credentials and data can the agent safely access?

## Key takeaways

- The best model tested completed about 40% of automation tasks accurately.

- Deterministic workflows with AI at key points beat pure agent runs.

- MCP lets Zapier work inside user daily drivers.

- Cost and accuracy trade off by task. Route accordingly.

## Evidence

**T3** — Named podcast guest, Zapier co-founder and CEO, speaking first-hand.

## Source

[Wade Foster](https://exa.ai/library/podcast/tqhqxvshndn/episode/f9w3ckygszw) · exa.ai · 2026-09-17
