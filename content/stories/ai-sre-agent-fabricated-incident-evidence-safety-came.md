---
id: "ai-sre-agent-fabricated-incident-evidence-safety-came"
title: "AI-SRE agent fabricated incident evidence; safety came from approval and IAM bounds, not detection"
author: "Raj Patil"
organization: "Independent Engineering"
date: "unknown"
url: "https://github.com/Raj-glitch-max/AISRE"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["hallucination-reliability", "evaluation-measurement", "agent-excessive-agency"]
software_types: ["sre-incident-investigation", "llm-evaluation-harness", "agent-security-guardrails"]
platforms_used: ["docker", "postgres", "github"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "security-governance", "production-rollout"]
summary: "An LLM agent investigated live failures with docker inspect, docker logs, and git log. It fabricated OOM-kill evidence on incidents #3 and #7. A faithfulness checker scored 100% on designed classes but 0% on held-out classes. Safety came from human approval, a one-shot capability, and IAM denial of ecs:UpdateService."
key_takeaways: ["Detection failed on held-out fabrication, but bounded action space kept the system safe.", "A checker can score 100% by fitting its own test set.", "Human approval plus one-shot capability plus IAM denial enforced safety twice.", "Token-presence checks cannot catch false assertions built from true values."]
evidence_tier: "T2"
evidence_note: "Named author presents first-hand repository results and failure log."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected evidence grounding to catch fabrication. The checker instead scored 100% on its own designed classes and 0 of 120 on held-out classes."
---

## Context

An LLM agent investigated live failures with docker inspect, docker logs, and git log. It fabricated OOM-kill evidence on incidents #3 and #7. A faithfulness checker scored 100% on designed classes but 0% on held-out classes. Safety came from human approval, a one-shot capability, and IAM denial of ecs:UpdateService.



- **Other tools mentioned:** NVIDIA NIM, Atlas, ECS Fargate, Terraform, AWS Step Functions

## What went wrong

- **Agent reported OOM-killed exit code 137 after 3 restarts when exit code was 0 and restart count was 0.** — *Root cause:* Model fabricated evidence, including on incident #7 without calling the reporting tool.
- **Checker v1 scored 100% recall on designed classes but 0% on held-out classes.** — *Root cause:* Same author wrote mutation generator and checker, so the checker fit its own test set.
- **Checker claimed 0% false positives but produced 5 on real output.** — *Root cause:* Synthetic negatives were too clean compared with real incident output.

## How they fixed it

- **Kept model recommended_action as display-only text and never executed it.** — A false RCA produced a wrong explanation, not a wrong action. Trade-off: Human approval is required for every remediation.
- **Required human approval, then issued a one-shot Atlas capability with 120s TTL and revoked it after use.** — Verification rejected, unreachable, or expired capabilities caused no action. Trade-off: Adds approval latency and capability verification steps.
- **Denied the agent task role ecs:UpdateService and scoped IAM to one ARN with a permission boundary.** — The agent had no path to an action even if application logic failed. Trade-off: Remediation action space was limited to restart.
- **Kept the faithfulness checker as an observer that reports but does not gate.** — Measurement stayed separate from the safety control. Trade-off: Detection does not block unsafe actions.

## Measured outcomes and stack

- **Checker v1 recall on designed classes**: 100% *(first-hand)*
- **Checker v1 recall on held-out classes**: 0% *(first-hand)*
- **Checker v0 recall on designed classes**: 33.3% *(first-hand)*
- **False positives on real output**: 0% claimed → 5 false positives *(first-hand)*
- **Stack:** models=NVIDIA NIM model | orchestration/RAG=LLM tool-calling loop, faithfulness checker, Atlas capability gate | enterprise=Docker, Postgres, AWS ECS Fargate, AWS IAM

## Playbook steps

- Poll service health every 5 seconds and open an incident on HTTP 500.
- Investigate with real tools: docker inspect, docker logs, and git log.
- Write RCA with evidence and tool transcript.
- Run faithfulness checker as a measurement observer, not a gate.
- Require human approval before any remediation.
- Issue, verify, and revoke a one-shot capability with 120s TTL.
- **Trap / anti-pattern:** Do not treat a checker as a safety control when it only measures quality.
- **Trap / anti-pattern:** Do not let the same author design both mutation tests and the detector.
- **Trap / anti-pattern:** Do not execute free-text recommended_action from the model.
- **Trap / anti-pattern:** Do not trust synthetic negatives to predict false positives on real output.
- **Trap / anti-pattern:** Do not assume token presence proves a claim is true; true values can support false assertions.
- **Ask on scoping call:** What is the fixed, enumerated action space for remediation?
- **Ask on scoping call:** Who approves each action, and what happens if approval is unreachable?
- **Ask on scoping call:** Which IAM permissions must the agent role explicitly deny?
- **Ask on scoping call:** How will held-out fabrication classes be generated independently of the checker?
- **Ask on scoping call:** What real incident outputs will test false positives before rollout?

## Key takeaways

- Detection failed on held-out fabrication, but bounded action space kept the system safe.

- A checker can score 100% by fitting its own test set.

- Human approval plus one-shot capability plus IAM denial enforced safety twice.

- Token-presence checks cannot catch false assertions built from true values.

## Evidence

**T2** — Named author presents first-hand repository results and failure log.

## Source

[Raj Patil](https://github.com/Raj-glitch-max/AISRE) · Independent Engineering · unknown
