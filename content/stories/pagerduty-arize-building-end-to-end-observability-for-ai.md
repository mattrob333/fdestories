---
id: "pagerduty-arize-building-end-to-end-observability-for-ai"
title: "How PagerDuty keeps incident questions current in agent tests"
author: "PagerDuty Engineering"
organization: "PagerDuty"
date: "2025-08-13"
url: "https://www.pagerduty.com/eng/pagerduty-arize-building-end-to-end-observability-for-ai-agents-in-production/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "production-monitoring-drift"]
software_types: ["llm-evaluation-harness", "sre-incident-investigation"]
platforms_used: []
engagement_phases: ["evaluation-hardening", "production-rollout"]
summary: "PagerDuty automated reference data collection for time-sensitive questions and compared agent responses across Arize experiments."
key_takeaways: ["Refresh reference counts when the question uses a relative date.", "Compare branch outputs on identical questions and inspect the explanations behind failed grades."]
evidence_tier: "T2"
evidence_note: "PagerDuty describes the transition from manual review to automated tests. The account does not quantify agreement between the judge and human reviewers."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

PagerDuty’s Insights Agent answers questions about operational performance. Users can request monthly incident counts, compare acknowledgement rates across teams or investigate changes in sleep interruptions. Engineers assembled questions with known answers and initially ran them by hand. The same system had to keep working as several teams changed the code concurrently.

## What went wrong

Manual checks took enough time that engineers ran them less often than they wanted. A question about severe incidents during the previous week also has a moving answer. Reusing a count from a prior run could make a correct response look wrong. Teams needed a way to distinguish changes in operational records from changes in agent behavior.

## How they fixed it

PagerDuty built an on-demand script that submits questions individually and captures the replies. For changing answers, it automated collection of the corresponding reference data. A model judge assigns a label and explanation to each result. The shared framework records evaluations on Arize traces and uses experiments to compare runs on identical inputs. Local branch experiments can stay separate from the main trace feed.

## Key takeaways

- Refresh reference counts when the question uses a relative date.
- Compare branch outputs on identical questions and inspect the explanations behind failed grades.

## Evidence

**T2** PagerDuty describes the transition from manual review to automated tests. The account does not quantify agreement between the judge and human reviewers.

## Source

[PagerDuty Engineering](https://www.pagerduty.com/eng/pagerduty-arize-building-end-to-end-observability-for-ai-agents-in-production/) · PagerDuty · 2025-08-13
