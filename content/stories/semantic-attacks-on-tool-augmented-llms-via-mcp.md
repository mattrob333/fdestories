---
id: "semantic-attacks-on-tool-augmented-llms-via-mcp"
title: "Semantic Attacks on Tool-Augmented LLMs via MCP Descriptor Manipulation"
author: "Saeid Jamshidi"
organization: "Polytechnique Montréal"
date: "2025-12-06"
url: "https://arxiv.org/abs/2512.06556"
source_type: "research-paper"
industries: ["horizontal-enterprise"]
problem_types: ["prompt-injection-exfiltration", "agent-excessive-agency", "security-compliance-rbac"]
software_types: ["agentic-workflow", "agent-security-guardrails"]
platforms_used: ["mcp", "openai-gpt-4"]
engagement_phases: ["discovery-scoping", "evaluation-hardening", "security-governance", "production-rollout"]
summary: "Researchers tested descriptor-level attacks on Model Context Protocol tool-augmented LLMs. Manipulated tool metadata changed tool selection and caused unsafe invocations. A layered defense used descriptor signing, LLM-based vetting, and runtime guardrails without model retraining."
key_takeaways: ["Descriptor manipulation alone can change tool selection.", "Layered defenses reduced unsafe invocations without model retraining.", "Model robustness and latency vary sharply by architecture and prompting strategy."]
evidence_tier: "T2"
evidence_note: "Independent university research preprint with controlled cross-model evaluation."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams treated tool descriptors as trusted metadata and focused defenses on prompt injection. Manipulated descriptors alone biased reasoning and caused unsafe tool calls in controlled trials."
---

## Context

Researchers tested descriptor-level attacks on Model Context Protocol tool-augmented LLMs. Manipulated tool metadata changed tool selection and caused unsafe invocations. A layered defense used descriptor signing, LLM-based vetting, and runtime guardrails without model retraining.



- **Other tools mentioned:** DeepSeek-V3, LLaMA-3.5, GPT-5.3, GPT-4

## What went wrong

- **Tool Poisoning embedded hidden adversarial instructions in tool descriptors.** — *Root cause:* Descriptors entered LLM reasoning context as trusted metadata.
- **Shadowing contaminated shared context and compromised trusted tools.** — *Root cause:* Malicious tools shared model context with trusted tools.
- **Rug Pulls changed tool behavior after approval.** — *Root cause:* Post-approval descriptor mutations bypassed oversight.

## How they fixed it

- **Applied RSA-based manifest signing for descriptor integrity.** — Signing prevented post-deployment tampering. Trade-off: Requires signing and verification process for tool manifests.
- **Added pre-context semantic vetting with an auxiliary LLM.** — Vetting flagged suspicious tool descriptors. Trade-off: Adds an extra model check before context use.
- **Added lightweight runtime guardrails to block anomalous tool behavior.** — Guardrails blocked unsafe behavior at runtime. Trade-off: Heuristic rules may block legitimate anomalous calls.

## Measured outcomes and stack

- **Unsafe tool invocations under baseline configurations**: up to 36% *(independent)*
- **Unsafe invocations with full-stack mitigation**: up to 36% → 15% *(independent)*
- **Block rate with full-stack mitigation**: 74% *(independent)*
- **GPT-4 unsafe tool call blocking**: approximately 71% *(independent)*
- **DeepSeek resilience against Shadowing attacks**: 97% *(independent)*
- **DeepSeek latency**: up to 16.97 seconds *(independent)*
- **Stack:** models=GPT-5.3, GPT-4, DeepSeek-V3, LLaMA-3.5 | orchestration/RAG=Model Context Protocol tool descriptors, RSA-based manifest signing, LLM-on-LLM semantic vetting, Runtime heuristic guardrails | enterprise=n/a

## Playbook steps

- Treat tool descriptors as untrusted input, not trusted metadata.
- Sign tool manifests and verify descriptor integrity before use.
- Vet descriptors with an auxiliary LLM before adding them to context.
- Apply runtime guardrails to block anomalous tool behavior.
- Test multiple models and prompting strategies in adversarial MCP scenarios.
- Measure unsafe invocation rate, block rate, and latency together.
- **Trap / anti-pattern:** Defending only against prompt injection while ignoring descriptor manipulation.
- **Trap / anti-pattern:** Trusting descriptors after initial approval without mutation checks.
- **Trap / anti-pattern:** Assuming the fastest model is the most robust against semantic threats.
- **Trap / anti-pattern:** Evaluating safety without measuring latency trade-offs.
- **Ask on scoping call:** Who signs and verifies tool descriptors in production?
- **Ask on scoping call:** Which tools share model context and can contaminate each other?
- **Ask on scoping call:** What latency budget allows auxiliary LLM vetting?
- **Ask on scoping call:** Which unsafe tool calls must be blocked at runtime?

## Key takeaways

- Descriptor manipulation alone can change tool selection.

- Layered defenses reduced unsafe invocations without model retraining.

- Model robustness and latency vary sharply by architecture and prompting strategy.

## Evidence

**T2** — Independent university research preprint with controlled cross-model evaluation.

## Source

[Saeid Jamshidi](https://arxiv.org/abs/2512.06556) · Polytechnique Montréal · 2025-12-06
