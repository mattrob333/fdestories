---
id: "verification-driven-development-for-coding-agents"
title: "Verification-Driven Development for Coding Agents"
author: "Hugo Bowne-Anderson"
organization: "exa.ai"
date: "2026-12-01"
url: "https://exa.ai/library/podcast/d786qhkkxd5/episode/263r8qj47wf"
source_type: "interview-podcast"
industries: ["horizontal-enterprise", "healthcare"]
problem_types: ["evaluation-measurement", "hallucination-reliability", "handoff-maintainability", "agent-excessive-agency"]
software_types: ["code-engineering-ai", "llm-evaluation-harness", "agentic-workflow"]
platforms_used: ["kubernetes", "anthropic-claude", "claude-code", "github", "google-gemini"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "Guests discuss how to verify agent-written code and infrastructure changes. Matt Honnibal rejects AI-only review for Kubernetes YAML. He runs the configuration and checks the actual cloud footprint. Eleanor Berger manages agent skills like software packages and tests agent-built workflows away from sensitive work."
key_takeaways: ["Verify effects, not explanations.", "Run configurations and inspect created state.", "Keep human understanding central through shared inspection tools.", "Expand delegation only after verification works."]
evidence_tier: "T3"
evidence_note: "Named podcast guests discuss first-hand agent verification practices."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected agent answers and AI reviews to prove correctness. Guests found plausible answers could be wrong and AI review of AI review was not trustworthy. Running the change and inspecting real effects gave usable evidence."
---

## Context

Guests discuss how to verify agent-written code and infrastructure changes. Matt Honnibal rejects AI-only review for Kubernetes YAML. He runs the configuration and checks the actual cloud footprint. Eleanor Berger manages agent skills like software packages and tests agent-built workflows away from sensitive work.



- **Other tools mentioned:** Hermes, ELF, spaCy, Explosion

## What went wrong

- **Agent answers felt correct outside the speaker's expertise, especially for Kubernetes.** — *Root cause:* Plausible output did not prove the configuration produced the expected system state.
- **Agents were rewarded for making code work now while leaving problems for the next maintainer.** — *Root cause:* Immediate success did not show long-term maintainability or edge-case behavior.
- **AI review of AI-generated work did not provide independent verification.** — *Root cause:* The same class of model could repeat or miss the original error.

## How to respond

- **Run Kubernetes YAML and sample what the system actually created.** — Observed cloud footprint showed whether the result matched expectations. Trade-off: Requires a safe environment where the configuration can be realized.
- **Use a shared canvas inside a running notebook for human and agent inspection.** — Both parties could inspect variables, change code, and test effects together. Trade-off: Requires building shared state and controls for both parties.
- **Keep agent experiments away from sensitive work while expanding delegation.** — Limited blast radius while the team learned what to verify. Trade-off: Slows use in sensitive areas until verification improves.

## Measured outcomes and stack

- **Stack:** models=n/a | orchestration/RAG=Hermes agent, shared notebook canvas | enterprise=Kubernetes

## Playbook steps

- Define the expected real-world effect before the agent changes code or configuration.
- Run the change in a safe environment and inspect the actual result.
- Reject AI-only review as the sole verification method.
- Use a shared notebook or canvas to inspect state and test changes together.
- Keep early agent experiments away from sensitive work.
- **Trap / anti-pattern:** Trusting fluent agent answers outside your expertise.
- **Trap / anti-pattern:** Using AI review of AI review as proof of correctness.
- **Trap / anti-pattern:** Optimizing only for code that works now and ignoring handoff cost.
- **Trap / anti-pattern:** Delegating sensitive work before verification methods exist.
- **Ask on scoping call:** What observable effect proves this change is correct?
- **Ask on scoping call:** Can the change be run safely and inspected before production use?
- **Ask on scoping call:** Who maintains the code after the agent delivers it?
- **Ask on scoping call:** Which work is sensitive enough to exclude from early delegation?

## Key takeaways

- Verify effects, not explanations.

- Run configurations and inspect created state.

- Keep human understanding central through shared inspection tools.

- Expand delegation only after verification works.

## Evidence

**T3** — Named podcast guests discuss first-hand agent verification practices.

## Source

[Hugo Bowne-Anderson](https://exa.ai/library/podcast/d786qhkkxd5/episode/263r8qj47wf) · exa.ai · 2026-12-01
