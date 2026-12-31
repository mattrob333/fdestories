---
id: "inside-doordash-s-one-click-simulation-and-evaluation"
title: "DoorDash replays support conversations before release"
author: "Chenran Gong, Aditi Bamba"
organization: "DoorDash"
date: "2026-06-01"
url: "https://careersatdoordash.com/blog/doordashs-one-click-simulation-and-evaluation-platform-for-support-chatbots/"
source_type: "engineering-blog"
industries: ["retail-ecommerce"]
problem_types: ["evaluation-measurement", "production-monitoring-drift"]
software_types: ["customer-support-automation", "llm-evaluation-harness"]
platforms_used: []
engagement_phases: ["evaluation-hardening"]
summary: "DoorDash built a simulation platform that exercises its support chatbot through multi-turn customer conversations and mocked back-end services."
key_takeaways: ["Preserve the link between each simulation and the source scenario.", "Mock the dependencies that shape the conversation, including order state."]
evidence_tier: "T2"
evidence_note: "The DoorDash engineering account describes the internal platform and reports outcomes from simulated conversations."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

DoorDash built a simulation platform that exercises its support chatbot through multi-turn customer conversations and mocked back-end services. The system derives scenarios from historical support conversations, including issues with items, deliveries, subscriptions and policy exceptions.

## What went wrong

The team previously released changes to a small percentage of live traffic and reviewed transcripts manually. The wait for traffic slowed iteration, and rare escalations and data-dependent failures were hard to sample. Changes in prompts, retrieval, the knowledge base or underlying infrastructure could interact in ways that isolated tests missed.

## How they fixed it

An offline pipeline extracts the customer story, behavior and delivery context from each source transcript into a replayable scenario. A customer simulator drives the conversation while a mock server provides consistent tool and context responses. An evaluation framework grades the completed transcript, and a dashboard lets teams compare versions and investigate regressions. The authors use escalation rates as one check on simulation realism.

## Key takeaways

- Preserve the link between each simulation and the source scenario.
- Mock the dependencies that shape the conversation, including order state.

## Evidence

**T2**. The DoorDash engineering account describes the internal platform and reports outcomes from simulated conversations.

## Source

[Chenran Gong, Aditi Bamba](https://careersatdoordash.com/blog/doordashs-one-click-simulation-and-evaluation-platform-for-support-chatbots/) · DoorDash · 2026-06-01
