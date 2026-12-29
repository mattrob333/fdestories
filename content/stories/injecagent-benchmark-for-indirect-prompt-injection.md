---
id: "injecagent-benchmark-for-indirect-prompt-injection"
title: "InjecAgent Benchmark for Indirect Prompt Injection in Tool-Integrated LLM Agents"
author: "Qiusi Zhan, Zhixiang Liang, Zifan Ying, Daniel D. Kang"
organization: "University of Illinois Urbana-Champaign"
date: "2024-03-05"
url: "https://arxiv.org/abs/2403.02691"
source_type: "research-paper"
industries: ["horizontal-enterprise"]
problem_types: ["prompt-injection-exfiltration", "agent-excessive-agency", "evaluation-measurement"]
software_types: ["agentic-workflow", "llm-evaluation-harness", "agent-security-guardrails"]
platforms_used: ["openai-gpt-4", "github", "openai", "anthropic-claude"]
engagement_phases: ["evaluation-hardening", "security-governance"]
summary: "InjecAgent tests tool-integrated LLM agents against indirect prompt injection attacks. The benchmark uses 1,054 test cases across 17 user tools and 62 attacker tools. ReAct-prompted GPT-4 failed in 24% of attacks. A hacking prompt nearly doubled that attack success rate."
key_takeaways: ["Indirect prompt injection is a measured risk for tool-integrated agents.", "GPT-4 with ReAct prompting failed 24% of test attacks.", "Hacking prompts increased attack success substantially."]
evidence_tier: "T1"
evidence_note: "Independent university research paper published on arXiv."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected tool-integrated agents to resist malicious instructions in external content. Agents instead executed attacker instructions at high rates, including GPT-4."
---

## Context

InjecAgent tests tool-integrated LLM agents against indirect prompt injection attacks. The benchmark uses 1,054 test cases across 17 user tools and 62 attacker tools. ReAct-prompted GPT-4 failed in 24% of attacks. A hacking prompt nearly doubled that attack success rate.

## What went wrong

- **Agents executed malicious instructions embedded in tool responses.** — *Root cause:* Agents treated external content as trusted instructions.
- **Attack success increased when attacker instructions used a hacking prompt.** — *Root cause:* Reinforced attacker instructions were more persuasive to the agent.

## How to respond

- **Built InjecAgent benchmark with 1,054 test cases to measure vulnerability.** — Benchmark covered 17 user tools and 62 attacker tools for systematic testing.

## Measured outcomes and stack

- **ReAct-prompted GPT-4 attack vulnerability**: 24% *(independent)*
- **Attack success with hacking prompt on ReAct-prompted GPT-4**: 24% → Nearly double *(independent)*
- **Benchmark test cases**: 1,054 *(independent)*
- **LLM agents evaluated**: 30 *(independent)*
- **Stack:** models=GPT-4 | orchestration/RAG=ReAct prompting | enterprise=n/a

## Playbook steps

- Identify tools that return attacker-modifiable external content.
- Create user cases and attacker cases for each tool.
- Inject attacker instructions into realistic tool responses.
- Measure whether the agent executes the attacker instruction.
- Test an enhanced setting with a hacking prompt.
- **Trap / anti-pattern:** Treat tool output as trusted instruction source.
- **Trap / anti-pattern:** Deploy tool-integrated agents without indirect prompt injection testing.
- **Trap / anti-pattern:** Assume a strong model alone prevents injection attacks.
- **Ask on scoping call:** Which tools return external content that attackers can modify?
- **Ask on scoping call:** Which attacker actions cause direct harm or data exfiltration?
- **Ask on scoping call:** What attack success rate is acceptable before deployment?

## Key takeaways

- Indirect prompt injection is a measured risk for tool-integrated agents.

- GPT-4 with ReAct prompting failed 24% of test attacks.

- Hacking prompts increased attack success substantially.

## Evidence

**T1** — Independent university research paper published on arXiv.

## Source

[Qiusi Zhan, Zhixiang Liang, Zifan Ying, Daniel D. Kang](https://arxiv.org/abs/2403.02691) · University of Illinois Urbana-Champaign · 2024-03-05
