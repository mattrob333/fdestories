---
id: "linkedin-genai-agent-stack-multi-agent-orchestration"
title: "LinkedIn GenAI Agent Stack: Multi-Agent Orchestration on Messaging Infrastructure"
author: "Karthik R."
organization: "LinkedIn"
date: "2025-09-10"
url: "https://www.linkedin.com/blog/engineering/generative-ai/the-linkedin-generative-ai-application-tech-stack-extending-to-build-ai-agents"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["workflow-orchestration", "production-monitoring-drift", "evaluation-measurement", "handoff-maintainability"]
software_types: ["agentic-workflow", "recruiting-conversational-ai"]
platforms_used: ["mcp", "langchain", "langgraph", "langsmith", "jira", "github"]
engagement_phases: ["prototype-poc", "data-integration", "evaluation-hardening", "production-rollout"]
summary: "LinkedIn extended its GenAI application platform to build multi-agent systems. The team defined agents with a standard gRPC schema and registered them in a central skill registry. The team built orchestration on its existing messaging system to handle long-running, parallel, and resilient tasks. The team added human-in-the-loop control and OpenTelemetry-based observability for debugging and evaluation."
key_takeaways: ["Reuse existing infrastructure and provide strong developer abstractions to scale agent systems.", "Use human-in-the-loop control to ensure trust and safety while allowing autonomy when appropriate.", "Treat observability and context engineering as essential for debugging and continuous improvement.", "Adopt open protocols to enable interoperability and avoid fragmentation."]
evidence_tier: "T2"
evidence_note: "Named LinkedIn engineers describe first-hand platform extensions for Hiring Assistant."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected a single monolithic agent could handle complex workflows. In practice, they needed modular agents with an intelligent orchestrator to manage task flow, dependencies, and human approval steps."
---

## Context

LinkedIn extended its GenAI application platform to build multi-agent systems. The team defined agents with a standard gRPC schema and registered them in a central skill registry. The team built orchestration on its existing messaging system to handle long-running, parallel, and resilient tasks. The team added human-in-the-loop control and OpenTelemetry-based observability for debugging and evaluation.



- **Other tools mentioned:** gRPC, OpenTelemetry, Hiring Assistant, skill registry

## What went wrong

- **Single monolithic agent was not tenable for complex, long-running workflows.** — *Root cause:* Complex tasks required multiple specialized capabilities, parallel execution, and isolation of failures.
- **Multi-agent orchestration at scale faced consistency, availability, and partitioning issues with non-deterministic GenAI workloads.** — *Root cause:* Horizontal scaling across regions reintroduced classic distributed systems problems.
- **Agent observability was harder than traditional distributed systems.** — *Root cause:* Agents use dynamic LLM reasoning, interact with many downstream systems, and handle real user data.
- **Messaging system lacked agent-specific delivery features.** — *Root cause:* Existing messaging did not provide server-to-client push, cross-device state sync, incremental streaming, or agent error fallbacks.

## How they fixed it

- **Defined agents with a standard gRPC service schema and platform proto3 options, then registered them via a build plugin into the skill registry.** — Reused the existing service-to-service communication mechanism and gave developers a consistent way to define agents. Trade-off: Requires developers to annotate definitions and use the build plugin.
- **Built multi-agent orchestration on the existing messaging system using message sequences with FIFO delivery, message history lookup, parallel threads, persistent retries, and eventual delivery.** — Reused proven resilience and end-user delivery mechanisms instead of building orchestration from scratch. Trade-off: Required adding missing push, sync, streaming, and fallback features.
- **Instrumented agent lifecycle events such as LLM calls, tool invocation, and memory usage into structured, privacy-safe OpenTelemetry spans.** — Allowed correlation of agent behavior with upstream requests, downstream calls, and platform performance. Trade-off: Production traces are leaner than pre-production traces.
- **Persisted and aggregated execution traces into datasets for offline evaluations, model regression tests, and prompt tuning experiments.** — Turned observability data into material for continuous improvement.
- **Designed agents for human-in-the-loop control at key decision points.** — Balanced autonomy with control given LLM cognitive limitations. Trade-off: Adds approval and clarification steps that limit full autonomy.

## Measured outcomes and stack

- **Stack:** models=n/a | orchestration/RAG=multi-agent facade over agentic applications, messaging-system orchestrator with FIFO delivery, gRPC service schema with proto3 options | enterprise=LinkedIn messaging system, skill registry, frontend API server companion library

## Playbook steps

- Define each agent as a modular unit with a standard service schema and metadata.
- Register agents in a central registry that tracks availability, metadata, and invocation.
- Orchestrate agents as sequences of messages with FIFO delivery and history lookup.
- Use parallel message threads for parallel tasks and persistent retries for resilience.
- Add server-to-client push, cross-device state sync, incremental streaming, and error fallbacks.
- Instrument LLM calls, tool invocations, and memory usage with privacy-safe traces.
- **Trap / anti-pattern:** Building a single monolithic agent for complex workflows.
- **Trap / anti-pattern:** Solving multi-agent orchestration from scratch instead of reusing existing messaging resilience.
- **Trap / anti-pattern:** Treating observability as only real-time debugging and not as evaluation data.
- **Trap / anti-pattern:** Allowing full autonomy without human-in-the-loop controls.
- **Ask on scoping call:** Which tasks should be separate modular agents versus one agent?
- **Ask on scoping call:** Which decision points require human clarification or approval?
- **Ask on scoping call:** Can existing messaging or service communication infrastructure support orchestration?
- **Ask on scoping call:** What agent lifecycle events must be traced for debugging and evaluation?
- **Ask on scoping call:** How will long-running tasks notify users and sync state across devices?

## Key takeaways

- Reuse existing infrastructure and provide strong developer abstractions to scale agent systems.

- Use human-in-the-loop control to ensure trust and safety while allowing autonomy when appropriate.

- Treat observability and context engineering as essential for debugging and continuous improvement.

- Adopt open protocols to enable interoperability and avoid fragmentation.

## Evidence

**T2** — Named LinkedIn engineers describe first-hand platform extensions for Hiring Assistant.

## Source

[Karthik R.](https://www.linkedin.com/blog/engineering/generative-ai/the-linkedin-generative-ai-application-tech-stack-extending-to-build-ai-agents) · LinkedIn · 2025-09-10
