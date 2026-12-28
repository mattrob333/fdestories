---
id: "servicenow-case-resolution-agents"
title: "Eight versions of a ServiceNow agent"
author: "Dhaval Bhimani"
organization: "Crest Data"
date: "2026-08-25"
url: "https://www.crestdata.ai/blogs/how-ai-agents-work-on-servicenow/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["workflow-orchestration", "evaluation-measurement", "security-compliance-rbac", "hallucination-reliability", "latency-cost"]
software_types: ["itsm-case-resolution", "agentic-workflow", "customer-support-automation"]
platforms_used: ["servicenow"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "Crest Data describes successive changes to a service management workflow. A single rule for all requests left little room for uncertainty and exceptions."
key_takeaways: ["Use confidence thresholds and give exceptions to a named service team.", "Review the tickets that cross each threshold after a release."]
evidence_tier: "T2"
evidence_note: "Crest Data describes its own eight iterations. The thresholds reflect the types of tickets the team encountered."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The first design relied on a single agent to assess its own research. It defended its answers even when they were wrong."
---

## Context

Crest Data's three-part engineering series (Part I, 2026-08-25, Dhaval Bhimani) describes a real production case-resolution agent on the ServiceNow Now Platform: auto-categorize, research in a loop with scoring, critique, then propose or hand off. It is unusually candid about withdrawn versions and about governance gaps (Part II promises a pre-deployment gate because agents often ship through a side door without change control).

## What went wrong

- **Self-judging generators.** A single agent doing research, evaluation, decision and action defended its own answers; no self-doubt meant bad autonomous answers.
- **Unbounded research loops.** Without loop gates and terminal conditions, the agent kept searching for certainty that was not coming, burning time and tokens.
- **Trust dial set by enthusiasm.** Autonomous vs supervised vs copilot mode should depend on evidence, not excitement — and one bad autonomous answer costs more than a hundred good ones earn.
- **Implicit context.** Early handoffs carried hidden assumptions; memory did not persist between agent calls, so anything not in the structured handoff was lost.

## How they fixed it

- **Team, not genius.** Orchestrator owns the case and delegates; explore searches/scores evidence; critique verifies citations and assigns confidence; specialists carry domain knowledge; remediation is gated hardest.
- **Double gate on action.** Remediation executes only in autonomous mode AND above the confidence threshold; otherwise it recommends.
- **Four-dimension confidence gates.** Evidence strength, symptom/environment fit, safety/reversibility, uncertainty — all must pass.
- **Explicit structured handoffs (JSON).** 'If it's not in the handoff, the next agent doesn't know it.' Visible, inspectable, deliberate.
- **Escalation as a first-class terminal state.** Hand off with everything learned attached, so the human starts from findings, not zero.

## Playbook steps

1. Design the terminal conditions first: 'how does this run end?' is the first design question, not the last.
2. Separate generation from critique in the architecture; never let the producing agent judge itself.
3. Make confidence numeric and gated across evidence, fit, safety and uncertainty; route any gate failure to a human with context.
4. Cap research iterations (three in this build) and route likely-human cases early instead of after wasted loops.
5. Put agents through the same change control as scripts — Part II of the series argues for a pre-deployment governance gate.

## Key takeaways

- 'A business rule executes. An agent decides.' — everything about building, reviewing and trusting ServiceNow workflow changes at that line; rules break reproducibly, agents reason (and sometimes decline to resolve).
- 'The instructions are the program.' Structured steps, loop gates and terminal conditions are engineering, not prose. An agent without loop gates 'will happily keep researching forever, burning time and tokens in pursuit of a certainty that isn't coming.'
- Separate the generator from the judge: 'An agent that generates a solution is a terrible judge of that solution. The same reasoning that produced the answer will defend it.'
- Confidence must be a number with a gate: evidence strength, fit, safety and uncertainty — all must pass; one failure routes to a human with research attached. 'Knowing when not to answer is the feature, not the fallback.'
- Eight versions: v1 script-executor withdrawn; v2 added tools but 'no capacity for self-doubt... a liability in production'; trust arrived with evidence scoring, then multi-agent separation, then procedural memory and smarter routing.

## Evidence

**T2** — Crest Data describes its own eight iterations. The thresholds reflect the types of tickets the team encountered.

## Source

[Dhaval Bhimani](https://www.crestdata.ai/blogs/how-ai-agents-work-on-servicenow/) · Crest Data · 2026-08-25
