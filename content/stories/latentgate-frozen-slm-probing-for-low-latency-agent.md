---
id: "latentgate-frozen-slm-probing-for-low-latency-agent"
title: "LatentGate: Frozen SLM Probing for Low-Latency Agent Routing"
author: "Shivam Ratnakar, Abhiroop Talasila, Vinayak K Doifode"
organization: "University of Southern California"
date: "2026-01-01"
url: "https://doi.org/10.18653/v1/2026.acl-industry.153"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["latency-cost", "evaluation-measurement", "model-capability-gaps"]
software_types: ["model-routing", "agentic-workflow"]
platforms_used: ["openai", "google-gemini", "openai-gpt-4", "mcp", "github"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening"]
summary: "LatentGate routes queries to 100 enterprise agents with a frozen small language model. It extracts mean-pooled hidden states, applies PCA-whitening, and trains a linear probe. The method reached 80.0% out-of-domain accuracy at about 28ms on a T4 GPU."
key_takeaways: ["Whitening frozen SLM hidden states improved routing over embedding baselines by 13-22 absolute points.", "A linear probe can route at sub-100ms latency without LLM generation.", "Out-of-domain accuracy dropped 18.8 points from in-domain, so test paraphrased queries."]
evidence_tier: "T2"
evidence_note: "Named university authors report first-hand benchmark results in an ACL Industry paper."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected embedding similarity to separate agents that share vocabulary. Raw hidden states instead showed an intra-class versus inter-class cosine gap of only 0.005, so cosine routing was nearly nondiscriminative."
---

## Context

LatentGate routes queries to 100 enterprise agents with a frozen small language model. It extracts mean-pooled hidden states, applies PCA-whitening, and trains a linear probe. The method reached 80.0% out-of-domain accuracy at about 28ms on a T4 GPU.



- **Other tools mentioned:** Qwen-2.5-1.5B-Instruct, Qwen-0.5B, GPT-4.1-nano, Gemini 2.5 Flash, T4 GPU

## What went wrong

- **Embedding routers collapsed semantically similar but functionally distinct agents.** — *Root cause:* Representation anisotropy clustered hidden states in a narrow cone and degraded cosine similarity.
- **Prompt-based LLM routers degraded as agent count grew to 100.** — *Root cause:* Prompt expansion increased latency and cost, and accuracy fell to 70-77%.

## How to respond

- **Extract hidden states from a frozen SLM and apply PCA-whitening before classification.** — Whitening spread representations and restored discriminability between fine-grained agent roles. Trade-off: Requires a training set of agent-specific queries and a probe retraining step.
- **Train a lightweight linear probe on whitened features instead of generating with an LLM.** — Classification added only a negligible O(Ck) term and kept the forward pass independent of agent count. Trade-off: Probe accuracy depends on backbone capacity; Qwen-0.5B lacked capacity.

## Measured outcomes and stack

- **Out-of-domain accuracy at 100 agents**: 70-77% for prompt-based routing → 80.0% *(first-hand)*
- **End-to-end routing latency**: 2075ms for GPT-4.1 → 28ms *(first-hand)*
- **In-domain accuracy**: 98.8% *(first-hand)*
- **CLINC150 accuracy**: 92.9% *(first-hand)*
- **Trainable parameters with 1.5B backbone**: 38K *(first-hand)*
- **Stack:** models=Qwen-2.5-1.5B-Instruct, GPT-4.1, GPT-4.1-nano, Gemini 2.5 Flash | orchestration/RAG=Frozen SLM hidden-state extraction, Mean pooling, PCA-whitening, Linear probe | enterprise=n/a

## Playbook steps

- Measure intra-class versus inter-class cosine similarity on raw hidden states.
- Select an interior SLM layer by cross-validated sweep.
- Mean-pool hidden states and apply PCA-whitening.
- Train a linear probe for agent classification.
- Benchmark latency and accuracy at the target agent count against prompt-based and embedding baselines.
- **Trap / anti-pattern:** Do not assume cosine similarity separates agents that share vocabulary.
- **Trap / anti-pattern:** Do not scale prompt-based routing to hundreds of agents without measuring latency and accuracy degradation.
- **Trap / anti-pattern:** Do not use a too-small backbone; Qwen-0.5B lacked capacity.
- **Ask on scoping call:** How many agents must the router support at launch?
- **Ask on scoping call:** What is the maximum acceptable routing latency?
- **Ask on scoping call:** Do you have labeled queries for each agent role?
- **Ask on scoping call:** How often will new agents be added?

## Key takeaways

- Whitening frozen SLM hidden states improved routing over embedding baselines by 13-22 absolute points.

- A linear probe can route at sub-100ms latency without LLM generation.

- Out-of-domain accuracy dropped 18.8 points from in-domain, so test paraphrased queries.

## Evidence

**T2** — Named university authors report first-hand benchmark results in an ACL Industry paper.

## Source

[Shivam Ratnakar, Abhiroop Talasila, Vinayak K Doifode](https://doi.org/10.18653/v1/2026.acl-industry.153) · University of Southern California · 2026-01-01
