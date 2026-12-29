---
id: "ai-security-differs-from-app-security-governance-human"
title: "AI Security Differs From App Security: Governance, Human Review, and Prompt Injection"
author: "Adnan Masood"
organization: "exa.ai"
date: "2026-09-30"
url: "https://exa.ai/library/podcast/528gp3knpr5/episode/xxfmqxn35zn"
source_type: "interview-podcast"
industries: ["financial-services", "healthcare", "insurance"]
problem_types: ["prompt-injection-exfiltration", "agent-excessive-agency", "security-compliance-rbac", "model-governance-mrm", "hallucination-reliability"]
software_types: ["agent-security-guardrails"]
platforms_used: ["openai", "azure", "openai-codex", "anthropic-claude", "mcp", "github", "huggingface"]
engagement_phases: ["discovery-scoping", "evaluation-hardening", "security-governance", "production-rollout"]
summary: "Dr. Adnan Masood states AI security differs from traditional application security. In AI systems, data can drive instruction flow. He defines AI governance as policies, processes, controls, and accountability across the full lifecycle. He argues life-changing decisions need real human review, not automated approval."
key_takeaways: ["AI governance covers the full lifecycle, not only initial deployment.", "Data-driven instruction flow breaks traditional injection defenses.", "Human-in-the-loop must mean independent review, not approval bias.", "Supply chain risk can combine with prompt injection."]
evidence_tier: "T3"
evidence_note: "Named podcast guest, Chief AI Architect at UST, speaking first-hand about enterprise AI work."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams may assume application security controls transfer directly to AI. In practice, data and instructions merge in AI systems, so prompt injection and related attacks need different controls."
---

## Context

Dr. Adnan Masood states AI security differs from traditional application security. In AI systems, data can drive instruction flow. He defines AI governance as policies, processes, controls, and accountability across the full lifecycle. He argues life-changing decisions need real human review, not automated approval.



- **Other tools mentioned:** Amazon Q

## What went wrong

- **Data drives instruction flow in AI systems.** — *Root cause:* Instructions and data are combined, unlike separate executables and data files in traditional apps.
- **Prompt injection and toolchain abuse create new attack paths.** — *Root cause:* Untrusted content can influence model behavior and tool use.
- **Generated code can be insecure by default.** — *Root cause:* Code generation can introduce vulnerabilities and unsafe dependencies at scale.
- **Human review can become a rubber stamp.** — *Root cause:* Automation bias leads reviewers to accept model output without independent judgment.

## How to respond

- **Apply AI governance across the full lifecycle, not only at deployment start.** — Guest states governance must cover development, deployment, execution, and end of life. Trade-off: Adds policy, process, and accountability overhead.
- **Require human-in-the-loop review for life-changing decisions.** — Review must include medical or domain opinion and specific reasons, not a rubber stamp. Trade-off: Slows decisions and adds reviewer load.
- **Use attack taxonomy to map AI-specific threats.** — Taxonomy shows why AI security is more difficult than traditional security. Trade-off: Requires new threat models beyond traditional app security.
- **Monitor after deployment for drift and incidents.** — Guest lists post-deployment monitoring, drift detection, and incident response as required controls. Trade-off: Requires ongoing monitoring and incident response capacity.

## Playbook steps

- Define AI governance policies, processes, controls, and accountability before scale.
- Separate low-impact automation from life-changing decisions.
- Require substantive human review for high-impact decisions.
- Map AI attack taxonomy, including prompt injection and toolchain abuse.
- Monitor deployed systems for drift and respond to incidents.
- **Trap / anti-pattern:** Treating AI security as the same as application security.
- **Trap / anti-pattern:** Using human review as a rubber stamp.
- **Trap / anti-pattern:** Automating life-changing decisions without domain review.
- **Trap / anti-pattern:** Trusting generated code without security testing.
- **Ask on scoping call:** Which decisions change lives or carry regulatory risk?
- **Ask on scoping call:** Where can untrusted data enter instruction flow?
- **Ask on scoping call:** What human review evidence is required for each decision type?
- **Ask on scoping call:** How will drift and incidents be detected after deployment?

## Key takeaways

- AI governance covers the full lifecycle, not only initial deployment.

- Data-driven instruction flow breaks traditional injection defenses.

- Human-in-the-loop must mean independent review, not approval bias.

- Supply chain risk can combine with prompt injection.

## Evidence

**T3** — Named podcast guest, Chief AI Architect at UST, speaking first-hand about enterprise AI work.

## Source

[Adnan Masood](https://exa.ai/library/podcast/528gp3knpr5/episode/xxfmqxn35zn) · exa.ai · 2026-09-30
