---
id: "integrate-open-source-agents-with-amazon-bedrock-agentcore"
title: "Integrate open-source agents with Amazon Bedrock AgentCore"
author: "Shreyas Subramanian"
organization: "AWS Events"
date: "unknown"
url: "https://www.youtube.com/watch?v=YmXszEVI-x8"
source_type: "engineering-blog"
industries: ["healthcare"]
problem_types: ["production-monitoring-drift", "security-compliance-rbac", "evaluation-measurement", "workflow-orchestration"]
software_types: ["prior-authorization-automation", "agentic-workflow", "llm-evaluation-harness"]
platforms_used: ["aws-bedrock-agentcore", "langgraph", "mcp", "strands-agents", "openai", "langchain", "llamaindex", "crewai", "cohere-north", "github"]
engagement_phases: ["prototype-poc", "data-integration", "evaluation-hardening", "security-governance"]
summary: "AWS presented AgentCore Runtime as a way to deploy existing open-source agents with no or minimal code changes. Cohere Health described using LangGraph agents for prior authorization review support. The session covered identity, memory, observability, and evaluation for production use."
key_takeaways: ["AgentCore Runtime targets existing agents, not only new AWS-built agents.", "Identity and authorization must follow sub-agent calls into data systems.", "Observability traces support evaluation, operations, and production learning.", "Prior authorization use kept AI as review support, not final denial authority."]
evidence_tier: "T3"
evidence_note: "AWS re:Invent session with named Cohere Health VP sharing first-hand production use."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected open frameworks and protocols to make production deployment straightforward. In practice, POC to production required added identity, compliance, memory, observability, and evaluation work."
---

## Context

AWS presented AgentCore Runtime as a way to deploy existing open-source agents with no or minimal code changes. Cohere Health described using LangGraph agents for prior authorization review support. The session covered identity, memory, observability, and evaluation for production use.

- **Other tools mentioned:** LangFuse, OpenTelemetry, A2A

## What went wrong

- **POC agents lacked production controls for identity and compliance.** — *Root cause:* Sub-agent calls to claims data needed user identity and authorization checks.
- **Long-term memory was more complex than short-term memory.** — *Root cause:* Long-term memory handling varied regardless of framework used.
- **Production agent behavior was hard to inspect without traces.** — *Root cause:* Evaluation and operations depended on trace data from agent runs.

## How to respond

- **Deployed agents and MCP or A2A servers through AgentCore Runtime in session-isolated environments.** — Runtime accepted existing open-source agents with no or minimal code changes.
- **Placed AgentCore Gateway in front of claims endpoints and used AgentCore Identity for credential management.** — The design preserved user identity for sub-agent calls and access checks.
- **Used an AWS plugin to store LangGraph checkpointing binary data in AgentCore short-term memory.** — The plugin provided short-term memory storage for LangGraph sessions.
- **Exported OpenTelemetry traces to LangFuse with an exporter initialization.** — Traces showed inputs, outputs, turns, token counts, and latency for inspection.

## Measured outcomes and stack

- **Auto-approval rate**: up to 85% *(first-hand)*
- **Clinician review speed**: 30% to 40% faster *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=LangGraph, AgentCore Runtime, AgentCore Gateway, AgentCore Identity, AgentCore Memory, MCP | enterprise=Claims information endpoints

## Playbook steps

- Deploy the existing agent through AgentCore Runtime without rewriting framework code.
- Put AgentCore Gateway in front of enterprise data endpoints.
- Attach AgentCore Identity so sub-agent calls retain user identity.
- Store short-term state with AgentCore Memory and test long-term memory separately.
- Export OpenTelemetry traces to an observability tool before tuning behavior.
- Run offline evaluations on datasets before production rollout.
- **Trap / anti-pattern:** Do not use AI to deny a claim or prior authorization request in this workflow.
- **Trap / anti-pattern:** Do not assume POC success proves production readiness.
- **Trap / anti-pattern:** Do not call sub-agents without preserving who requested the data.
- **Ask on scoping call:** Which existing framework and protocols does the agent already use?
- **Ask on scoping call:** Who must be identified when a sub-agent accesses patient or claims data?
- **Ask on scoping call:** What accuracy threshold matters more than latency or cost?
- **Ask on scoping call:** What trace data is required for audit and evaluation?

## Key takeaways

- AgentCore Runtime targets existing agents, not only new AWS-built agents.

- Identity and authorization must follow sub-agent calls into data systems.

- Observability traces support evaluation, operations, and production learning.

- Prior authorization use kept AI as review support, not final denial authority.

## Evidence

**T3** — AWS re:Invent session with named Cohere Health VP sharing first-hand production use.

## Source

[Shreyas Subramanian](https://www.youtube.com/watch?v=YmXszEVI-x8) · AWS Events · unknown
