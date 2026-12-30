---
id: "ask-doordash-agent-memory-system"
title: "Ask DoorDash Agent Memory System"
author: "Zhucheng Zhan, Raghav Saboo, Heather Song, Fan Xia, Xiaochang Miao"
organization: "DoorDash"
date: "2026-06-18"
url: "https://careersatdoordash.com/blog/building-ask-doordash-part-two-intelligence/"
source_type: "engineering-blog"
industries: ["retail-ecommerce"]
problem_types: ["evaluation-measurement", "latency-cost", "user-adoption-change-mgmt"]
software_types: ["agentic-workflow"]
platforms_used: []
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "DoorDash built a memory system for Ask DoorDash. It stores long-term preferences, in-session signals, and explicit conversational preferences. A tool layer plans task-specific queries, retrieves facts, ranks them, and injects relevant context into agent prompts."
key_takeaways: ["Memory separates useful agents from impressive demos.", "Task-aware retrieval matters more than raw similarity.", "Explicit preferences need immediate handling, not gradual inference.", "Grounding the agent in stored vocabulary reduces wasted searches."]
evidence_tier: "T2"
evidence_note: "Named DoorDash engineers describe first-hand production system and results."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected raw retrieval of similar memories to be enough. In practice, different tasks needed different memories, so they added intent resolution, query planning, ranking, and prompt injection."
---

## Context

DoorDash built a memory system for Ask DoorDash. It stores long-term preferences, in-session signals, and explicit conversational preferences. A tool layer plans task-specific queries, retrieves facts, ranks them, and injects relevant context into agent prompts.

## What went wrong

- **Agents started from zero each session and lacked user preferences and history.** — *Root cause:* No persistent, structured memory connected to agents.
- **Raw top-K retrieval returned memories that did not fit the current task.** — *Root cause:* Retrieval ignored task intent, recency needs, and memory type.
- **Pulling full order history or conversation payloads cost too much context.** — *Root cause:* Massive memory surfaces required full payloads before relevance was known.

## How they fixed it

- **Split memory into long-term, in-session, and conversational layers with different update cadences.** — Each layer matched a different timescale and source of truth. Trade-off: Requires separate generation, storage, and freshness rules for each layer.
- **Added a four-stage serving pipeline: intent resolution, query planning, retrieval and ranking, and prompt injection.** — Queries matched task needs and applied recency, category, and top-K filters. Trade-off: Adds planning complexity between storage and agent.
- **Injected a Memory Bank Index listing existing tokens per namespace once per session.** — Agent searched real stored vocabulary instead of guessing tokens. Trade-off: Consumes system prompt space.
- **Used parallel retrieval across partitions with over-fetching and deduplication.** — Prevented context starvation after strict filtering and allowed graceful degradation. Trade-off: Retrieves more candidates than the agent finally receives.

## Measured outcomes and stack

- **Grocery-agent checkout basket conversion vs sessions without memory**: ~24% higher relative rate *(first-hand)*
- **Open-ended restaurant-assistant query conversion vs sessions without memory**: ~15% higher relative rate *(first-hand)*
- **Intent misunderstanding vs sessions without memory**: ~33% less likely *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=Task-aware memory retrieval, Hybrid semantic and keyword search, Memory Bank Index | enterprise=Long-term memory platform, Agent memory storage service

## Playbook steps

- Define separate memory layers for durable preferences, current session signals, and explicit user statements.
- Generate long-term memory offline into versioned blocks with headers and evidence.
- Resolve task intent before retrieval and set freshness rules per signal type.
- Plan queries by modality, target namespace, and filter envelope.
- Retrieve in parallel, merge, deduplicate, and rank by relevance then recency.
- Inject a token index so the agent searches stored vocabulary, not guesses.
- **Trap / anti-pattern:** Do not retrieve top-K similar memories for every request regardless of task.
- **Trap / anti-pattern:** Do not let the agent guess stored tokens without a vocabulary index.
- **Trap / anti-pattern:** Do not pull full order history or conversation payloads before checking relevance.
- **Trap / anti-pattern:** Do not rely on semantic search alone for exact brand or category lookups.
- **Ask on scoping call:** Which preferences must persist across sessions, and which are session-only?
- **Ask on scoping call:** Which tasks need which memory blocks and freshness floors?
- **Ask on scoping call:** How will explicit user corrections override inferred preferences?
- **Ask on scoping call:** What evaluation will measure intent misunderstanding and conversion?

## Key takeaways

- Memory separates useful agents from impressive demos.

- Task-aware retrieval matters more than raw similarity.

- Explicit preferences need immediate handling, not gradual inference.

- Grounding the agent in stored vocabulary reduces wasted searches.

## Evidence

**T2** — Named DoorDash engineers describe first-hand production system and results.

## Source

[Zhucheng Zhan, Raghav Saboo, Heather Song, Fan Xia, Xiaochang Miao](https://careersatdoordash.com/blog/building-ask-doordash-part-two-intelligence/) · DoorDash · 2026-06-18
