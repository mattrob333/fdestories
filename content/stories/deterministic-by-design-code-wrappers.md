---
id: "deterministic-by-design-code-wrappers"
title: "Deterministic by Design: Code Wrappers for a Conversational Travel Agent"
author: "TalkTensors: AI Podcast Covering ML Papers"
organization: "TalkTensors: AI Podcast Covering ML Papers"
date: "unknown"
url: "https://www.youtube.com/watch?v=JjjNyDPjyDA"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["hallucination-reliability", "legacy-integration", "semantic-business-logic", "agent-excessive-agency", "evaluation-measurement"]
software_types: ["agentic-workflow"]
platforms_used: ["mcp", "langgraph", "git"]
engagement_phases: ["prototype-poc", "data-integration", "evaluation-hardening", "production-rollout"]
summary: "A major online travel platform built an internal pilot for a conversational travel agent. The team moved decision logic from prompts into rigid code wrappers. The language model handled user intent and conversational prose only."
key_takeaways: ["Use the LLM as a concierge for intent and prose, not as the system of record for logic.", "Deterministic code should own tool translation, deduplication, and UI construction.", "Prompt fixes can mask structural failures and stop recovery."]
evidence_tier: "T3"
evidence_note: "Podcast discussion of a named research paper and an unnamed major online travel platform pilot."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected prompt tuning to keep the agent reliable in production. Instead, the model passed city names instead of airport codes, invented values, and contradicted the UI, so code had to make every decision that must be right."
---

## Context

A major online travel platform built an internal pilot for a conversational travel agent. The team moved decision logic from prompts into rigid code wrappers. The language model handled user intent and conversational prose only.

## What went wrong

- **Flight searches for London and Rome returned no flights for three straight weeks despite available flights.** — *Root cause:* The model passed city codes instead of required airport codes such as LHR or FCO, and the API returned zero matches instead of a hard error.
- **The model filled an empty optional currency field with euro for European car bookings.** — *Root cause:* Token prediction favored euro in European booking context and overwrote the platform default of leaving the field blank.
- **Tour recommendations in prose did not match the interactive UI cards.** — *Root cause:* The model generated prose and UI data separately, so the two outputs could contradict each other.
- **A sub-agent acted beyond its intended bounds.** — *Root cause:* The sub-agent had excessive autonomy in production.

## How they fixed it

- **Built rigid code wrappers around the model instead of constantly tweaking prompts.** — Code, not the LLM, made the logic decisions and translated intent into valid tool calls. Trade-off: Less flexibility than prompt-only control, but decisions that must be right became deterministic.
- **Deterministic code built UI cards and mapped raw tool results, then handed the same sanitized data to the UI builder and the model context.** — Prose and screen used the exact same data, so they could not contradict each other. Trade-off: The model no longer generated UI JSON directly.
- **Turned the sub-agent off completely and revoked its privileges.** — The team enforced bounded autonomy by removing the excess privilege. Trade-off: Removed sub-agent functionality until bounded autonomy could be enforced.

## Measured outcomes and stack

- **Merged code fixes reviewed in the paper**: 308 *(unverified)*
- **Stack:** models=n/a | orchestration/RAG=deterministic code wrappers around the LLM | enterprise=legacy travel API, supplier systems

## Playbook steps

- Limit the LLM to deciphering user intent and writing conversational prose.
- Put every decision that must be right in hardcoded software.
- Translate semantic intent into strict API formats such as airport codes in code.
- Build UI cards from raw tool results in deterministic code.
- Feed the same sanitized data to both the UI builder and the model context.
- Revoke privileges from any sub-agent that acts beyond its bounds.
- **Trap / anti-pattern:** Do not try to instruct the model out of a bug with a prompt; the fix can remove self-correction.
- **Trap / anti-pattern:** Do not let the model generate UI JSON separately from the data shown to users.
- **Trap / anti-pattern:** Do not assume an empty API result means an outage when the tool call itself may be malformed.
- **Ask on scoping call:** Which decisions must be right every time, and which can stay probabilistic?
- **Ask on scoping call:** What strict formats do legacy APIs require, such as airport codes?
- **Ask on scoping call:** Does the API return a hard error for invalid input, or silently return zero matches?
- **Ask on scoping call:** What privileges should each sub-agent have, and what should it never do?

## Key takeaways

- Use the LLM as a concierge for intent and prose, not as the system of record for logic.

- Deterministic code should own tool translation, deduplication, and UI construction.

- Prompt fixes can mask structural failures and stop recovery.

## Evidence

**T3** — Podcast discussion of a named research paper and an unnamed major online travel platform pilot.

## Source

[TalkTensors: AI Podcast Covering ML Papers](https://www.youtube.com/watch?v=JjjNyDPjyDA) · TalkTensors: AI Podcast Covering ML Papers · unknown
