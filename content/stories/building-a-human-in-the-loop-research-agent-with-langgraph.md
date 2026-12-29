---
id: "building-a-human-in-the-loop-research-agent-with-langgraph"
title: "Building a Human-in-the-Loop Research Agent with LangGraph"
author: "Katharine Jarmul"
organization: "Probably Private"
date: "unknown"
url: "https://www.youtube.com/watch?v=cBfcR2QJnto"
source_type: "playbook"
industries: ["horizontal-enterprise"]
problem_types: ["workflow-orchestration", "hallucination-reliability", "prompt-injection-exfiltration", "latency-cost", "evaluation-measurement"]
software_types: ["agentic-workflow"]
platforms_used: ["langgraph", "mcp", "github", "openai"]
engagement_phases: ["prototype-poc", "data-integration", "evaluation-hardening", "production-rollout"]
summary: "The presenter built a personal research agent with LangGraph. Each graph node has one job, such as question management, search planning, search execution, evaluation, extraction, and verification. Human-in-the-loop checkpoints let the user steer direction before the agent spends more model calls."
key_takeaways: ["Single-job graph nodes make agent workflows inspectable and resumable.", "Human checkpoints early prevent wasted tokens on wrong directions.", "Separate extraction from fact-support verification.", "Gate external content for prompt injection before storage and extraction.", "Make data flows explicit when mixing local and cloud models."]
evidence_tier: "T2"
evidence_note: "Named presenter describes a first-hand personal agent build in a video transcript."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The presenter expected a fully autonomous agent to return a final report. She found early steering matters because a wrong direction early wastes tokens and time on useless queries."
---

## Context

The presenter built a personal research agent with LangGraph. Each graph node has one job, such as question management, search planning, search execution, evaluation, extraction, and verification. Human-in-the-loop checkpoints let the user steer direction before the agent spends more model calls.



- **Other tools mentioned:** Prompt Guard, ArXiv MCP, local LLM server

## What went wrong

- **Too much research to read manually.** — *Root cause:* Research volume exceeded available reading time.
- **Autonomous multi-step agents could drift in the wrong direction.** — *Root cause:* A final report hides early wrong choices made many steps earlier.
- **Search results could contain prompt injection.** — *Root cause:* External web, ArXiv, and GitHub content is untrusted input.
- **Extracted findings could be hallucinated.** — *Root cause:* LLM extraction from sources needs independent support checking.
- **Cloud model data flows were hard to control.** — *Root cause:* The presenter had no control over provider data use beyond available settings.

## How to respond

- **Split the workflow into single-job LangGraph nodes.** — Each step could be inspected, resumed, and changed separately. Trade-off: More nodes require more wiring and state handling.
- **Added human-in-the-loop checkpoints to steer direction.** — Early correction prevented wasted work in the wrong direction. Trade-off: The user must review intermediate steps.
- **Implemented search as software when a question and plan already existed.** — The search step did not need an LLM call. Trade-off: Search logic must be built and maintained in code.
- **Added a Prompt Guard gate before storage and extraction.** — Simple prompt injection attempts were dropped before downstream use. Trade-off: Adds a gate and logging work.
- **Separated extraction from a counterfactual fact-support check.** — The check asked whether a finding would still hold without a source or paragraph. Trade-off: Adds a verification step for flagged findings.
- **Used a cache-aware search path and local models for some steps.** — Cached results avoided repeat work and local steps reduced cloud dependence. Trade-off: Cache and local model throughput need management.

## Measured outcomes and stack

- **LLM step duration in one resumed run**: thirty-five seconds *(first-hand)*
- **Findings flagged for verification in one cached run**: Zero *(first-hand)*
- **Stack:** models=local LLM, cloud models | orchestration/RAG=LangGraph nodes and edges, question bank, search cache, Prompt Guard gate, counterfactual fact-support check | enterprise=ArXiv, GitHub, web search

## Playbook steps

- Define the research goal and the human learning style before choosing tools.
- Model the workflow as a graph with one job per node.
- Add a question bank node to add, generate, and retrieve related questions.
- Add a planning node to choose web, ArXiv, GitHub, or multiple sources.
- Execute search in code when the question and plan are already set.
- Evaluate search results against the question with an LLM node.
- **Trap / anti-pattern:** Letting an agent run many sub-agents and return only a final report.
- **Trap / anti-pattern:** Using an LLM for a search step that code can perform.
- **Trap / anti-pattern:** Combining extraction and verification in one node.
- **Trap / anti-pattern:** Sending untrusted search content downstream without a prompt-injection gate.
- **Trap / anti-pattern:** Relying only on provider settings to control cloud data flows.
- **Ask on scoping call:** Which steps need an LLM and which steps can run as code?
- **Ask on scoping call:** Where must a human approve or steer the workflow?
- **Ask on scoping call:** Which sources are trusted and which need a prompt-injection gate?
- **Ask on scoping call:** Which steps can use local models and which need cloud models?
- **Ask on scoping call:** How will findings be checked for source support?

## Key takeaways

- Single-job graph nodes make agent workflows inspectable and resumable.

- Human checkpoints early prevent wasted tokens on wrong directions.

- Separate extraction from fact-support verification.

- Gate external content for prompt injection before storage and extraction.

- Make data flows explicit when mixing local and cloud models.

## Evidence

**T2** — Named presenter describes a first-hand personal agent build in a video transcript.

## Source

[Katharine Jarmul](https://www.youtube.com/watch?v=cBfcR2QJnto) · Probably Private · unknown
