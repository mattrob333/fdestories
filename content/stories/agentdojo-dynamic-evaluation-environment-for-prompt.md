---
id: "agentdojo-dynamic-evaluation-environment-for-prompt"
title: "AgentDojo: Dynamic Evaluation Environment for Prompt Injection Attacks and Defenses"
author: "Edoardo Debenedetti, Jie Zhang, Mislav Balunovic, Luca Beurer-Kellner, Marc Fischer, Florian Tramèr"
organization: "NeurIPS 2024 / dl.acm.org"
date: "2024-12-10"
url: "https://dl.acm.org/doi/10.5555/3737916.3740552"
source_type: "research-paper"
industries: ["horizontal-enterprise"]
problem_types: ["prompt-injection-exfiltration", "evaluation-measurement", "agent-excessive-agency"]
software_types: ["llm-evaluation-harness", "agentic-workflow", "agent-security-guardrails"]
platforms_used: ["openai", "anthropic-claude", "langchain", "cohere-north", "github", "google-gemini", "huggingface"]
engagement_phases: ["prototype-poc", "evaluation-hardening"]
summary: "AgentDojo is an extensible evaluation environment for LLM agents that call tools over untrusted data. It tests both task completion and resistance to prompt injection attacks. The authors report that state-of-the-art LLMs fail many tasks even without attacks."
key_takeaways: ["Benign task failure is common even without attacks.", "Existing attacks do not break all security properties.", "Evaluation must cover both utility and adversarial robustness."]
evidence_tier: "T1"
evidence_note: "Peer-reviewed NeurIPS 2024 paper with named authors."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected attacks and defenses to show clear separation. Instead, agents failed many benign tasks and existing attacks broke some security properties but not all."
---

## Context

AgentDojo is an extensible evaluation environment for LLM agents that call tools over untrusted data. It tests both task completion and resistance to prompt injection attacks. The authors report that state-of-the-art LLMs fail many tasks even without attacks.

## What went wrong

- **State-of-the-art LLMs fail at many tasks even in the absence of attacks.** — *Root cause:* Not stated in excerpt.
- **Existing prompt injection attacks break some security properties but not all.** — *Root cause:* Not stated in excerpt.
- **External tool data can hijack the agent to execute malicious tasks.** — *Root cause:* Agents combine text-based reasoning with external tool calls over untrusted data.

## How to respond

- **Built AgentDojo as a dynamic, extensible environment instead of a static test suite.** — It supports designing and evaluating new agent tasks, defenses, and adaptive attacks.
- **Populated the environment with realistic tasks and security test cases plus attack and defense paradigms from the literature.** — It measures both utility and adversarial robustness.

## Measured outcomes and stack

- **Realistic tasks in environment**: 97 *(first-hand)*
- **Security test cases in environment**: 629 *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=AgentDojo evaluation framework | enterprise=n/a

## Playbook steps

- Define agent tasks that use tools over untrusted data.
- Add security test cases for prompt injection attacks.
- Evaluate task success without attacks first.
- Evaluate attack success against security properties.
- Test defenses and adaptive attacks in the same environment.
- **Trap / anti-pattern:** Use a static test suite only; attacks and defenses evolve.
- **Trap / anti-pattern:** Measure attack success without measuring benign task success.
- **Ask on scoping call:** Which tool outputs are untrusted in the target agent?
- **Ask on scoping call:** Which security properties must hold under injection?
- **Ask on scoping call:** What benign task success rate is required before security testing?

## Key takeaways

- Benign task failure is common even without attacks.

- Existing attacks do not break all security properties.

- Evaluation must cover both utility and adversarial robustness.

## Evidence

**T1** — Peer-reviewed NeurIPS 2024 paper with named authors.

## Source

[Edoardo Debenedetti, Jie Zhang, Mislav Balunovic, Luca Beurer-Kellner, Marc Fischer, Florian Tramèr](https://dl.acm.org/doi/10.5555/3737916.3740552) · NeurIPS 2024 / dl.acm.org · 2024-12-10
