---
id: "agentic-ai-development-pre-compile-company-knowledge"
title: "Agentic AI Development: Pre-Compile Company Knowledge Before Agents Answer"
author: "Alex Patterson"
organization: "ex a.ai / Overcommitted"
date: "2026-11-18"
url: "https://exa.ai/library/podcast/ps47sh2g811/episode/z9j832v0sxy"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["data-quality-silos", "unstructured-documents", "evaluation-measurement", "production-monitoring-drift", "stakeholder-alignment"]
software_types: ["rag-enterprise-search", "agentic-workflow", "llm-evaluation-harness"]
platforms_used: ["mcp", "slack", "anthropic-claude", "github", "google-gemini"]
engagement_phases: ["discovery-scoping", "data-integration", "evaluation-hardening", "production-rollout"]
summary: "Alex Patterson argues agents should not settle company policy disputes while answering a customer. He describes pre-compiling company knowledge into structured knowledge bases before an agent answers. He also describes using MCP servers to connect agents to live systems such as support tickets."
key_takeaways: ["Pre-compile and structure knowledge before the agent answers.", "Agents handle structured content better than raw unstructured input.", "Separate knowledge bases by subject reduce cost and improve context.", "Use MCP to tie the agent to live ticket and system data.", "Sync data continuously and keep a human in the loop for conflicts."]
evidence_tier: "T3"
evidence_note: "Named podcast guest, senior solutions architect at Sanity, speaking first-hand about Sanity work."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expect knowledge bases to stay updated on their own. In practice, scraped or static context goes stale and creates conflicts, so a human must review updates."
---

## Context

Alex Patterson argues agents should not settle company policy disputes while answering a customer. He describes pre-compiling company knowledge into structured knowledge bases before an agent answers. He also describes using MCP servers to connect agents to live systems such as support tickets.



- **Other tools mentioned:** Sanity

## What went wrong

- **Agent had to resolve company policy disputes in the middle of answering a customer.** — *Root cause:* Company knowledge was not compiled and structured before the agent answered.
- **Scraped context became stale and relied on outdated information.** — *Root cause:* Knowledge base was not continuously fetched and checked for conflicts.
- **One large knowledge base or skill became expensive to process.** — *Root cause:* Too much unstructured context was loaded in multiple rounds of calls.

## How to respond

- **Pre-compile company knowledge into structured knowledge bases before the agent answers.** — Agents performed better with structured content than with raw unstructured input. Trade-off: Requires upfront curation and maintenance of the knowledge base.
- **Split knowledge into separate bases, such as support and products, and let the agent query both.** — The agent found answers in the correct context when a support ticket referenced product data. Trade-off: Requires clear separation of subjects and routing between bases.
- **Use MCP to connect the agent to live systems and to a sync process that fetches new data.** — The agent could see current ticket state and the human could review conflicts pinged on Slack. Trade-off: Adds a secondary fetch and conflict-review step.
- **Keep a human in the loop to correct models and clean data for the model.** — Cleaner, corrected data improved what the model returned. Trade-off: Human review adds latency and cost.

## Measured outcomes and stack

- **Stack:** models=n/a | orchestration/RAG=MCP servers, Structured knowledge bases | enterprise=Support ticket systems, Slack

## Playbook steps

- Compile company policy and domain knowledge before the agent answers.
- Structure the knowledge base output instead of feeding raw unstructured text.
- Split knowledge by subject, such as support and products.
- Connect the agent to live systems through MCP.
- Sync the knowledge base continuously and fetch new data.
- Ping a human on Slack when conflicts appear and let them review and fix.
- **Trap / anti-pattern:** Letting an agent settle a company policy dispute during a customer answer.
- **Trap / anti-pattern:** Scraping a source once and relying on stale context.
- **Trap / anti-pattern:** Building one massive knowledge base or skill that handles everything.
- **Trap / anti-pattern:** Assuming a knowledge base stays updated without sync and human review.
- **Ask on scoping call:** Which company knowledge must be compiled before the agent answers?
- **Ask on scoping call:** Should knowledge be split by subject, such as support and products?
- **Ask on scoping call:** Which live systems must the agent query through MCP?
- **Ask on scoping call:** Who reviews conflicts when synced data changes?
- **Ask on scoping call:** How will data be cleaned and corrected for the model?

## Key takeaways

- Pre-compile and structure knowledge before the agent answers.

- Agents handle structured content better than raw unstructured input.

- Separate knowledge bases by subject reduce cost and improve context.

- Use MCP to tie the agent to live ticket and system data.

- Sync data continuously and keep a human in the loop for conflicts.

## Evidence

**T3** — Named podcast guest, senior solutions architect at Sanity, speaking first-hand about Sanity work.

## Source

[Alex Patterson](https://exa.ai/library/podcast/ps47sh2g811/episode/z9j832v0sxy) · ex a.ai / Overcommitted · 2026-11-18
