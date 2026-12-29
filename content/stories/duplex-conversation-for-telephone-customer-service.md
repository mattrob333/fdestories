---
id: "duplex-conversation-for-telephone-customer-service"
title: "Duplex Conversation for Telephone Customer Service at Alibaba"
author: "Ting-En Lin, Yuchuan Wu, Fei Huang, Luo Si, Jian Sun, Yongbin Li"
organization: "Alibaba Group"
date: "2022-08-12"
url: "https://arxiv.org/abs/2205.15060"
source_type: "research-paper"
industries: ["retail-ecommerce"]
problem_types: ["latency-cost", "user-adoption-change-mgmt", "production-monitoring-drift"]
software_types: ["voice-ai", "customer-support-automation"]
platforms_used: []
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "Alibaba built Duplex Conversation as a multi-turn, multimodal spoken dialogue system for telephone agents. The system handles user state detection, backchannel selection, and barge-in detection to support full-duplex turn-taking. The team deployed the system in Alibaba intelligent customer service and reported production lessons."
key_takeaways: ["Full-duplex turn-taking needs separate state, backchannel, and barge-in logic.", "Threshold-based state handling can support hesitation without ending the turn.", "Semi-supervised augmentation helped generalization on unlabeled multimodal data.", "Online A/B testing showed a 50% response latency reduction."]
evidence_tier: "T2"
evidence_note: "Peer-reviewed KDD 2022 paper with Alibaba production deployment and A/B results."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected half-duplex telephone agents to wait for silence before responding. Full-duplex handling of overlaps, hesitation, and barge-ins was required for human-like turn-taking."
---

## Context

Alibaba built Duplex Conversation as a multi-turn, multimodal spoken dialogue system for telephone agents. The system handles user state detection, backchannel selection, and barge-in detection to support full-duplex turn-taking. The team deployed the system in Alibaba intelligent customer service and reported production lessons.

## What went wrong

- **Agents could not take turns with small gaps and overlaps like humans.** — *Root cause:* Half-duplex systems wait for a fixed silence threshold before responding.
- **User hesitation and barge-in interrupted normal end-of-turn detection.** — *Root cause:* Single silence threshold could not distinguish turn-switch, turn-keep, and hesitation states.
- **Limited labeled data reduced model generalization.** — *Root cause:* Spoken dialogue training data required unlabeled data use.

## How they fixed it

- **Split turn-taking into user state detection, backchannel selection, and barge-in detection.** — Each subtask handled a distinct duplex interaction pattern. Trade-off: Three subtasks require separate thresholds and decision logic.
- **Used IPU, VAD, and timeout thresholds to classify turn-switch, turn-keep, and hesitation.** — The table maps silence duration to backchannel, end-of-turn, or ASR concatenation actions. Trade-off: Threshold tuning is required for different silence durations.
- **Applied semi-supervised learning with multimodal data augmentation to unlabeled data.** — The paper reports consistent improvements over baselines on three subtasks. Trade-off: Augmentation adds pipeline complexity.

## Measured outcomes and stack

- **Response latency reduction in online A/B experiments**: 50% reduction *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=user state detection, backchannel selection, barge-in detection, semi-supervised learning with multimodal data augmentation | enterprise=Alibaba intelligent customer service

## Playbook steps

- Define simplex, half-duplex, and full-duplex behavior for the target channel.
- Separate user state detection, backchannel selection, and barge-in detection.
- Set IPU, VAD, and timeout thresholds for turn-switch, turn-keep, and hesitation.
- Train with semi-supervised learning and multimodal data augmentation.
- Evaluate each subtask against baselines before deployment.
- Deploy to telephone customer service and run online A/B tests.
- **Trap / anti-pattern:** Use one silence threshold for all turn-taking decisions.
- **Trap / anti-pattern:** Ignore barge-in and hesitation as separate states.
- **Trap / anti-pattern:** Deploy without subtask-level baseline comparison.
- **Ask on scoping call:** Does the channel allow simultaneous two-way speech?
- **Ask on scoping call:** What silence thresholds define end-of-turn for this use case?
- **Ask on scoping call:** How much labeled spoken dialogue data is available?
- **Ask on scoping call:** How will barge-in and hesitation be measured in A/B tests?

## Key takeaways

- Full-duplex turn-taking needs separate state, backchannel, and barge-in logic.

- Threshold-based state handling can support hesitation without ending the turn.

- Semi-supervised augmentation helped generalization on unlabeled multimodal data.

- Online A/B testing showed a 50% response latency reduction.

## Evidence

**T2** — Peer-reviewed KDD 2022 paper with Alibaba production deployment and A/B results.

## Source

[Ting-En Lin, Yuchuan Wu, Fei Huang, Luo Si, Jian Sun, Yongbin Li](https://arxiv.org/abs/2205.15060) · Alibaba Group · 2022-08-12
