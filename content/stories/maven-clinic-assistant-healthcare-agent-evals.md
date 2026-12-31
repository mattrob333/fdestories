---
id: "maven-clinic-assistant-healthcare-agent-evals"
title: "Why Maven Clinic accepted nine passes in ten for many tool calls and withheld benefits answers"
author: "William Horton (via Hugo Bowne-Anderson)"
organization: "Maven Clinic"
date: "2026-07-17"
url: "https://hugobowne.substack.com/p/building-an-enterprise-ai-agent-for"
source_type: "interview-podcast"
industries: ["healthcare"]
problem_types: ["evaluation-measurement", "hallucination-reliability", "workflow-orchestration"]
software_types: ["copilot-assistant", "agentic-workflow", "llm-evaluation-harness"]
platforms_used: []
engagement_phases: ["evaluation-hardening", "security-governance", "production-rollout"]
summary: "Maven Clinic turned early assistant conversations into regression tests and set release thresholds according to the consequences of each error. William Horton accepted nine passes in ten for many low-cost tool failures. Maven withheld fertility-benefits answers that could influence decisions worth tens of thousands of dollars."
key_takeaways: ["Set a release threshold for each capability based on the consequences of failure.", "Use code to check exact claims and tool calls wherever possible.", "Calibrate model judges against human labels for qualitative evaluations.", "Turn unexpected production conversations into regression cases."]
evidence_tier: "T3"
evidence_note: "This entry relies on host Hugo Bowne-Anderson’s published episode notes from an interview with Maven Clinic staff AI engineer William Horton, not a full transcript. The account is self-reported and has no independent verification of clinical or operational outcomes."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

On the day Maven Assistant reached its first external users, staff AI engineer William Horton spent much of his time reading chat traces. By the following day, he could describe how unexpected replies were already changing the product and its tests. The episode notes were published on July 17, 2026 and do not give the launch date.

The assistant helped Maven Clinic members find providers, manage appointments, navigate the platform and get basic health information. A lead agent routed requests to four specialists with a combined set of 15 to 20 tools.

## What went wrong

In one response, the assistant claimed it was “made by Google.” The team had a specific statement it could look for the next time it ran a test.

Other mistakes were harder to evaluate. A tool call could be checked against an expected action. Assessing the clinical accuracy of an answer required judgment. Early conversations also exposed weaknesses in the models Maven used to judge responses.

The consequences varied just as much. Horton was willing to accept nine successful runs out of ten for many tool-call evaluations where a failure cost little. A wrong answer about fertility benefits could influence a member’s decision involving tens of thousands of dollars.

## How they fixed it

Maven turned the false attribution into a simple string check and verified tool calls in code. For clinical accuracy and other questions without a single exact answer, the team used language models as judges and calibrated them against human labels.

The team converted unexpected conversations into regression cases and reused real opening messages to make simulated users more realistic.

Release decisions followed the risk of each capability. Maven withheld benefits answers. Hard guardrails ran before requests were routed to specialists. Language about self-harm went directly to human support.

## Key takeaways

- Set a release threshold for each capability based on the consequences of failure.
- Use code to check exact claims and tool calls wherever possible.
- Calibrate model judges against human labels for qualitative evaluations.
- Turn unexpected production conversations into regression cases.

## Evidence

**T3** — This entry relies on host Hugo Bowne-Anderson’s published episode notes from an interview with Maven Clinic staff AI engineer William Horton, not a full transcript. The account is self-reported and has no independent verification of clinical or operational outcomes.

## Source

[William Horton (via Hugo Bowne-Anderson)](https://hugobowne.substack.com/p/building-an-enterprise-ai-agent-for) · Maven Clinic · 2026-07-17
