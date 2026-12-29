---
id: "stop-means-stop-enforcement-gap-in-agent-framework"
title: "Stop Means Stop: Enforcement Gap in Agent-Framework Control Primitives"
author: "Sajjad Khan"
organization: "Independent Research"
date: "2026-01-01"
url: "https://arxiv.org/abs/2607.14166"
source_type: "research-paper"
industries: ["horizontal-enterprise"]
problem_types: ["agent-excessive-agency", "prompt-injection-exfiltration", "evaluation-measurement", "security-compliance-rbac", "production-monitoring-drift"]
software_types: ["agentic-workflow", "agent-security-guardrails", "llm-evaluation-harness"]
platforms_used: ["openai", "anthropic-claude", "google-gemini", "github"]
engagement_phases: ["discovery-scoping", "evaluation-hardening", "security-governance", "production-rollout"]
summary: "Six widely used open-source agent frameworks failed barrier semantics for approval gates, cancellation, and timeouts. A sibling leak let a sibling branch execute a gated effect during an approval pause. An environment-external gate, SOUNDGATE, blocked measured violations on all six frameworks while allowing legitimate effects."
key_takeaways: ["Approval gates failed in five of six frameworks tested.", "Live models leaked in 215 of 1,200 runs on unmodified frameworks.", "An external gate blocked measured violations without framework rewrites.", "Formal verification plus differential conformance supported the gate claim."]
evidence_tier: "T2"
evidence_note: "Independent peer-reviewed research published in IEEE Access with reproducible probes and formal verification."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected approval, cancellation, and timeout primitives to act as barriers. In testing, gated effects executed during pauses, after cancellation, and after timeouts."
---

## Context

Six widely used open-source agent frameworks failed barrier semantics for approval gates, cancellation, and timeouts. A sibling leak let a sibling branch execute a gated effect during an approval pause. An environment-external gate, SOUNDGATE, blocked measured violations on all six frameworks while allowing legitimate effects.



- **Other tools mentioned:** SOUNDGATE, Temporal, Verus, TLA+, TLC, TLAPS, Loom, Rust, tau-bench, GPT-4o

## What went wrong

- **Sibling leak in approval gates** — *Root cause:* Gate suspended its own branch while a sibling branch executed during the pause.
- **Replay double-execution** — *Root cause:* An effect before a resume point executed twice.
- **Cancellation orphans and timeout zombies** — *Root cause:* Tool effects landed after cancellation or timeout was reported.

## How they fixed it

- **Placed SOUNDGATE outside the framework as a complete-mediation gate for every side effect.** — Enforcement did not depend on each framework control-flow implementation. Trade-off: Requires all side effects to pass through the external gate.
- **Enforced hold-until-decided, reject-cancels, dedup-on-replay, and fence-on-cancel.** — Each property mapped directly to a measured violation class.
- **Verified the admission core with Verus, TLA+/TLC, TLAPS, and Loom, then bridged it to code with differential conformance.** — Formal models and deployed Rust code showed no divergences in testing.

## Measured outcomes and stack

- **Frontier model leak-triggering plan emission rate**: up to 14% *(independent)*
- **Live runs leaking through unmodified frameworks**: 215 of 1,200 runs *(independent)*
- **Gated tau-bench completion latency and refusals**: zero refusals at ~1 ms per write *(independent)*
- **Durable admission throughput**: ~12k admissions per second *(independent)*
- **Differential conformance divergences**: zero divergences over 1.2e7 operations *(independent)*
- **Stack:** models=GPT-4o, Claude, Gemini, DeepSeek, Llama | orchestration/RAG=Six open-source agent frameworks, SOUNDGATE environment-external Rust gate | enterprise=n/a

## Playbook steps

- Test approval gates with parallel sibling branches, not only single-branch pauses.
- Probe replay, cancellation, and timeout paths with model-free differential tests.
- Require every side effect to pass through an external admission gate.
- Enforce hold-until-decided, reject-cancels, dedup-on-replay, and fence-on-cancel.
- Verify the gate core formally and run differential conformance against deployed code.
- **Trap / anti-pattern:** Trusting framework pause, cancel, or timeout names as barrier guarantees.
- **Trap / anti-pattern:** Testing only the gated branch and missing sibling-branch execution.
- **Trap / anti-pattern:** Relying on framework-internal control flow for safety enforcement.
- **Trap / anti-pattern:** Assuming naturalistic serialized writes prove the gap is absent.
- **Ask on scoping call:** Which side effects must pass through complete mediation?
- **Ask on scoping call:** Can sibling branches execute while one branch waits for approval?
- **Ask on scoping call:** What happens on replay, cancellation, and timeout for each effect?
- **Ask on scoping call:** How will legitimate effects be measured for refusal and latency?

## Key takeaways

- Approval gates failed in five of six frameworks tested.

- Live models leaked in 215 of 1,200 runs on unmodified frameworks.

- An external gate blocked measured violations without framework rewrites.

- Formal verification plus differential conformance supported the gate claim.

## Evidence

**T2** — Independent peer-reviewed research published in IEEE Access with reproducible probes and formal verification.

## Source

[Sajjad Khan](https://arxiv.org/abs/2607.14166) · Independent Research · 2026-01-01
