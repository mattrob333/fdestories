---
id: "monitoring-openai-and-ai-providers-with-real-time"
title: "Salesforce measures AI provider health with live probes"
author: "Scott Chang and Indira Iyer"
organization: "Salesforce"
date: "2025-04-01"
url: "https://engineering.salesforce.com/detecting-openai-ai-provider-issues-in-under-10-minutes-with-a-new-observability-system/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["production-monitoring-drift", "latency-cost"]
software_types: ["sre-incident-investigation"]
platforms_used: ["salesforce", "salesforce-agentforce", "openai", "azure-openai", "google-gemini", "aws-lambda", "slack"]
engagement_phases: ["production-rollout"]
summary: "Salesforce centralized provider status and direct model probes to detect degradation affecting its AI services before vendor notices or customer reports."
key_takeaways: ["Combine vendor status with real service probes.", "Break down availability by region and model when investigating failures."]
evidence_tier: "T2"
evidence_note: "Salesforce engineers describe their internal monitoring implementation and report incident timing improvements. The excerpt does not provide incident counts used for the outcome claims."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Salesforce's AI Platform Infra Team monitors AI providers used by products including Agentforce. Providers publish service health in different forms. Some expose structured status endpoints and others publish status pages. The team also needs to distinguish a provider-wide signal from a problem affecting a specific region or model.

## What went wrong

Before the dashboard, the team manually checked several vendors. Delayed or inconsistent provider reports meant incidents could first surface through customers. Salesforce describes prior response times of over an hour. Direct probes offered a separate signal, but frequent checks across many services added cost and could make temporary slowdowns look like incidents.

## How they fixed it

The team built a pipeline combining structured status queries, status page collection through AWS Lambda and automated requests to AI models. The dashboard compares provider notices with live traffic and performance measurements and alerts engineers through PagerDuty and Slack. Polling can adjust according to service stability, and work is distributed across Lambda instances. Salesforce reports that response times fell to five to ten minutes.

## Key takeaways

- Combine vendor status with real service probes.
- Break down availability by region and model when investigating failures.

## Evidence

**T2**. Salesforce engineers describe their internal monitoring implementation and report incident timing improvements. The excerpt does not provide incident counts used for the outcome claims.

## Source

[Scott Chang and Indira Iyer](https://engineering.salesforce.com/detecting-openai-ai-provider-issues-in-under-10-minutes-with-a-new-observability-system/) · Salesforce · 2025-04-01
