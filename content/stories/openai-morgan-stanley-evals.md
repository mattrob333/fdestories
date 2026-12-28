---
id: "openai-morgan-stanley-evals"
title: "How Morgan Stanley advisors graded summaries"
author: "OpenAI (customer story with Morgan Stanley)"
organization: "OpenAI / Morgan Stanley"
date: "unknown"
url: "https://openai.com/customer-stories/morgan-stanley"
source_type: "case-study"
industries: ["financial-services"]
problem_types: ["evaluation-measurement", "hallucination-reliability", "security-compliance-rbac", "data-quality-silos", "user-adoption-change-mgmt"]
software_types: ["rag-enterprise-search", "copilot-assistant"]
platforms_used: ["openai", "openai-gpt-4", "salesforce"]
engagement_phases: ["evaluation-hardening", "production-rollout", "adoption-training", "handoff-maintenance"]
summary: "OpenAI describes working with advisors on an internal knowledge assistant. A plausible summary can omit a condition that changes the advice."
key_takeaways: ["Have advisors and prompt engineers grade answers against the same source documents.", "Include an example where a single omitted exception changes the result."]
evidence_tier: "T3"
evidence_note: "OpenAI reports that advisors helped grade summaries. The evaluation criteria reflect Morgan Stanley’s documents and users."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Morgan Stanley Wealth Management embedded GPT-4 into advisor workflows to give financial advisors faster access to the firm's intellectual capital. The OpenAI customer story frames the deployment around a robust evaluation framework: evals tested every use case before deployment, measured model performance against real-world use cases, and guided improvements with expert feedback at every step. The page is undated in the rendered article; the underlying rollout is documented elsewhere as fully launched in September 2023, with 98% of advisor teams reporting adoption by June 2024.

## What went wrong

- **Trust under strict quality and compliance standards.** Rolling out AI in financial services required confidence the technology would deliver outsized value while meeting strict standards for quality and reliability.
- **A large, expanding document corpus.** Retrieval had to scale from an initial set to a corpus of 100,000 documents and handle multilingual clients.
- **Privacy and training-data concerns.** Advisors' first question was whether firm information would be used to train public ChatGPT.
- **Advisor skepticism about accuracy.** Summaries of research and meeting notes had to be graded for accuracy and coherence before advisors would rely on them.

## How they fixed it

- **Summarization evals graded by advisors and prompt engineers.** The team tested how effectively the model condensed intellectual capital and process-driven content, refining prompts from expert grades.
- **Translation evals and retrieval tuning.** As the system expanded, the team added translation evals for multilingual clients and worked with OpenAI to fine-tune retrieval methods. David Wu, Head of Firmwide AI Product & Architecture Strategy, reports going from being able to answer 7,000 questions to effectively answering any question from a corpus of 100,000 documents.
- **Daily regression testing.** Quality assurance was integrated into the eval framework: daily testing with a regression suite of sample questions identified weaknesses and improved compliant outputs.
- **Zero data retention.** OpenAI's zero-data-retention policy addressed the security concern directly; Wu calls the willingness to ensure zero data retention "really impactful."
- **Human review kept in the loop for Debrief.** AI @ Morgan Stanley Debrief turns consented Zoom recordings into client notes integrated into CRM systems and draft follow-ups; advisors review and adjust outputs before finalizing. Eval datasets representing various meeting types rigorously tested capture of critical action items without introducing errors.

## Playbook steps

1. Build the eval framework before deployment, and test every use case against it.
2. Grade model outputs with domain experts (advisors, prompt engineers), not just automated metrics.
3. Start with three targeted goals: faster information retrieval, automating repetitive tasks (summarizing research), and client-tailored insights.
4. Keep a daily regression suite of sample questions as the system grows.
5. Treat privacy guarantees (e.g., zero data retention) as adoption infrastructure, not legal boilerplate.
6. For workflow automation (Debrief), keep the human as reviewer/editor of AI drafts, and eval for error-free capture of action items by meeting type.
7. Use the eval flywheel to scale: Assistant success led to Debrief and to scaling Assistant functionality to institutional securities.

## Key takeaways

- Reported outcomes: over 98% of advisor teams actively use the Assistant; access to documents jumped from 20% to 80%, reducing search time; advisors spend more time on client relationships.
- Evals are adoption infrastructure in regulated industries: quality and reliability focus produced tools employees want to use.
- Retrieval tuning is a joint vendor-customer loop — Morgan Stanley and OpenAI iterated on retrieval methods together based on eval evidence.
- Advisor quote: "Now, advisors can engage clients on topics they haven't discussed before because the friction between knowledge and communication has gone to zero." (Jeff McMillan, Head of Firmwide AI)

## Evidence

**T3** — OpenAI reports that advisors helped grade summaries. The evaluation criteria reflect Morgan Stanley’s documents and users.

## Source

[OpenAI (customer story with Morgan Stanley)](https://openai.com/customer-stories/morgan-stanley) · OpenAI / Morgan Stanley · unknown
