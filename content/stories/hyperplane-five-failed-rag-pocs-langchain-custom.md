---
id: "hyperplane-five-failed-rag-pocs-langchain-custom"
title: "Three failed RAG projects, from framework lock-in to an overbuilt rewrite"
author: "Alexandru Vesa"
organization: "Cube Digital"
date: "2024-12-26"
url: "https://thehyperplane.substack.com/p/all-you-know-about-rag-is-a-lie"
source_type: "postmortem"
industries: ["horizontal-enterprise"]
problem_types: ["dependency-lock-in", "data-quality-silos", "hallucination-reliability", "latency-cost", "security-compliance-rbac", "handoff-maintainability"]
software_types: ["rag-enterprise-search"]
platforms_used: ["langchain", "qdrant"]
engagement_phases: ["prototype-poc", "data-integration", "production-rollout"]
summary: "Alexandru Vesa reports five failed attempts to launch a retrieval-augmented generation system in twelve months. Three projects illustrate framework breakage and data leaks, custom connector problems, and a microservice redesign where retrieval and answer quality remained unresolved."
key_takeaways: ["Define the business question a prototype must answer before choosing its architecture.", "Check document parsing and generated references against the source material.", "Test concurrent use and confidential data handling before a production rollout.", "Budget for monitoring, compliance and maintenance alongside development."]
evidence_tier: "T3"
evidence_note: "Alexandru Vesa reports five unsuccessful attempts and describes three in detail. Clients are unnamed, Cube Digital sells AI development services, and there is no independent verification or measured result from a successful replacement."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Over twelve months, Alexandru Vesa made five attempts to launch a working retrieval-augmented generation system. Some stalled during prototyping. Others failed when scaling problems appeared. All five were eventually abandoned.

Vesa describes three of those projects in detail. Each took a different approach to how much of the system the team should build and control itself.

## What went wrong

The first project used LangChain. A single user could run the prototype, but concurrent requests exposed latency and resource allocation problems. Library updates repeatedly broke integrations with the vector database and language model. Generated responses also exposed sensitive user information, raising compliance concerns that blocked progress.

On another project, the team wrote its own connectors for Google Drive, Outlook, PDFs and wikis. Hidden PDF metadata disrupted chunking. Outlook attachments arrived in unexpected formats. Wiki pages lacked consistent structure. The team was also debugging distributed processing with Ray and learning the low-level Qdrant SDK.

Even with that investment in document processing, the model cited documents that did not exist. Prompt adjustments helped only marginally.

The third project split embeddings, chunking, retrieval, generation and security checks into separate services. Once the system reached production, incorrect indexing, unexpected search results and fabricated answers persisted. Tracing a failure across services could take hours or days. Changes in business requirements often meant revisiting several services at once.

## How to respond

Vesa recommends starting with a specific business problem and deciding which parts of retrieval and generation the prototype needs to prove. He would defer distributed processing and elaborate service boundaries until the business case justified them.

In hindsight, he thought a simpler application might have let the team investigate failures and adapt to changing requirements faster. He also recommends planning explicitly for the expertise, time and operating costs needed to handle scale, security and maintenance before committing to production.

## Key takeaways

- Define the business question a prototype must answer before choosing its architecture.
- Check document parsing and generated references against the source material.
- Test concurrent use and confidential data handling before a production rollout.
- Budget for monitoring, compliance and maintenance alongside development.

## Evidence

**T3** — Alexandru Vesa reports five unsuccessful attempts and describes three in detail. Clients are unnamed, Cube Digital sells AI development services, and there is no independent verification or measured result from a successful replacement.

## Source

[Alexandru Vesa](https://thehyperplane.substack.com/p/all-you-know-about-rag-is-a-lie) · Cube Digital · 2024-12-26
