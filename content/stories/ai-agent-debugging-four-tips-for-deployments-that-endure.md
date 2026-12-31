---
id: "ai-agent-debugging-four-tips-for-deployments-that-endure"
title: "Arize made planning and completion rules code in its Alyx agent"
author: "Laurie Voss"
organization: "Arize AI"
date: "2026-02-26"
url: "https://arize.com/blog/ai-agent-debugging-four-lessons-from-shipping-alyx-to-production/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["workflow-orchestration", "runaway-cost-loops", "hallucination-reliability", "latency-cost"]
software_types: ["agentic-workflow", "copilot-assistant"]
platforms_used: []
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "Arize's Alyx agent forgot parts of multi-step requests, finished early and looped on its own task list. The team added structured planning tools, a finish gate that rejects incomplete work and a server-side store for large tool outputs."
key_takeaways: ["Enforce completion rules in tool code instead of prompt text.", "Keep the plan outside conversation history and re-inject it on every call.", "Give the agent a handle to large data instead of the whole payload."]
evidence_tier: "T2"
evidence_note: "First-hand account of the vendor's own agent with code samples. Improvements are described qualitatively without measured rates."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Alyx is an assistant for Arize AX, a platform for observing and evaluating AI systems. Users ask about trace bottlenecks, experiment accuracy or why an evaluation score dropped. An orchestrator loop lets the model choose tools mapped to product features, read results and call more tools or respond.

## What went wrong

Asked to do three things, the agent often did the first, went deep on it and forgot the rest. It called the finish tool too early, constantly. In one session asked to summarize several traces, it made 27 model calls, almost all reorganizing its own task list. Tool outputs and JSON flooded the context and buried the request. Large experiments could exceed 100,000 tokens each, and the first response was a prompt line telling the model not to compare more than two at once.

## How they fixed it

The team added tools to write, update and read a plan with four statuses: pending, in progress, completed and blocked. The plan is stored on disk and regenerated into every model call just after the system prompt. The finish function raises a recoverable error listing incomplete tasks, while blocked tasks let the agent stop for human input. Concrete decomposition examples worked better than abstract instructions, and the design went through four iterations. For large data, tool results stay in server memory and the model receives a structure-preserving preview with a stable identifier.

## Key takeaways

- Enforce completion rules in tool code instead of prompt text.
- Keep the plan outside conversation history and re-inject it on every call.
- Give the agent a handle to large data instead of the whole payload.

## Evidence

**T2** — First-hand account of the vendor's own agent with code samples. Improvements are described qualitatively without measured rates.

## Source

[Laurie Voss](https://arize.com/blog/ai-agent-debugging-four-lessons-from-shipping-alyx-to-production/) · Arize AI · 2026-02-26
