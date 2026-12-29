---
id: "stripe-security-agents-threat-modeling-and-routing"
title: "Stripe Security Agents: Threat Modeling and Routing in Production"
author: "Jeffrey Zhang, Siddh Shah"
organization: "Stripe via TalksIntel AI"
date: "2026-04-27"
url: "https://talksintel.ai/cybersecurity/conferences/unprompted-2026/ai-security-agents-production-stripe-guardrails-playbook/"
source_type: "interview-podcast"
industries: ["financial-services"]
problem_types: ["hallucination-reliability", "evaluation-measurement", "latency-cost", "agent-excessive-agency", "unstructured-documents"]
software_types: ["agentic-workflow", "llm-evaluation-harness", "agent-security-guardrails"]
platforms_used: ["slack", "stripe"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "Stripe shipped a threat modeling agent and a security routing agent. The threat modeling agent runs input, parallel specialist, and output layers in sequence. The routing agent uses only two research tools after iterative trimming. Human-authored golden cases and LLM-as-judge scoring guide evaluation."
key_takeaways: ["Build evaluation before prompt tuning to catch isolated-looking regressions.", "Match orchestration structure to task structure.", "Treat explicit unknown status as a safety feature.", "Keep humans in the loop for threat confirmation."]
evidence_tier: "T2"
evidence_note: "Named Stripe speakers describe first-hand production systems."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected open-ended orchestration and prompt evolution to improve results. Instead, the orchestrator skipped required specialists and AlphaEvolve made no meaningful gains on open-ended prompts."
---

## Context

Stripe shipped a threat modeling agent and a security routing agent. The threat modeling agent runs input, parallel specialist, and output layers in sequence. The routing agent uses only two research tools after iterative trimming. Human-authored golden cases and LLM-as-judge scoring guide evaluation.



- **Other tools mentioned:** Google Docs, AlphaEvolve, MITRE framework

## What went wrong

- **Routing agent hallucinated on internal tooling and terminology.** — *Root cause:* Single LLM call had no tools and only team descriptions in the prompt.
- **Routing agent took around 10 minutes after research tools were added.** — *Root cause:* Excess tools increased runtime without proportional accuracy gain.
- **Orchestrator skipped relevant specialized agents.** — *Root cause:* Open-ended orchestration gave the orchestrator too much agency.
- **Deterministic and keyword matching failed for threat categories.** — *Root cause:* Agent identified correct risks but used different category labels across runs.
- **Agent hallucinated encryption and rotation details on vague tickets.** — *Root cause:* Agent filled missing information instead of flagging gaps.

## How they fixed it

- **Removed routing tools one by one and re-checked accuracy against a baseline question set.** — Two tools remained and runtime fell while accuracy held. Trade-off: Required repeated evaluation for each removal.
- **Used sequential ordering for threat modeling instead of open-ended orchestration.** — Required specialists ran in a predictable order. Trade-off: Less flexible routing between specialists.
- **Built LLM-as-judge scoring against human-authored golden test cases.** — Semantic comparison handled label variation and caught regressions. Trade-off: Required security engineers to author golden cases from past reviews.
- **Ran the threat modeling agent in shadow mode on a narrow subcategory until accuracy hit 80%.** — Human confirmation before action allowed a lower threshold than direct sending. Trade-off: Slower initial rollout.
- **Taught the agent to mark missing information as unknown and pass incomplete tickets to a conversational agent.** — Reduced invented details on vague tickets. Trade-off: More handoffs for incomplete inputs.

## Measured outcomes and stack

- **Routing agent runtime**: ~10 minutes → ~30 seconds *(first-hand)*
- **Threat modeling shadow-mode accuracy threshold**: 80% *(first-hand)*
- **Accuracy after adding authorization and SSO domains**: +10% *(first-hand)*
- **Accuracy after benchmarking on duplicated test cases**: +10% *(first-hand)*
- **Accuracy impact of JSON formatting instruction**: -10% *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=sequential modular agents, parallel specialized security agents, LLM-as-judge evaluation | enterprise=Google Docs, Slack, internal threat tracking tool

## Playbook steps

- Define a narrow review subcategory with consistent risk patterns.
- Build a human-authored golden test set before tuning prompts.
- Use sequential orchestration when required specialists must all run.
- Trim agent tools one at a time against a fixed accuracy baseline.
- Run in shadow mode until the agreed accuracy threshold is met.
- Keep human confirmation before threats reach engineering teams.
- **Trap / anti-pattern:** Giving an orchestrator open-ended agency over required specialists.
- **Trap / anti-pattern:** Adding research tools without measuring runtime and accuracy tradeoffs.
- **Trap / anti-pattern:** Using deterministic or keyword matching for variable category labels.
- **Trap / anti-pattern:** Letting output format instructions override security reasoning.
- **Trap / anti-pattern:** Applying evolutionary prompt optimization to open-ended language prompts.
- **Ask on scoping call:** Which review subcategory has consistent risk patterns for a first rollout?
- **Ask on scoping call:** Who will author golden cases from past reviews?
- **Ask on scoping call:** What accuracy threshold is acceptable with human confirmation?
- **Ask on scoping call:** Which two or fewer tools are required for routing accuracy?
- **Ask on scoping call:** What should the agent do when ticket information is missing?

## Key takeaways

- Build evaluation before prompt tuning to catch isolated-looking regressions.

- Match orchestration structure to task structure.

- Treat explicit unknown status as a safety feature.

- Keep humans in the loop for threat confirmation.

## Evidence

**T2** — Named Stripe speakers describe first-hand production systems.

## Source

[Jeffrey Zhang, Siddh Shah](https://talksintel.ai/cybersecurity/conferences/unprompted-2026/ai-security-agents-production-stripe-guardrails-playbook/) · Stripe via TalksIntel AI · 2026-04-27
