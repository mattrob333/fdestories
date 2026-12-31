---
id: "an-ai-powered-strategy-for-managing-patient-messaging"
title: "Who saved time with Epic’s patient message drafts?"
author: "Stephon Proctor, Greg Lawton, Shikha Sinha"
organization: "Children's Hospital of Philadelphia"
date: "2025-08-06"
url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12328029/"
source_type: "research-paper"
industries: ["healthcare"]
problem_types: ["evaluation-measurement", "user-adoption-change-mgmt"]
software_types: ["clinical-workflow-automation", "copilot-assistant"]
platforms_used: ["epic", "openai-gpt-4"]
engagement_phases: ["evaluation-hardening", "production-rollout"]
summary: "Clinicians used drafts more frequently than scheduling staff, yet support staff saw the largest reduction in reply time."
key_takeaways: ["Compare reply times by role alongside the share of drafts people use.", "Account for changes in eligibility as proxy messages and attachments enter the pilot."]
evidence_tier: "T1"
evidence_note: "The implementation study reports substantial variation across specialties. Epic lacked translation support during the pilot, excluding messages written in languages other than English."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Children’s Hospital of Philadelphia piloted draft replies in the electronic health record across 13 ambulatory specialties. From August 2023 through July 2024, 323 participants could start with a proposed reply or open a blank response. Epic classified incoming messages into general questions, results, medications and paperwork. Each category triggered its own instructions for using patient records.

## What went wrong

Draft usage gave a misleading picture of where the pilot saved work. Clinicians used 43% of drafts compared with 33% for scheduling staff. Yet the average reduction in response time was only 3 seconds for clinicians and 23 seconds for support staff. The overall saving of 13 seconds obscured that difference.

## How they fixed it

The researchers separated timing and utilization by role and examined specialty differences. Before deployment they also tested 200 messages against a rubric covering relevance, accuracy, grammar and tone. The rollout required 75% acceptance. Prompts restricted responses to chart information and directed the model to avoid medical advice. Role-specific personalization remained a recommendation.

## Key takeaways

- Compare reply times by role alongside the share of drafts people use.
- Account for changes in eligibility as proxy messages and attachments enter the pilot.

## Evidence

**T1** The implementation study reports substantial variation across specialties. Epic lacked translation support during the pilot, excluding messages written in languages other than English.

## Source

[Stephon Proctor, Greg Lawton, Shikha Sinha](https://pmc.ncbi.nlm.nih.gov/articles/PMC12328029/) · Children's Hospital of Philadelphia · 2025-08-06
