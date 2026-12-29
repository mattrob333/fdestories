---
id: "rebuilding-langsmith-chat-into-a-persistent-agent"
title: "Rebuilding LangSmith Chat into a persistent agent with Engine"
author: "Vishnu Suresh, Tom Nguyen"
organization: "langchain.com"
date: "2026-12-14"
url: "https://www.langchain.com/blog/how-we-rebuilt-langsmith-chat-into-a-persistent-agent"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "production-monitoring-drift", "hallucination-reliability", "workflow-orchestration", "latency-cost"]
software_types: ["agentic-workflow", "llm-evaluation-harness", "sre-incident-investigation"]
platforms_used: ["langchain", "langsmith", "slack", "mcp"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "LangChain unified LangSmith Chat with LangSmith Engine to create a persistent, goal-oriented agent. Engine scans production traces, recommends agent changes, and runs scheduled analysis. The team rebuilt the runtime from TypeScript to Python and relied on a versioned eval suite to ship changes safely."
key_takeaways: ["A versioned eval harness made a full runtime rewrite shippable in under a month.", "MCP as the single tool source let Engine use new tools with no Engine code change.", "Silent failures that report success require active trace screening, not log review."]
evidence_tier: "T4"
evidence_note: "Vendor engineering blog from LangChain describing its own product rebuild."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected prompt tweaks to be safe to change. In reality, a tweak that fixed one question could break the agent in subtle ways only visible to end users."
---

## Context

LangChain unified LangSmith Chat with LangSmith Engine to create a persistent, goal-oriented agent. Engine scans production traces, recommends agent changes, and runs scheduled analysis. The team rebuilt the runtime from TypeScript to Python and relied on a versioned eval suite to ship changes safely.



- **Other tools mentioned:** LangSmith Engine, LangSmith Managed Agents, LangSmith MCP Server, Harbor

## What went wrong

- **Prompt and runtime changes broke the agent in subtle, hard-to-detect ways.** — *Root cause:* No robust eval suite to catch regressions before production.
- **About 100 tool schemas added roughly 20k tokens to every model call.** — *Root cause:* All tool schemas were loaded into every model call.
- **Worst agent bugs reported success and looked plausible in logs.** — *Root cause:* Failures were silent, such as search results swapped for a placeholder or a truncated tool call still running.

## How to respond

- **Built a 61-task eval suite from real usage, with versioned LangSmith instances and Harbor sandboxes restored from pinned snapshots.** — A new score meant the agent changed, not the data, and changes shipped in under a month without negative user impact. Trade-off: Requires maintaining eval tasks and pinned backend snapshots.
- **Used deferred tool loading via tool search on the LangSmith MCP Server.** — Only the tools the model searched for were sent, avoiding the full schema load. Trade-off: Model must search for tools before calling them.
- **Moved LangSmith operations into the MCP server and deleted hand-written tool code.** — Engine could call nearly three times as many tools and used new MCP tools the day they shipped. Trade-off: Team maintains only 16 chat-specific tools themselves.
- **Ran Engine on Managed Agents with a sandbox per conversation, no credentials inside and limited network access.** — Engine could run code and scheduled jobs with the requester's permissions without touching servers or secrets. Trade-off: Depends on managed runtime for sandboxes, subagents, and schedules.

## Measured outcomes and stack

- **Eval tasks mirroring real usage**: 61 tasks *(vendor-claimed)*
- **Tool schema token overhead**: roughly 20k tokens → n/a *(vendor-claimed)*
- **Hand-written tool code deleted**: about 24,700 lines *(vendor-claimed)*
- **Tools maintained by Engine team**: 16 *(vendor-claimed)*
- **Rewrite pull request size**: TypeScript → Python, single 50,000-line pull request *(vendor-claimed)*
- **Stack:** models=n/a | orchestration/RAG=LangSmith Managed Agents, LangSmith MCP Server, Harbor sandbox | enterprise=Slack

## Playbook steps

- Build the eval suite first from real usage, phrases, clicked prompts, and production failures.
- Run every change against a versioned instance restored from a pinned snapshot.
- Grade both the outcome and the trajectory, and test checks against a right and a plausible wrong answer.
- Put product operations behind one MCP server and make the agent a client of it.
- Use deferred tool loading when tool count grows large.
- Run sandboxes, subagents, and schedules on a managed runtime and bind jobs to the requesting user.
- **Trap / anti-pattern:** Letting an agent pass an eval by describing the right action without taking it.
- **Trap / anti-pattern:** Loading all tool schemas into every model call.
- **Trap / anti-pattern:** Trusting success status and plausible answers without trace-level screening.
- **Trap / anti-pattern:** Running scheduled jobs without binding them to the requesting person's permissions.
- **Ask on scoping call:** What real user requests and production failures should seed the eval tasks?
- **Ask on scoping call:** Which operations must stay chat-specific versus move to the shared MCP server?
- **Ask on scoping call:** What permissions should scheduled jobs and sandboxes inherit?

## Key takeaways

- A versioned eval harness made a full runtime rewrite shippable in under a month.

- MCP as the single tool source let Engine use new tools with no Engine code change.

- Silent failures that report success require active trace screening, not log review.

## Evidence

**T4** — Vendor engineering blog from LangChain describing its own product rebuild.

## Source

[Vishnu Suresh, Tom Nguyen](https://www.langchain.com/blog/how-we-rebuilt-langsmith-chat-into-a-persistent-agent) · langchain.com · 2026-12-14
