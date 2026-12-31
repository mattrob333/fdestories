---
id: "evaluating-the-performance-of-artificial-intelligence"
title: "What 29 studies found about AI speech recognition in clinical notes"
author: "Joel Jia Wei Ng, Eugene Wang, Xinyan Zhou, Kevin Xiang Zhou, Charlene Xing Le Goh, Gabriel Zheng Ning Sim, Hiang Khoon Tan, Serene Si Ning Goh, Qin Xiang Ng"
organization: "National University of Singapore"
date: "2025-07-01"
url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12220090/"
source_type: "research-paper"
industries: ["healthcare"]
problem_types: ["hallucination-reliability", "evaluation-measurement", "model-capability-gaps", "user-adoption-change-mgmt"]
software_types: ["ambient-clinical-documentation", "voice-ai"]
platforms_used: []
engagement_phases: ["evaluation-hardening", "production-rollout", "adoption-training"]
summary: "A systematic review of 29 studies found that AI transcription accuracy in clinical settings ranged widely, with word error rates from 0.087 in controlled dictation to over 50% in conversational or multi-speaker use."
key_takeaways: ["Test transcription on conversational and multi-speaker audio, because dictation results do not carry over.", "Count editing effort alongside accuracy, since some studies reported heavier correction work.", "Keep human review on LLM-generated summaries before they reach the record."]
evidence_tier: "T1"
evidence_note: "Peer-reviewed systematic review with a registered protocol. The authors used narrative synthesis because study designs and outcomes varied too much to pool."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Joel Jia Wei Ng and co-authors published this review in BMC Medical Informatics and Decision Making. They searched MEDLINE, Embase and the Cochrane Library for records up to February 16, 2025, looking for studies where clinicians used AI transcription software and reported accuracy, time efficiency or satisfaction. Twenty-nine studies met the criteria, and quality was assessed with QUADAS-2. The review followed PRISMA guidelines and was registered in PROSPERO.

## What went wrong

Performance depended heavily on the setting. Reported word error rates ran from 0.087 in controlled dictation to more than 50% when conversations involved several speakers. F1 scores spanned 0.416 to 0.856. Some studies reported shorter documentation time and more complete notes. Others reported more editing work, inconsistent cost-effectiveness, and errors that persisted with specialized terminology or accented speech. The review also found that newer LLM-based tools offered automated summaries but often still required human review to keep them clinically safe.

## Response and open gaps

This is a literature review, so it reports no fix that the authors built or deployed. The authors name three areas that matter for adoption: domain-specific training, real-time error correction, and interoperability with electronic health records. They ask future research to study next-generation digital scribes that add LLM summarization. The open gap for a deployment team is that a single accuracy figure from one study says little about another clinic. Speaker count, accent, vocabulary and dictation style all change what the clinician has to correct.

## Key takeaways

- Test transcription on conversational and multi-speaker audio, because dictation results do not carry over.
- Count editing effort alongside accuracy, since some studies reported heavier correction work.
- Keep human review on LLM-generated summaries before they reach the record.

## Evidence

**T1**: Peer-reviewed systematic review with a registered protocol. The authors used narrative synthesis because study designs and outcomes varied too much to pool.

## Source

[Joel Jia Wei Ng, Eugene Wang, Xinyan Zhou, Kevin Xiang Zhou, Charlene Xing Le Goh, Gabriel Zheng Ning Sim, Hiang Khoon Tan, Serene Si Ning Goh, Qin Xiang Ng](https://pmc.ncbi.nlm.nih.gov/articles/PMC12220090/) · National University of Singapore · 2025-07-01
