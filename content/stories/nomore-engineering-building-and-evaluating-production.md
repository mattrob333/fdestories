---
id: "nomore-engineering-building-and-evaluating-production"
title: "A Polish appointment voice agent moves from custom telephony to Vapi"
author: "ZenML"
organization: "ZenML"
date: "unknown"
url: "https://www.zenml.io/llmops-database/building-and-evaluating-production-voice-agents-from-custom-infrastructure-to-platform-solutions"
source_type: "case-study"
industries: ["healthcare"]
problem_types: ["latency-cost", "model-capability-gaps", "workflow-orchestration"]
software_types: ["voice-ai", "clinical-workflow-automation"]
platforms_used: ["twilio", "vapi"]
engagement_phases: ["prototype-poc", "evaluation-hardening"]
summary: "ZenML describes a Polish primary-care scheduling team that built and tested a custom voice stack before choosing Vapi for agent logic and evaluation control."
key_takeaways: ["Test timing with prerecorded pauses and interruptions.", "Evaluate language quality and agent control alongside platform latency."]
evidence_tier: "T5"
evidence_note: "ZenML summarizes work by Nomore Engineering. The supplied case study does not include raw timing traces or clinical deployment outcomes."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

In the ZenML account, Nomore Engineering explored a phone agent for booking primary-care appointments in Poland. Patients could struggle to reach receptionists during peak periods. The team tested a hosted voice service and built a custom pipeline combining speech recognition, a language model, speech synthesis and voice activity detection. Twilio Media Streams handled the telephony integration.

## What went wrong

The initial hosted option had limitations in Polish language support, model intelligence and cost. The custom pipeline let the team address conversation details but required engineering the orchestration of interruptions, mid-sentence pauses and brief listener acknowledgments. The platform comparisons also surfaced a trade-off between response latency and the ability to control and evaluate the agent logic.

## How they fixed it

The team implemented a conversation orchestrator and used recorded audio and timing assertions for automated tests. It also built a simulator that exercised the voice workflow locally without using paid Twilio calls. After assessing the costs of maintaining the full stack and comparing platform candidates, it chose Vapi. The source reports that the selected option gave the team more control over the language model and evaluations.

## Key takeaways

- Test timing with prerecorded pauses and interruptions.
- Evaluate language quality and agent control alongside platform latency.

## Evidence

**T5**. ZenML summarizes work by Nomore Engineering. The supplied case study does not include raw timing traces or clinical deployment outcomes.

## Source

[ZenML](https://www.zenml.io/llmops-database/building-and-evaluating-production-voice-agents-from-custom-infrastructure-to-platform-solutions) · ZenML · unknown
