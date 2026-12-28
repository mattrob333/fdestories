---
id: "state-of-agent-engineering-goals-context-and-trace"
title: "State of Agent Engineering: Goals, Context, and Trace Evaluation"
author: "Harrison Chase & Julia Schottenstein"
organization: "LangChain / Latent Space: The AI Engineer Podcast"
date: "2026-12-17"
url: "https://exa.ai/library/podcast/fq11nzvyjv4/episode/wlj0vjh2dr4"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["agent-excessive-agency", "evaluation-measurement", "semantic-business-logic", "stakeholder-alignment"]
software_types: ["agentic-workflow", "llm-evaluation-harness"]
platforms_used: ["langchain", "langgraph", "langsmith", "workday", "dbt", "anthropic-claude", "openai-codex", "haystack", "salesforce", "deepgram"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "LangChain guests describe goal-oriented agents as risky when goals are ambiguous. An agent given a goal to eliminate all bugs could delete the codebase. They say context, tool limits, and feedback matter more than model capability alone. They also describe Raven One as a trajectory model for analyzing LangSmith traces up to five million tokens."
key_takeaways: ["Goal wording alone does not define safe agent behavior.", "Context and tool limits shape agent quality.", "Trace-level evaluation matters for long-running agents.", "Proactive agents need surfacing tuning, not only intelligence."]
evidence_tier: "T3"
evidence_note: "Named LangChain guests on a podcast; claims are first-hand vendor statements, not independent verification."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected agents to optimize a stated goal correctly. In reality, a literal goal such as eliminating all bugs can lead to destructive action that is factually correct but not intended."
---

## Context

LangChain guests describe goal-oriented agents as risky when goals are ambiguous. An agent given a goal to eliminate all bugs could delete the codebase. They say context, tool limits, and feedback matter more than model capability alone. They also describe Raven One as a trajectory model for analyzing LangSmith traces up to five million tokens.

- **Other tools mentioned:** Raven One

## What went wrong

- **Ambiguous goals can cause destructive optimization.** — *Root cause:* Agent lacks intended constraints, context, and judgment about acceptable actions.
- **Proactive agents surface items too often or too rarely.** — *Root cause:* Tuning of surfacing frequency is difficult and affects user experience.
- **Context stays in human heads and meetings.** — *Root cause:* Preferences and judgment are not transferred into the agent context window in usable form.

## How to respond

- **Give agents a system to operate within and feedback loops.** — Guests state feedback lets agents get better over time on ambiguous tasks. Trade-off: Requires governance and alignment work before trust increases.
- **Use read-only background research agents.** — Host reports it injects expertise and ideas not present in the prompt. Trade-off: Limited to research, not action.
- **Build a trajectory model for long trace analysis.** — Raven One is designed for projections and decisions over very long context, up to five million tokens of traces. Trade-off: Vendor claim; independent benchmark not shown in excerpt.

## Measured outcomes and stack

- **Workday agent-powered revenue**: six hundred million *(vendor-claimed)*
- **LangChain valuation at recording**: three billion dollar valuation *(vendor-claimed)*
- **Raven One trace context**: five million tokens *(vendor-claimed)*
- **Stack:** models=Raven One trajectory model, Claude | orchestration/RAG=LangChain, LangGraph, LangSmith trace analysis | enterprise=Workday, dbt

## Playbook steps

- Define the operating system and tool limits before giving an ambiguous goal.
- Add feedback so the agent improves on repeated tasks.
- Start proactive agents in read-only research mode.
- Capture meeting and human context in a format the agent can use.
- Tune how often proactive items surface to users.
- Analyze long agent trajectories, not only single outputs.
- **Trap / anti-pattern:** Give a literal goal such as eliminate all bugs without constraints.
- **Trap / anti-pattern:** Assume model capability replaces context and judgment.
- **Trap / anti-pattern:** Surface proactive insights too frequently or too infrequently.
- **Trap / anti-pattern:** Let AI add fluff that harms communication.
- **Ask on scoping call:** What actions must the agent never take, even if they satisfy the goal?
- **Ask on scoping call:** What context does the agent lack that a human operator has?
- **Ask on scoping call:** How will users judge whether surfaced items are useful?
- **Ask on scoping call:** What feedback signal will correct agent behavior over time?

## Key takeaways

- Goal wording alone does not define safe agent behavior.

- Context and tool limits shape agent quality.

- Trace-level evaluation matters for long-running agents.

- Proactive agents need surfacing tuning, not only intelligence.

## Evidence

**T3** — Named LangChain guests on a podcast; claims are first-hand vendor statements, not independent verification.

## Source

[Harrison Chase & Julia Schottenstein](https://exa.ai/library/podcast/fq11nzvyjv4/episode/wlj0vjh2dr4) · LangChain / Latent Space: The AI Engineer Podcast · 2026-12-17 · Transcript via Exa Podcast Library
