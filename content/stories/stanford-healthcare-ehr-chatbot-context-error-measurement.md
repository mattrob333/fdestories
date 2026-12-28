---
id: "stanford-healthcare-ehr-chatbot-context-error-measurement"
title: "Stanford Healthcare EHR Chatbot: Context, Error Measurement, and Automation ROI"
author: "Nigam Haresh Shah"
organization: "Stanford Healthcare"
date: "2026-11-29"
url: "https://exa.ai/library/podcast/4m7jkbqw61q/episode/q3szv300q48"
source_type: "interview-podcast"
industries: ["healthcare"]
problem_types: ["legacy-integration", "evaluation-measurement", "latency-cost", "user-adoption-change-mgmt", "unstructured-documents"]
software_types: ["copilot-assistant", "clinical-workflow-automation", "rag-enterprise-search"]
platforms_used: ["epic", "openai", "palantir-foundry", "azure"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "Stanford built a sandbox, then Secure GPT, then observed use for six months. Three of the top five uses required medical information in context. The team then built a prototype, pilot, and rollout that placed the patient record in context inside Epic."
key_takeaways: ["Context in the EHR mattered more than a standalone chat box.", "Measure and quantify errors before debating good or bad.", "Batch automations showed clearer ROI than time-saved claims.", "Appropriate site routing produced recognized saving or net revenue."]
evidence_tier: "T3"
evidence_note: "Named Stanford professor as podcast guest discussing first-hand work."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected users could find and paste the right Epic information into a standalone chat interface. In practice, Epic search was too complex, so the record had to be in context inside the EHR."
---

## Context

Stanford built a sandbox, then Secure GPT, then observed use for six months. Three of the top five uses required medical information in context. The team then built a prototype, pilot, and rollout that placed the patient record in context inside Epic.

- **Other tools mentioned:** Secure GPT

## What went wrong

- **Standalone chat required manual paste of context.** — *Root cause:* Finding the right information inside Epic is itself a challenge.
- **Medical records are very large in token terms.** — *Root cause:* The largest record found was 38 million tokens.
- **Error rate and trust were hard to judge.** — *Root cause:* Most other systems cannot even give you the error rate.
- **Ambient scribe value was overstated.** — *Root cause:* Technology paid off technical debt that should not have existed.

## How to respond

- **Observed Secure GPT use anonymously for about six months.** — Use data showed three of top five uses needed medical information in context. Trade-off: Required a standalone interface before EHR integration.
- **Built prototype, then pilot, then rollout inside Epic.** — Patient record was in context during the conversation. Trade-off: Required EHR integration work.
- **Measured and quantified error rate.** — Being able to measure and quantify is step one. Trade-off: Measurement alone does not fix errors.
- **Automated appropriate site routing using an existing guideline.** — Three to four patients a day are now routed appropriately. Trade-off: Manual process replacement required automation build.

## Measured outcomes and stack

- **Ambient scribe time saved and cost**: six minutes saved, $200 cost *(first-hand)*
- **Largest medical record size**: 38 million tokens *(first-hand)*
- **Appropriate routing volume**: manual process → three to four patients a day *(first-hand)*
- **Appropriate routing annual value**: $3-4 million a year *(first-hand)*
- **FY26 operating cost vs value for automations and UI**: $6.3 million cost, $12 million value *(first-hand)*
- **Stack:** models=ChatGPT-era large language model | orchestration/RAG=patient record in context | enterprise=Epic EHR

## Playbook steps

- Start with a sandbox to try the technology.
- Build a standalone interface and observe real use anonymously.
- Check which uses require enterprise data in context.
- Move the interface into the EHR with the record in context.
- Measure error rate before claiming trust.
- Monitor errors over time for the local use case.
- **Trap / anti-pattern:** Expect users to find and paste Epic context manually.
- **Trap / anti-pattern:** Focus on training your own language model instead of error measurement.
- **Trap / anti-pattern:** Claim ambient scribes save large time without checking cost and effect.
- **Trap / anti-pattern:** Assume putting technology in causes adoption and mastery overnight.
- **Ask on scoping call:** Which top uses require patient record context?
- **Ask on scoping call:** How large are records in tokens for this use case?
- **Ask on scoping call:** How will error rate be measured and monitored over time?
- **Ask on scoping call:** Which automations have hard financial ROI?
- **Ask on scoping call:** What manual guideline already exists for routing?

## Key takeaways

- Context in the EHR mattered more than a standalone chat box.

- Measure and quantify errors before debating good or bad.

- Batch automations showed clearer ROI than time-saved claims.

- Appropriate site routing produced recognized saving or net revenue.

## Evidence

**T3** — Named Stanford professor as podcast guest discussing first-hand work.

## Source

[Nigam Haresh Shah](https://exa.ai/library/podcast/4m7jkbqw61q/episode/q3szv300q48) · Stanford Healthcare · 2026-11-29 · Transcript via Exa Podcast Library
