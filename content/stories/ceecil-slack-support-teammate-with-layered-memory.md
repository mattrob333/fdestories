---
id: "ceecil-slack-support-teammate-with-layered-memory"
title: "CEEcil: Slack support teammate with layered memory and cost-tiered routing"
author: "Jonathan Devlin"
organization: "Independent Engineering"
date: "2026-08-28"
url: "https://www.coinbase.com/blog/ceecil-engineering-a-support-teammate-with-human-memory"
source_type: "engineering-blog"
industries: ["financial-services"]
problem_types: ["data-quality-silos", "latency-cost", "production-monitoring-drift", "hallucination-reliability", "agent-excessive-agency"]
software_types: ["copilot-assistant", "agentic-workflow", "llm-evaluation-harness", "model-routing"]
platforms_used: ["slack", "git", "mcp", "postgres"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "Coinbase built CEEcil as a Slack-mentionable support system for its engineering org. It uses long-term memory, recent context, and live lookup in that order. A cost-ordered routing ladder sends simple requests to APIs or retrieval before it uses a full agent runtime."
key_takeaways: ["Use long-term memory first, recent context second, live lookup last.", "Deterministic paths prevent hallucinated facts on cheap requests.", "Presence behaviors build trust but need rate limits and kill switches.", "Audit routing, latency, cost, and tool use to tune against real traffic."]
evidence_tier: "T2"
evidence_note: "Named Coinbase author describes first-hand system design."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected a 24/7 pager rotation to preserve incident history. History still left when people went offline, left, or changed teams, so on-call engineers lost context."
---

## Context

Coinbase built CEEcil as a Slack-mentionable support system for its engineering org. It uses long-term memory, recent context, and live lookup in that order. A cost-ordered routing ladder sends simple requests to APIs or retrieval before it uses a full agent runtime.



- **Other tools mentioned:** Go service, agent runtime

## What went wrong

- **Incident history was scattered across time zones and people.** — *Root cause:* History sat with individuals who could be offline for hours.
- **Agents treated each interaction as a blank slate.** — *Root cause:* Useful memory lasted roughly one conversation.
- **Models invent facts when given free rein.** — *Root cause:* Cheap paths asked a model for facts instead of using APIs or retrieved pages.
- **Knowledge base answers could be stale.** — *Root cause:* Compiled corpus did not refresh like operational context.

## How they fixed it

- **Route requests through a cost-ordered ladder: API lookup, then retrieval, then full agent runtime.** — Deterministic paths return the same answer and cost tracks question difficulty. Trade-off: More moving parts and self-maintained routing logic.
- **Split system into a Go service body and an agent runtime brain.** — Go owns ingest, routing, memory, corpus, workers, state, kill switches, and posting. Trade-off: Brain cannot publish directly to Slack.
- **Add short-term observation workers that read scoped, opt-in Slack channels every few minutes.** — Nightly dreaming consolidation distills windows into durable per-channel summaries. Trade-off: Raw observations are short-lived and noisy.
- **Show last-updated dates when quoting knowledge pages and keep corpus in git.** — Readers can judge freshness and pages stay reviewable by commit and roll-backable. Trade-off: Staleness appears as visible PR debt.
- **Add kill switches, spend caps, audit metadata, and human-only merges.** — Ops can disable agent, workers, or write actions without a redeploy. Trade-off: Proactive behavior stays rate-limited and scoped to approved channels.

## Measured outcomes and stack

- **Stack:** models=n/a | orchestration/RAG=cost-ordered routing ladder, intent classification, knowledge base retrieval, three-layer memory: long-term, short-term observation, live lookup | enterprise=Slack, paging API, git-hosted knowledge corpus

## Playbook steps

- Define teammate behavior: fast direct answers with sources, carry context, say no when the ask is wrong.
- Build a cost-ordered ladder and use a small model only to classify the route.
- Separate deterministic Go service from agent runtime; let only Go post to Slack.
- Collect short-term observations from scoped opt-in channels on a minutes cadence.
- Run nightly dreaming consolidation into durable per-channel summaries.
- Ground wiki answers in retrieved pages and surface page last-updated dates.
- **Trap / anti-pattern:** Routing every request through a large language model.
- **Trap / anti-pattern:** Letting the model invent on-call names or unretrieved owners and channel names.
- **Trap / anti-pattern:** Treating every interaction as a blank slate.
- **Trap / anti-pattern:** Hiding knowledge page staleness behind timeless-sounding answers.
- **Trap / anti-pattern:** Allowing the agent to merge its own pull requests.
- **Ask on scoping call:** Which Slack channels are scoped and opt-in for observation?
- **Ask on scoping call:** Which requests can resolve by API lookup without a model?
- **Ask on scoping call:** How fresh must the knowledge corpus be, and who owns updates?
- **Ask on scoping call:** What spend caps apply per invocation, per thread, and in aggregate?
- **Ask on scoping call:** Which actions require human merge or approval?

## Key takeaways

- Use long-term memory first, recent context second, live lookup last.

- Deterministic paths prevent hallucinated facts on cheap requests.

- Presence behaviors build trust but need rate limits and kill switches.

- Audit routing, latency, cost, and tool use to tune against real traffic.

## Evidence

**T2** — Named Coinbase author describes first-hand system design.

## Source

[Jonathan Devlin](https://www.coinbase.com/blog/ceecil-engineering-a-support-teammate-with-human-memory) · Independent Engineering · 2026-08-28
