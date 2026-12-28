---
id: "braintrust-five-lessons-evals"
title: "How Braintrust teams narrow a failed model evaluation"
author: "Ankur Goyal"
organization: "Braintrust"
date: "2025-07-17"
url: "https://www.braintrust.dev/blog/five-lessons-evals"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "production-monitoring-drift", "latency-cost", "hallucination-reliability"]
software_types: ["llm-evaluation-harness", "agentic-workflow"]
platforms_used: ["braintrust"]
engagement_phases: ["evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "Braintrust describes patterns it saw in customer evaluations. Changing a prompt cannot repair a case where the model never received the necessary context."
key_takeaways: ["Inspect the retrieved evidence for failed cases before changing instructions.", "Replay a failure with the missing evidence supplied."]
evidence_tier: "T2"
evidence_note: "Braintrust observed its own customers. Teams that use an evaluation platform may already test more often than others."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Braintrust runs the eval and observability platform its customers use, so the post reports patterns from usage data: on an average day customers run ≈13 evals per org, and the most advanced teams push 3,000+ evals daily while spending hours in trace logs. The five lessons are framed as diagnostics for whether an eval loop is actually adding value.

## What went wrong

- **Evals as regression tests only.** If evals only catch breaks, they miss the opportunity to validate new features pre-ship and to ship new models quickly.
- **Synthetic-only datasets.** Real users do something unanticipated; synthetic datasets alone do not cut it.
- **Generic metrics.** Ready-made scorers ship someone else's requirements, not the team's.
- **Prompt tunnel vision.** Agents spend far more tokens on tool calls and outputs than on the system prompt, so prompt tweaks underperform context fixes.
- **Roadmap brittleness.** New models change what is possible; teams without ready evals cannot move.

## How to respond

1. **Speak for themselves.** Rapid model adoption (Notion ships every major model release the next day, per the post); user-feedback input (bug → eval case in minutes); playing offense (validate brand-new features pre-ship with known success rates).
2. **Engineer evals.** Continuously add production traces back into datasets; write custom scorers — "a scorer is the PRD for your AI's behavior."
3. **Context beats prompts.** Design tools for the model, not just the API (new LLM-friendly endpoints when the API shape confuses the model); optimize output formats — switching one internal tool's output from JSON to YAML doubled its success rate (shorter, easier to parse, cheaper in tokens).
4. **Aspirational evals.** Maintain tests current models score 10% on; swap models in via proxy with zero code changes and rerun. When Claude 4 Sonnet crossed the threshold, Braintrust shipped a new feature two weeks later.
5. **Optimize the whole loop.** An internal experiment asked an LLM to optimize (A) only the prompt vs. (B) the whole eval (prompt + data + scorers); B turned an unviable feature into a viable one.

## Playbook steps

1. Test the loop, not the tool: can you ship a new model in 24 hours, turn a bug into an eval case in minutes, and know a feature's success rate before users touch it?
2. Feed production traces into eval datasets continuously; treat scorers as product requirements.
3. Audit agent context (tool shapes, output formats, flows) before tuning prompts.
4. Keep an aspirational suite ready so model releases become roadmap events, not surprises.

## Key takeaways

- Vendor engineering account from the eval platform's own customer data; usage figures and the Notion/Claude 4 anecdotes are as reported by Braintrust, not independently verified.
- The JSON→YAML doubling and the prompt-only vs. whole-loop experiment are Braintrust-internal results without published methodology — use as hypotheses to test locally.
- The strongest transferable idea is diagnostic: if evals do not shorten model adoption and bug-to-test time, the loop is not yet valuable.

## Evidence

**T2** — Braintrust observed its own customers. Teams that use an evaluation platform may already test more often than others.

## Source

[Ankur Goyal](https://www.braintrust.dev/blog/five-lessons-evals) · Braintrust · 2025-07-17
