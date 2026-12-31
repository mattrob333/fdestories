---
id: "always-on-grounded-and-going-agentic-how-tgs-built-scout"
title: "TGS builds a cited support agent across scattered troubleshooting knowledge"
author: "Elizabeth Chen, Ali Khoja, Fabio Santana, Hayden Faw, Constantine Vavourakis"
organization: "TGS"
date: "2026-11-12"
url: "https://aws.amazon.com/blogs/industries/always-on-grounded-and-going-agentic-how-tgs-built-scout-on-aws-quick/"
source_type: "case-study"
industries: ["energy-utilities"]
problem_types: ["data-quality-silos", "enterprise-search-permissions", "hallucination-reliability", "user-adoption-change-mgmt"]
software_types: ["rag-enterprise-search", "agentic-workflow", "itsm-case-resolution"]
platforms_used: ["jira", "confluence", "microsoft-sharepoint"]
engagement_phases: ["discovery-scoping", "data-integration", "production-rollout", "adoption-training"]
summary: "TGS runs round-the-clock processing but expert help followed local business hours. Its Scout agent retrieves permission-filtered, cited answers from several knowledge systems, with 70% of responses rated accurate by users."
key_takeaways: ["Attach source permissions to each chunk and filter before the model sees it.", "Withhold a definitive answer when retrieval does not support one.", "Gate high-impact agent actions behind human review."]
evidence_tier: "T3"
evidence_note: "A vendor-published case study on the AWS blog. Adoption, accuracy and productivity figures are self-reported."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

TGS runs seismic imaging and subsurface processing around the clock from seven offices across 15 time zones. Runbooks, procedures and issue history were spread across Jira, a legacy issue tracker, Confluence and SharePoint, each with its own permissions, search and freshness. TGS built Scout on AWS Quick, with a council of about 13 geoscientists choosing use cases and serving as the first pilot group.

## What went wrong

A job could fail late in one region hours before the team that understood the error came online. Compute sat idle while a geoscientist hunted for a half-remembered runbook. The sharpest troubleshooting steps lived with a few senior experts, who became bottlenecks for routine questions. Finding a solution took two to three hours.

## How they fixed it

Scout grounds answers in retrieved TGS content, attaches access entitlements to every chunk and filters them before the model sees them, and is designed to withhold a definitive answer without enough evidence. Rollout was phased office by office. It now opens and updates Jira tickets on confirmation, with human review for high-impact actions. Across 35,000 responses over eight months, 99% were grounded in citations and 70% were rated accurate by users, which leaves a meaningful share not rated accurate. Time to find a solution fell to under three minutes, and 322 users adopted it voluntarily.

## Key takeaways

- Attach source permissions to each chunk and filter before the model sees it.
- Withhold a definitive answer when retrieval does not support one.
- Gate high-impact agent actions behind human review.

## Evidence

**T3**: A vendor-published case study on the AWS blog. Adoption, accuracy and productivity figures are self-reported.

## Source

[Elizabeth Chen, Ali Khoja, Fabio Santana, Hayden Faw, Constantine Vavourakis](https://aws.amazon.com/blogs/industries/always-on-grounded-and-going-agentic-how-tgs-built-scout-on-aws-quick/) · TGS · 2026-11-12
