---
id: "unifi-cut-ai-agent-costs-95-by-consolidating-sub-agents"
title: "UniFi cut AI agent costs 95% by consolidating sub-agents and using prompt caching"
author: "Connor Heggie"
organization: "UniFi"
date: "2026-08-13"
url: "https://exa.ai/library/podcast/hyr9htrmv6x/episode/q5nr1vrkfjz"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["runaway-cost-loops", "latency-cost", "llm-as-judge-bias", "evaluation-measurement"]
software_types: ["agentic-workflow", "llm-caching", "llm-evaluation-harness"]
platforms_used: ["langsmith", "openai", "openai-gpt-4", "anthropic-claude", "langchain", "azure", "notion-ai"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "UniFi built web research agents for go-to-market search. The team replaced many expensive sub-agents with one smarter main agent. The team reached about a 95% cache hit rate and cut costs by 90 to 95% in two weeks before launch."
key_takeaways: ["Sub-agent count drives cost more than single-call price.", "Prompt caching needs application-level control of forks and response IDs.", "Judge models should be adversarial, not similar to the agent."]
evidence_tier: "T3"
evidence_note: "Named co-founder and CTO gives first-hand account on podcast."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected many sub-agents to work at scale. In reality, sub-agent calls cost too much and caused cache misses. A single main agent with controlled forking worked better."
---

## Context

UniFi built web research agents for go-to-market search. The team replaced many expensive sub-agents with one smarter main agent. The team reached about a 95% cache hit rate and cut costs by 90 to 95% in two weeks before launch.



- **Other tools mentioned:** Temporal, Responses API

## What went wrong

- **Many sub-agents made the system too expensive.** — *Root cause:* Each sub-agent call added cost across thousands of rows.
- **Forking too many sub-agents caused full cache misses.** — *Root cause:* Spinning up about twenty forks lost the cached context.
- **LLM-as-a-judge used the same model distribution as the agent.** — *Root cause:* Similar models produced mode collapse and groupthink-like agreement.

## How they fixed it

- **Move from many sub-agents to one smarter main agent.** — Fewer agent calls reduced cost before launch. Trade-off: Main agent must handle planning and tool use directly.
- **Use the Responses API and pass the previous response ID for fork sub-agents.** — Retained thinking trace and routing improved quality and cache reuse. Trade-off: Fork count must stay limited to preserve cache hits.
- **Use a different, adversarial model as judge.** — Different distribution reduced agreement bias. Trade-off: Judge selection requires testing against the agent model.

## Measured outcomes and stack

- **AI agent cost optimization**: 90-95% reduction *(first-hand)*
- **Prompt cache hit rate**: about 95% *(first-hand)*
- **Pipeline powered**: $900 million *(first-hand)*
- **Stack:** models=GPT-4.0, o1, GPT-5.5 | orchestration/RAG=LangSmith tracing, Temporal backend, OpenAI Responses API, Prompt caching | enterprise=n/a

## Playbook steps

- Consolidate sub-agents into one main agent where possible.
- Use Responses API and pass previous response ID for forks.
- Limit fork sub-agents to about ten to fifteen to protect cache.
- Track cache hit rate as a core cost metric.
- Pick a judge model from a different distribution than the agent.
- **Trap / anti-pattern:** Spinning up twenty fork sub-agents and losing the full context cache.
- **Trap / anti-pattern:** Using the same model family for agent and judge.
- **Trap / anti-pattern:** Assuming model providers will solve prompt caching for your traffic distribution.
- **Ask on scoping call:** How many sub-agent calls run per row or per task?
- **Ask on scoping call:** What cache hit rate do you need to stay inside plan limits?
- **Ask on scoping call:** Which model will judge outputs, and is it different from the agent model?

## Key takeaways

- Sub-agent count drives cost more than single-call price.

- Prompt caching needs application-level control of forks and response IDs.

- Judge models should be adversarial, not similar to the agent.

## Evidence

**T3** — Named co-founder and CTO gives first-hand account on podcast.

## Source

[Connor Heggie](https://exa.ai/library/podcast/hyr9htrmv6x/episode/q5nr1vrkfjz) · UniFi · 2026-08-13
