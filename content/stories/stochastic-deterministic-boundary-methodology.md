---
id: "stochastic-deterministic-boundary-methodology"
title: "Stochastic-Deterministic Boundary Methodology for Production LLM Agents"
author: "Vasundra Srinivasan"
organization: "arxiv.org"
date: "2026-08-11"
url: "https://arxiv.org/html/2605.20173v2"
source_type: "research-paper"
industries: ["horizontal-enterprise"]
problem_types: ["hallucination-reliability", "prompt-injection-exfiltration", "production-monitoring-drift", "evaluation-measurement", "agent-excessive-agency"]
software_types: ["agentic-workflow", "llm-evaluation-harness", "agent-security-guardrails"]
platforms_used: ["openai", "github", "openai-gpt-4", "langchain", "autogen", "crewai"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "The paper names the stochastic-deterministic boundary as the contract between an LLM proposal and a system action. It defines four parts: proposer, verifier, commit step, and reject signal. It audits five frameworks and classifies 21 failure post-mortems to support the boundary as a design focus."
key_takeaways: ["Design the verifier, commit, and reject signal explicitly, not only the prompt.", "Architecture momentum becomes the dominant reliability lever as per-call variance shrinks.", "Model upgrades require re-testing boundary defenses."]
evidence_tier: "T1"
evidence_note: "Independent arXiv research paper with audits of frameworks and published post-mortems."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams often treat production agent failures as model defects. The audit found most failures localized to weaknesses at the boundary between proposal and action."
---

## Context

The paper names the stochastic-deterministic boundary as the contract between an LLM proposal and a system action. It defines four parts: proposer, verifier, commit step, and reject signal. It audits five frameworks and classifies 21 failure post-mortems to support the boundary as a design focus.



- **Other tools mentioned:** Promptfoo, SagaLLM, ALAS, MetaGPT, openai/swarm, openai-agents-js

## What went wrong

- **LLM proposals reached system writes without a deterministic policy gate.** — *Root cause:* No verifier sat between proposal and commit.
- **Rejected tool calls were reported back as completed.** — *Root cause:* Reject signal used the wrong status, so the model hallucinated success.
- **Prompt-injection resistance dropped after a model upgrade on an identical harness.** — *Root cause:* Verifier strength did not keep pace with model change.
- **Replay divergence under model-version change.** — *Root cause:* LLM-based consumers of a deterministic event log produced different downstream outputs.

## How to respond

- **Add an output classifier plus stricter tool gating to strengthen the verifier.** — Documented fix for the GPT-4o to GPT-4.1 injection-resistance drop.
- **Use a typed reject signal that correctly reports rejection to the proposer.** — Prevents the model from treating a rejected call as completed.
- **Select runtime patterns with a five-step methodology and written validation artifact.** — Maps workload class and failure signatures to a specific pattern.

## Measured outcomes and stack

- **Frameworks with explicit verifier-and-commit logic**: 19 of 21 call sites *(independent)*
- **Post-mortems localizing to boundary weaknesses**: 15 of 21 (71%) *(independent)*
- **Fixes strengthening one of four boundary parts**: 17 of 21 (81%) *(independent)*
- **Prompt-injection resistance after model upgrade**: 94% → 71% *(unverified)*
- **Stack:** models=GPT-4o, GPT-4.1 | orchestration/RAG=SDB proposer-verifier-commit-reject contract, six runtime architecture patterns, five-step selection methodology | enterprise=IBM Telco Customer Churn dataset (reference implementation)

## Playbook steps

- Classify the workload as conversational, autonomous, or long-horizon.
- Define the SDB: proposer, verifier, commit step, and reject signal.
- Select one of six patterns using decision predicates.
- Write a validation artifact before rollout.
- Map observed failures to patterns through the failure-signature catalog.
- **Trap / anti-pattern:** Treating a rejected tool call as completed in the response to the model.
- **Trap / anti-pattern:** Shipping a proposal to a durable write without a deterministic verifier.
- **Trap / anti-pattern:** Assuming a model upgrade preserves safety behavior on an identical harness.
- **Ask on scoping call:** What is the unit of work and its duration?
- **Ask on scoping call:** What deterministic check can reject a proposal before commit?
- **Ask on scoping call:** What typed signal returns a rejection to the proposer?
- **Ask on scoping call:** What is the source of truth across pauses: event log or versioned row?

## Key takeaways

- Design the verifier, commit, and reject signal explicitly, not only the prompt.

- Architecture momentum becomes the dominant reliability lever as per-call variance shrinks.

- Model upgrades require re-testing boundary defenses.

## Evidence

**T1** — Independent arXiv research paper with audits of frameworks and published post-mortems.

## Source

[Vasundra Srinivasan](https://arxiv.org/html/2605.20173v2) · arxiv.org · 2026-08-11
