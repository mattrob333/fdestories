---
id: "tabs-contract-intelligence-atomic-extraction-pipeline"
title: "Tabs Contract Intelligence: Atomic Extraction Pipeline and Human-in-the-Loop to Scale"
author: "Deepak Bharath"
organization: "Earley AI Podcast / exa.ai"
date: "2026-07-30"
url: "https://exa.ai/library/podcast/fxzyc8flxj0/episode/cpg24rdwynb"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["unstructured-documents", "hallucination-reliability", "evaluation-measurement", "legacy-integration"]
software_types: ["clm-contract-intelligence", "document-extraction-idp"]
platforms_used: ["openai", "anthropic-claude", "google-gemini", "netsuite", "hubspot", "quickbooks"]
engagement_phases: ["prototype-poc", "data-integration", "evaluation-hardening", "production-rollout"]
summary: "Tabs extracts structured revenue data from complex B2B contracts at scale. Early models gave poor extraction accuracy. The team broke extraction into atomic jobs, chunked contracts, labeled chunks, and kept a human in the loop. By the end of the year, 95% to 99% of contracts were expected to need no human involvement."
key_takeaways: ["Scale, not a single answer, is the hard part of contract intelligence.", "Atomic jobs and chunking made early models usable.", "Human review bridged the gap from 50% accuracy to high automation."]
evidence_tier: "T3"
evidence_note: "Named podcast guest, co-founder and CTO at Tabs, speaking first-hand about his company."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Executives expected contracts could be thrown into ChatGPT or Claude to get production outputs. Early extraction accuracy was only around 50% on the golden dataset, so scale required a decomposed pipeline and human review."
---

## Context

Tabs extracts structured revenue data from complex B2B contracts at scale. Early models gave poor extraction accuracy. The team broke extraction into atomic jobs, chunked contracts, labeled chunks, and kept a human in the loop. By the end of the year, 95% to 99% of contracts were expected to need no human involvement.



- **Other tools mentioned:** Tabs, Boomi

## What went wrong

- **Early extraction accuracy was not good enough to bet the company on.** — *Root cause:* Initial GPT models had smaller context windows and imperfect outputs.
- **Contracts contain complex and ambiguous jargon.** — *Root cause:* Legal language varies and requires structured, accountable extraction.
- **Legacy SaaS tools used manual entry and brittle connectors.** — *Root cause:* Rigid tools did not handle contract complexity and ambiguity.

## How to respond

- **Broke the pipeline into a series of atomic jobs.** — The approach carried through the lifespan of the system and allowed chunking and labeling before extraction. Trade-off: More pipeline stages to build and maintain.
- **Chunked contracts because early context windows were much smaller.** — Chunking fit model limits at the time and structured the next steps. Trade-off: Required labeling information types in each chunk.
- **Kept a human in the loop early on.** — Review compensated for imperfect early model outputs while the team learned how models worked for the use case. Trade-off: Human review limited automation at first.

## Measured outcomes and stack

- **Extraction accuracy on golden dataset in early days**: around 50% *(first-hand)*
- **Contracts with no human in the loop by end of year**: Human in the loop early on → 95% to 99% *(first-hand)*
- **Stack:** models=GPT, ChatGPT, Claude | orchestration/RAG=Chunking, Atomic extraction jobs, Chunk labeling | enterprise=Tabs billing and revenue platform

## Playbook steps

- Define a golden dataset before judging extraction quality.
- Chunk contracts to fit model context limits.
- Break extraction into atomic jobs.
- Label information types in each chunk.
- Keep a human in the loop until model and pipeline accuracy improve.
- Reassess automation rate as models improve.
- **Trap / anti-pattern:** Assuming a general chat tool can replace a production contract extraction pipeline.
- **Trap / anti-pattern:** Relying heavily on early GPT outputs despite small context windows and imperfect outputs.
- **Trap / anti-pattern:** Using manual entry and brittle connectors for complex contract data.
- **Ask on scoping call:** What extraction accuracy do you need on a golden dataset before removing human review?
- **Ask on scoping call:** How will you chunk contracts for current model context limits?
- **Ask on scoping call:** Which extraction steps can be atomic jobs?
- **Ask on scoping call:** What human review remains for ambiguous contract jargon?

## Key takeaways

- Scale, not a single answer, is the hard part of contract intelligence.

- Atomic jobs and chunking made early models usable.

- Human review bridged the gap from 50% accuracy to high automation.

## Evidence

**T3** — Named podcast guest, co-founder and CTO at Tabs, speaking first-hand about his company.

## Source

[Deepak Bharath](https://exa.ai/library/podcast/fxzyc8flxj0/episode/cpg24rdwynb) · Earley AI Podcast / exa.ai · 2026-07-30
