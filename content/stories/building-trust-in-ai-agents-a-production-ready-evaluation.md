---
id: "building-trust-in-ai-agents-a-production-ready-evaluation"
title: "Catching confident wrong numbers in an AWS internal sales agent system"
author: "Rui Li, Alok Singh, Bharathi Srinivasan, Chandana Srinivas, Mihir Gadgil, Madhu Samhitha Vangara"
organization: "Amazon Web Services"
date: "2026-10-16"
url: "https://aws.amazon.com/blogs/machine-learning/building-trust-in-ai-agents-a-production-ready-evaluation-framework-with-amazon-bedrock-agentcore/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["hallucination-reliability", "evaluation-measurement", "production-monitoring-drift", "semantic-business-logic"]
software_types: ["agentic-workflow", "text-to-sql-analytics", "llm-evaluation-harness"]
platforms_used: ["aws-bedrock-agentcore", "aws-bedrock", "aws-lambda", "redshift"]
engagement_phases: ["evaluation-hardening", "production-rollout"]
summary: "Before launch, an AWS sales agent reported $410.08 as $410.08 Million and offered an unsupported revenue estimate while monitoring stayed green. The team built a continuous evaluation loop on Amazon Bedrock AgentCore."
key_takeaways: ["Uptime monitoring shows that a system responded, not whether the answer was right.", "Ship data, tool and prompt changes together and test the mismatch window.", "Evaluate after upstream data refreshes as well as after code releases."]
evidence_tier: "T2"
evidence_note: "A first-party AWS post about its own internal system with concrete pre-launch errors. It also promotes AWS services."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

The AWS Sales, Marketing, and Global Services Operations team built a multi-agent system so field sellers and sales leaders can ask business questions in plain English from Amazon Quick. Sub-agents cover performance insights, customer intelligence and text-to-SQL, with answers scoped by territory and role-level security. Sellers use the numbers to plan accounts and prepare customer meetings.

## What went wrong

Pre-launch evaluation of the Customer Insights Agent found $410.08 of three-month service revenue reported as $410.08 Million, sales revenue labeled as excluding adjustments, an annual recurring revenue estimate absent from the data, and the agent's own calculations presented as sourced facts. Monitoring stayed green throughout. In one pre-production test, a window where a data change, tool change and paired prompt update landed apart dropped the pass rate from 78% to 38%. Upstream pipelines also refresh data weekly without any release.

## How they fixed it

The team built a continuous quality loop around Amazon Bedrock AgentCore Evaluations, described as a nine-stage framework from first commit to production. It includes CI/CD regression gates, canary scoring, drift detection and automated feedback, with custom evaluators on AWS Lambda, Guardrails for safety, CloudWatch for metrics and tracing, and S3 and Redshift for evaluation results. The aim is to show whether answers are grounded and correct and to trace each failure to data, prompt or code. The cited errors were caught before launch.

## Key takeaways

- Uptime monitoring shows that a system responded, not whether the answer was right.
- Ship data, tool and prompt changes together and test the mismatch window.
- Evaluate after upstream data refreshes as well as after code releases.

## Evidence

**T2** — A first-party AWS post about its own internal system with concrete pre-launch errors. It also promotes AWS services.

## Source

[Rui Li, Alok Singh, Bharathi Srinivasan, Chandana Srinivas, Mihir Gadgil, Madhu Samhitha Vangara](https://aws.amazon.com/blogs/machine-learning/building-trust-in-ai-agents-a-production-ready-evaluation-framework-with-amazon-bedrock-agentcore/) · Amazon Web Services · 2026-10-16
