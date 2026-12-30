---
id: "fujitsu-four-stage-pipeline-cuts-after-call-work-from-6-3"
title: "Fujitsu four-stage pipeline cuts after-call work from 6.3 to 3.1 minutes"
author: "Dippu Kumar Singh"
organization: "Fujitsu via TalksIntel AI"
date: "unknown"
url: "https://talksintel.ai/ai-ml/conferences/aie-eu-2026/voiceops-ifying-low-latency-intelligence-extraction-from-messy-audio-streams/"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["latency-cost", "data-quality-silos", "hallucination-reliability"]
software_types: ["voice-ai", "customer-support-automation"]
platforms_used: []
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "Fujitsu built a four-stage pipeline for contact center calls. It captures stereo audio, filters noise, masks PII, transcribes speech, and generates structured JSON for CRM fields. Average after-call work fell from 6.3 minutes to 3.1 minutes across 500 seats."
key_takeaways: ["Stereo separation and PII masking precede reliable LLM summarization.", "Structured JSON output improves data consistency over memory-based notes.", "STT accuracy limits LLM quality on heavy accents and poor audio."]
evidence_tier: "T5"
evidence_note: "Secondary TalksIntel summary of Dippu Kumar Singh's (Fujitsu) AI Engineer Europe 2026 talk; metrics not independently verified."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected operators to spend most time talking to customers. In reality, after-call work averaged 6.3 minutes, nearly equal to the 6.5 minute average call."
---

## Context

Fujitsu built a four-stage pipeline for contact center calls. It captures stereo audio, filters noise, masks PII, transcribes speech, and generates structured JSON for CRM fields. Average after-call work fell from 6.3 minutes to 3.1 minutes across 500 seats.

## What went wrong

- **After-call work took 6.3 minutes per call and matched call duration.** — *Root cause:* Operators typed notes from memory after each call.
- **Speech-to-text errors on domain terms and poor audio limited downstream LLM output.** — *Root cause:* Heavy accents, poor audio quality, and similar terms such as term life versus term right.
- **PII masking added latency and architectural overhead.** — *Root cause:* Credit card numbers and PII had to be masked before data reached the LLM.
- **API token costs were high for long transcripts during scaling.** — *Root cause:* Initial processing of 20-minute transcripts used many tokens.

## How they fixed it

- **Split stereo audio into agent and customer channels and filter back-office chatter.** — Separated channels gave cleaner input for transcription and summarization. Trade-off: Added capture and buffer management complexity.
- **Mask credit card numbers and PII before data reached the LLM.** — Protected sensitive data before generative processing. Trade-off: Added latency and architectural overhead.
- **Use domain-specific dictionaries and inverse text normalization in speech-to-text.** — Converted spoken amounts to $5,000 format and improved term accuracy. Trade-off: Required domain tuning for insurance terms.
- **Use few-shot prompts to output bullet lists for customer inquiry and operator action, plus intent classification and hallucination checks.** — Produced standardized, logic-based output that mapped to CRM fields. Trade-off: Required a predefined list of call reasons.

## Measured outcomes and stack

- **Average after-call work time**: 6.3 minutes → 3.1 minutes *(unverified)*
- **Speech-to-text accuracy target**: above 90% *(unverified)*
- **Deployment scale**: 500 seats *(unverified)*
- **Stack:** models=n/a | orchestration/RAG=four-stage low latency pipeline, few-shot prompts, hallucination checks | enterprise=CRM

## Playbook steps

- Capture stereo audio and split agent and customer channels.
- Filter noise and mask PII before LLM processing.
- Transcribe with domain dictionaries and inverse text normalization.
- Generate structured JSON with few-shot prompts and hallucination checks.
- Map structured output directly to CRM fields.
- **Trap / anti-pattern:** Send raw audio or unmasked PII to the LLM.
- **Trap / anti-pattern:** Rely on operator memory for summaries and data entry.
- **Trap / anti-pattern:** Use generic dictionaries for domain terms such as term life.
- **Ask on scoping call:** What is current after-call work time per call?
- **Ask on scoping call:** What PII appears in calls and where must masking occur?
- **Ask on scoping call:** What domain terms must speech-to-text distinguish?
- **Ask on scoping call:** What CRM fields must structured output populate?

## Key takeaways

- Stereo separation and PII masking precede reliable LLM summarization.

- Structured JSON output improves data consistency over memory-based notes.

- STT accuracy limits LLM quality on heavy accents and poor audio.

## Evidence

**T5** — Secondary TalksIntel summary of Dippu Kumar Singh's (Fujitsu) AI Engineer Europe 2026 talk; metrics not independently verified.

## Source

[Dippu Kumar Singh](https://talksintel.ai/ai-ml/conferences/aie-eu-2026/voiceops-ifying-low-latency-intelligence-extraction-from-messy-audio-streams/) · Fujitsu via TalksIntel AI · unknown
