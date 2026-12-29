---
id: "demo-is-not-production-vectors-hybrid-search-and-blast"
title: "Demo Is Not Production: Vectors, Hybrid Search, and Blast Radius"
author: "Ajay Nair"
organization: "Modern CTO"
date: "2026-09-14"
url: "https://exa.ai/library/podcast/xyywlf3g2kv/episode/876pqlmlh2l"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["hallucination-reliability", "enterprise-search-permissions", "latency-cost", "model-routing-cost", "data-quality-silos"]
software_types: ["rag-enterprise-search", "model-routing"]
platforms_used: ["elasticsearch", "anthropic-claude", "slack", "github", "kubernetes"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "Ajay Nair states that demos work easily but production adds blast radius from wrong actions. He argues vectors are necessary but not sufficient for retrieval. Production retrieval also needs hybrid search, scale, freshness, access control, and relevance tuning."
key_takeaways: ["Demo is not production because wrong actions carry larger risk.", "Vectors are necessary but not sufficient for production retrieval.", "Hybrid search, access control, freshness, and relevance tuning matter at scale.", "Use the dumbest, cheapest tool that passes tests."]
evidence_tier: "T3"
evidence_note: "Named podcast guest, GM of Elasticsearch and Platform at Elastic, speaking first-hand."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams assume a vector database plus a model makes a system AI-enabled. In production, retrieval fails without hybrid search, access control, freshness, and relevance tuning across multiple data sources."
---

## Context

Ajay Nair states that demos work easily but production adds blast radius from wrong actions. He argues vectors are necessary but not sufficient for retrieval. Production retrieval also needs hybrid search, scale, freshness, access control, and relevance tuning.



- **Other tools mentioned:** Elastic

## What went wrong

- **Demo success does not predict production safety.** — *Root cause:* A wrong action in production has a much larger blast radius than a wrong answer.
- **Vector-only retrieval is insufficient at scale.** — *Root cause:* Models need adjacent data, not only narrow vector matches, plus scale, freshness, access control, and relevance tuning.
- **Using a large model for simple classification is expensive.** — *Root cause:* High email volume made a capable model costly for a simple classification task.

## How to respond

- **Treat vectors as one part of a larger hybrid retrieval system.** — Hybrid search retrieves adjacent data that vector-only search misses. Trade-off: Requires tuning relevance and bridging vector and non-vector data.
- **Use the cheapest model that passes tests for a task.** — Classification with a lower-cost model reduced cost while still picking up the target pattern. Trade-off: Requires testing that the lower-cost model is smart enough for the task.
- **Avoid burning tokens when a simpler method works.** — Simpler methods reduce token cost for tasks that do not need a model. Trade-off: Requires choosing non-LLM methods where they fit.

## Measured outcomes and stack

- **Stack:** models=n/a | orchestration/RAG=Hybrid search, Vector retrieval | enterprise=n/a

## Playbook steps

- Test whether a simpler method works before using an LLM.
- Start with vector retrieval, then add hybrid search for adjacent data.
- Add access control, freshness, scale, and relevance tuning before production.
- Use the cheapest model that passes task tests.
- Check blast radius for wrong actions, not only wrong answers.
- **Trap / anti-pattern:** Treating a working demo as production-ready.
- **Trap / anti-pattern:** Treating vectors as a complete retrieval solution.
- **Trap / anti-pattern:** Using a large model for simple classification.
- **Trap / anti-pattern:** Cobbling scale, freshness, access control, and relevance separately.
- **Ask on scoping call:** What is the blast radius if the system takes a wrong action?
- **Ask on scoping call:** Which data sources must retrieval connect, and what access controls apply?
- **Ask on scoping call:** What freshness and scale does retrieval need?
- **Ask on scoping call:** Which tasks can use a cheaper model or a non-LLM method?

## Key takeaways

- Demo is not production because wrong actions carry larger risk.

- Vectors are necessary but not sufficient for production retrieval.

- Hybrid search, access control, freshness, and relevance tuning matter at scale.

- Use the dumbest, cheapest tool that passes tests.

## Evidence

**T3** — Named podcast guest, GM of Elasticsearch and Platform at Elastic, speaking first-hand.

## Source

[Ajay Nair](https://exa.ai/library/podcast/xyywlf3g2kv/episode/876pqlmlh2l) · Modern CTO · 2026-09-14
