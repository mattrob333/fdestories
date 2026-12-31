---
id: "monday-dot-com-scaling-ai-agents-from-monolithic-to-multi"
title: "Monday.com limits which tools Sidekick sees at each step"
author: "ZenML"
organization: "ZenML"
date: "unknown"
url: "https://www.zenml.io/llmops-database/scaling-ai-agents-from-monolithic-to-multi-agent-architecture-with-deepagent"
source_type: "case-study"
industries: ["horizontal-enterprise"]
problem_types: ["model-capability-gaps", "latency-cost"]
software_types: ["agentic-workflow", "copilot-assistant"]
platforms_used: ["mcp"]
engagement_phases: ["prototype-poc"]
summary: "Monday.com rebuilt Sidekick around DeepAgent after loading too many tools and too much context into a single engine."
key_takeaways: ["Expose context-relevant tools first.", "Keep a path to discover less common tools when needed."]
evidence_tier: "T5"
evidence_note: "ZenML summarizes a Monday.com presentation describing the architectural changes and a demonstration of deferred tool activation."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Sidekick serves multiple areas of Monday.com's work platform. The tools and data relevant to a board or document depend on whether the user is in a product area such as CRM, Service, or Marketing. The first version used a simple reactive loop with a small tool set.

## What went wrong

The next architecture gave domains their own MCP tools and injected context dynamically. One engine ended up managing more than 200 tools. The presentation described confused model behavior, growing context, and sharply rising costs. The domain boundaries in the implementation had not kept the active prompt small enough for the engine to manage effectively.

## How they fixed it

The rebuild used DeepAgent and three groups of tools. Common tools remained available, tools tied to the current screen appeared in context, and other tools could be activated on demand from short descriptions. The team also implemented specialized workers for jobs such as building presentations and middleware to inject context. A demonstration showed the agent locating and activating a relevant tool for a task. The write-up describes moving descriptions into semantic search as a possible next step. The deferred catalog gave the model short descriptions to consult without carrying the corresponding tool definitions throughout the session.

## Key takeaways

- Expose context-relevant tools first.
- Keep a path to discover less common tools when needed.

## Evidence

**T5**

ZenML summarizes a Monday.com presentation describing the architectural changes and a demonstration of deferred tool activation.

## Source

[ZenML](https://www.zenml.io/llmops-database/scaling-ai-agents-from-monolithic-to-multi-agent-architecture-with-deepagent) · ZenML · unknown
