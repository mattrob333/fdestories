---
id: "mlops-leaders-debate-can-ai-agents-be-secure"
title: "MLOps Leaders Debate: Can AI Agents Be Secure?"
author: "Fuzzy Labs"
organization: "Fuzzy Labs"
date: "unknown"
url: "https://www.youtube.com/watch?v=w9j3xsgs-aQ"
source_type: "interview-podcast"
industries: ["media-entertainment", "horizontal-enterprise"]
problem_types: ["agent-excessive-agency", "prompt-injection-exfiltration", "security-compliance-rbac", "stakeholder-alignment"]
software_types: ["agentic-workflow", "agent-security-guardrails"]
platforms_used: ["openai", "openai-codex", "anthropic-claude", "claude-code", "microsoft-sharepoint", "confluence", "github", "whatsapp", "google-gemini"]
engagement_phases: ["discovery-scoping", "security-governance", "evaluation-hardening"]
summary: "Panelists debated whether AI agents can be both useful and secure. They separated security, as permission limits, from trust, as expected behavior inside those limits. They treated prompt injection as social engineering against a machine and stressed least privilege."
key_takeaways: ["Security sets guardrails. Trust covers behavior inside them.", "Bad security means more permission than the task needs.", "Prompt injection is social engineering against a machine.", "Reduce consequences of agent errors, not only model unpredictability."]
evidence_tier: "T3"
evidence_note: "Named panelists from Fuzzy Labs, Financial Times, and Arm discuss agent security in a meetup recording."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The opening claim was that agents can be useful or secure, but not both. Panelists argued agents must be secure to be useful, with security setting guardrails and trust covering behavior inside them."
---

## Context

Panelists debated whether AI agents can be both useful and secure. They separated security, as permission limits, from trust, as expected behavior inside those limits. They treated prompt injection as social engineering against a machine and stressed least privilege.

## What went wrong

- **Agents given more permission than the task requires** — *Root cause:* Utility pressure leads teams to grant broad access to complete work
- **Prompt injection can trick agents that act in the real world** — *Root cause:* Agents follow instructions from untrusted input like employees follow social engineering
- **Trust and security are conflated in agent discussions** — *Root cause:* Teams use security to mean both permission limits and expected behavior

## How to respond

- **Grant only the permission needed to complete the job** — Panelists defined good security as the right amount of permission, not maximum restriction Trade-off: Less permissive agents may need more setup or human steps
- **Treat agents like employees: give needed tools, expect occasional tricking, then fix the process** — Frames prompt injection as a known social engineering risk with repeatable controls Trade-off: Requires process review after incidents instead of assuming the model will not fail
- **Reduce consequences when an agent acts wrongly, not only make the model more predictable** — Panelists noted trust depends on consequences of failure as well as predictability Trade-off: Requires social, product, or regulatory changes outside model tuning

## Playbook steps

- Define the minimum permissions the agent needs for the task
- Separate security guardrails from trust in behavior inside them
- Test prompt injection as social engineering against the agent
- Record failures and change the process so the same trick does not recur
- Reduce the blast radius of a wrong agent action before rollout
- **Trap / anti-pattern:** Granting broad permissions because the agent cannot finish the task
- **Trap / anti-pattern:** Calling a system insecure when it is actually under-permissioned
- **Trap / anti-pattern:** Assuming agents will not be tricked because they have no self-interest
- **Trap / anti-pattern:** Relying only on model predictability and ignoring consequences of failure
- **Ask on scoping call:** What is the minimum permission set for this agent task?
- **Ask on scoping call:** What real-world action can the agent take, and what is the cost of a wrong action?
- **Ask on scoping call:** What untrusted input can reach the agent?
- **Ask on scoping call:** How will the team detect and fix a successful prompt injection?

## Key takeaways

- Security sets guardrails. Trust covers behavior inside them.

- Bad security means more permission than the task needs.

- Prompt injection is social engineering against a machine.

- Reduce consequences of agent errors, not only model unpredictability.

## Evidence

**T3** — Named panelists from Fuzzy Labs, Financial Times, and Arm discuss agent security in a meetup recording.

## Source

[Fuzzy Labs](https://www.youtube.com/watch?v=w9j3xsgs-aQ) · Fuzzy Labs · unknown
