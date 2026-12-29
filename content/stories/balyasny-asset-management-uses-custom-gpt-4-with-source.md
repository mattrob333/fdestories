---
id: "balyasny-asset-management-uses-custom-gpt-4-with-source"
title: "Balyasny Asset Management Uses Custom GPT-4 With Source Citations"
author: "Charlie Flanagan"
organization: "exa.ai"
date: "2024-04-23"
url: "https://exa.ai/library/podcast/dpd68yl15sn/episode/z38jxs2zxhk"
source_type: "interview-podcast"
industries: ["financial-services"]
problem_types: ["hallucination-reliability", "security-compliance-rbac", "evaluation-measurement", "stakeholder-alignment"]
software_types: ["rag-enterprise-search", "copilot-assistant"]
platforms_used: ["openai-gpt-4", "openai", "slack", "azure"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "Balyasny Asset Management runs a centralized Applied AI team. The team empowers analysts and portfolio managers with generative AI tools. The firm uses a customized GPT-4 with safeguards and source citations."
key_takeaways: ["Source citations support trust and verification.", "Retrieval and verification reduce hallucination risk.", "Compliance frameworks enable safe employee use.", "A centralized team can serve technical and non-technical users."]
evidence_tier: "T3"
evidence_note: "Named podcast guest, Head of Applied AI at Balyasny Asset Management."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected analysts to distrust AI answers because of hallucination risk. The team therefore added sources and links so users could verify each answer."
---

## Context

Balyasny Asset Management runs a centralized Applied AI team. The team empowers analysts and portfolio managers with generative AI tools. The firm uses a customized GPT-4 with safeguards and source citations.

## What went wrong

- **Analysts and portfolio managers needed to verify AI-derived insights.** — *Root cause:* Users are critical thinkers and asked how each answer was derived.
- **LLM hallucinations created trust and compliance risk.** — *Root cause:* General LLM hallucination rates and sensitive financial data.
- **Compliance rules for new LLM use were not established.** — *Root cause:* New technology with little precedent.

## How to respond

- **Appended a source to every answer or proactive insight.** — The source gave users a starting point and built trust through verification. Trade-off: Users must check linked documents before acting.
- **Agreed with Microsoft and OpenAI that no data would be used for training or retained.** — The safeguards allowed employee use of customized GPT-4 under privacy and compliance rules.
- **Built retrieval systems and other verification systems.** — The guest stated the firm was confident hallucination frequency was below a half of the research baseline.
- **Worked with a forward-thinking compliance team to set guidance, frameworks, and systems.** — The team could roll out tools in a compliant and safe way.

## Measured outcomes and stack

- **Hallucination frequency**: about 3% of the time → below a half of *(first-hand)*
- **Stack:** models=GPT-4, Open source models, Other foundation model providers | orchestration/RAG=Retrieval systems, Verification systems, Indexing system | enterprise=n/a

## Playbook steps

- Create a centralized Applied AI team to empower other teams.
- Agree on no-training and no-retention terms before employee use.
- Build retrieval and verification systems around the model.
- Append sources and links to every answer and proactive insight.
- Set compliance guidance and frameworks before rollout.
- Offer programmatic access and workflow front ends where users need them.
- **Trap / anti-pattern:** Rolling out answers without sources for critical-thinking users.
- **Trap / anti-pattern:** Ignoring data leakage and compliance concerns for sensitive financial data.
- **Trap / anti-pattern:** Limiting users to one model provider when workflows differ.
- **Ask on scoping call:** Which analyst and portfolio manager workflows need answers versus proactive insights?
- **Ask on scoping call:** What source documents must each answer cite for verification?
- **Ask on scoping call:** What no-training and no-retention terms are required by compliance?
- **Ask on scoping call:** Which model providers and access modes do each team need?

## Key takeaways

- Source citations support trust and verification.

- Retrieval and verification reduce hallucination risk.

- Compliance frameworks enable safe employee use.

- A centralized team can serve technical and non-technical users.

## Evidence

**T3** — Named podcast guest, Head of Applied AI at Balyasny Asset Management.

## Source

[Charlie Flanagan](https://exa.ai/library/podcast/dpd68yl15sn/episode/z38jxs2zxhk) · exa.ai · 2024-04-23
