---
id: "multimodal-cognitive-architecture-with-local-generative"
title: "Voice access to concrete plant data on edge hardware"
author: "Fernando Hidalgo-Castelo, Antonio Guerrero-González, Francisco García-Córdova, Francisco Lloret-Abrisqueta, Carlos Torregrosa Bonet"
organization: "Frumecar"
date: "2025-12-11"
url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12736482/"
source_type: "research-paper"
industries: ["manufacturing"]
problem_types: ["data-quality-silos", "legacy-integration", "latency-cost"]
software_types: ["voice-ai"]
platforms_used: []
engagement_phases: ["data-integration"]
summary: "In experimental validation at Frumecar S.L., researchers tested a local voice interface for looking up information across production and business systems."
key_takeaways: ["Test cross-system questions as well as single-system lookups.", "Measure thermal headroom and total response time on the target device."]
evidence_tier: "T1"
evidence_note: "The Sensors paper reports experimental validation at Frumecar S.L., including a 30-minute autonomous trial with 39 successful queries."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

In experimental validation at Frumecar S.L. (Murcia, Spain), the researchers tested a local voice interface for looking up information across production and business systems. An operator could ask in Spanish about an order and receive an answer without navigating the interfaces that held the underlying records.

## What went wrong

The authors note that manual lookup in concrete plants generally takes 15 to 30 minutes and requires staff to know which parts of the automation stack hold the relevant information. The ERP, manufacturing execution system, supervisory controls and field sensors used different interfaces and protocols. Operators sometimes had to leave their supervision duties to use a workstation.

## How they fixed it

The researchers ran a quantized Mistral model on a Raspberry Pi 5 and integrated access through OPC UA, MQTT and REST. The model interpreted a spoken request and directed the query to the relevant layer. Mean response times ranged from 14.19 seconds for simple queries to 23.24 seconds for complex multilevel queries. The team also monitored temperatures and communication latency.

## Key takeaways

- Test cross-system questions as well as single-system lookups.
- Measure thermal headroom and total response time on the target device.

## Evidence

**T1**. The Sensors paper reports experimental validation at Frumecar S.L., including a 30-minute autonomous trial with 39 successful queries.

## Source

[Fernando Hidalgo-Castelo, Antonio Guerrero-González, Francisco García-Córdova, Francisco Lloret-Abrisqueta, Carlos Torregrosa Bonet](https://pmc.ncbi.nlm.nih.gov/articles/PMC12736482/) · Frumecar · 2025-12-11
