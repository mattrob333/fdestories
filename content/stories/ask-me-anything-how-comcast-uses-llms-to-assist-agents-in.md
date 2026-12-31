---
id: "ask-me-anything-how-comcast-uses-llms-to-assist-agents-in"
title: "Comcast brings cited answers into live customer support"
author: "Scott Rome, Tianwen Chen, Raphael Tang, Luwei Zhou, Ferhan Ture"
organization: "Comcast"
date: "2024-05-01"
url: "https://arxiv.org/html/2405.00801v1"
source_type: "research-paper"
industries: ["telecom"]
problem_types: ["data-quality-silos", "latency-cost"]
software_types: ["copilot-assistant", "rag-enterprise-search"]
platforms_used: ["haystack"]
engagement_phases: ["data-integration"]
summary: "Comcast built Ask Me Anything into the interface that customer service representatives use while talking to customers."
key_takeaways: ["Measure time at the conversation level for sessions with a search.", "Carry document identifiers and permissions through the retrieval workflow."]
evidence_tier: "T2"
evidence_note: "The arXiv copy of the SIGIR paper reports Comcast internal experiments. Positive feedback came from representatives who used the feature."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Comcast built Ask Me Anything into the interface that customer service representatives use while talking to customers. Representatives submit a question and receive a brief answer with citations to internal material. The feature supports the representative during the conversation.

## What went wrong

The previous search workflow often required representatives to look for information in several places, interpret it against the customer's situation and compose a response consistent with company communication guidelines. That effort added context switching while representatives were handling multiple conversations. Proprietary language and access restrictions shaped the design of a centralized answer feature.

## How they fixed it

Comcast standardized internal documents into text, divided them into chunks with Haystack and stored embeddings with source identifiers. The team added document-level role-based access controls and supplied retrieved snippets to a reader model that produced cited answers. It tested chunking configurations and compared AMA with traditional search. In internal experiments, representatives spent about 10% fewer seconds per conversation that contained a search.

## Key takeaways

- Measure time at the conversation level for sessions with a search.
- Carry document identifiers and permissions through the retrieval workflow.

## Evidence

**T2**. The arXiv copy of the SIGIR paper reports Comcast internal experiments. Positive feedback came from representatives who used the feature.

## Source

[Scott Rome, Tianwen Chen, Raphael Tang, Luwei Zhou, Ferhan Ture](https://arxiv.org/html/2405.00801v1) · Comcast · 2024-05-01
