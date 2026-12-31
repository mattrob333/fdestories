---
id: "nationwide-azure-openai-customer-letters"
title: "How Nationwide prepares customer letters"
author: "Alice Chambers (reporting Srinath Kanisapakkam, CDO, and Paul Ballard, Nationwide)"
organization: "Technology Record / Nationwide"
date: "2025-01-21"
url: "https://www.technologyrecord.com/article/nationwide-saves-30-minutes-per-customer-query-with-microsoft-azure-openai"
source_type: "case-study"
industries: ["financial-services", "insurance"]
problem_types: ["data-quality-silos", "user-adoption-change-mgmt", "evaluation-measurement", "legacy-integration"]
software_types: ["copilot-assistant", "rag-enterprise-search", "customer-support-automation"]
platforms_used: ["azure", "azure-databricks", "teradata-vantagecloud", "openai"]
engagement_phases: ["discovery-scoping", "data-integration", "prototype-poc", "production-rollout", "adoption-training"]
summary: "Technology Record describes Nationwide’s use of Azure OpenAI to draft letters. Staff had to gather customer information across several sources before writing a reply."
key_takeaways: ["Bring approved records together and generate a draft from the relevant facts.", "Verify names, dates and amounts against the underlying records."]
evidence_tier: "T5"
evidence_note: "Technology Record describes letter generation at a UK building society. The timing includes a change in how staff accessed data."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Technology Record (Alice Chambers, January 21, 2025) reports Nationwide's first generative AI solution with Microsoft: GPT-4 within Azure OpenAI for customer letter generation. The story is short and vendor-adjacent (Technology Record is published with Microsoft support), so treat it as an early, narrow-scope pattern — centralize data, then generate letters — rather than a deep deployment account.

## What went wrong

- **Slow letter drafting.** Customer responses took an average of 45 minutes.
- **Data accessibility.** GenAI on fragmented data would have produced letters without the right context; the data layer had to come first.

## How they fixed it

- **Centralize data on Azure** (Azure Databricks + Teradata VantageCloud) so all data was accessible in one place.
- **GPT-4 via Azure OpenAI for letter generation**, cutting response time to 10–15 minutes.
- **Expand from a proven first use case** into contact centres and risk/compliance-adjacent reporting.

## Playbook steps

1. Prove data accessibility (one place, governed) before promising GenAI quality — letter quality is data quality.
2. Start with a bounded, high-volume generation task with a human sender (letters), measure response time, then expand.

## Key takeaways

- Response times fell from 45 minutes to 10–15 minutes — about a 66% efficiency improvement in customer response times (as reported).
- The enabler was data centralization first: 'Nationwide used Azure to ensure all its data was accessible in one place' with Azure Databricks and Teradata VantageCloud, before GPT-4 letter generation.
- CDO Srinath Kanisapakkam called it 'our first generative AI solution with Microsoft' and emphasized both customer impact and employee experience.
- Expansion followed the same pattern: contact centres, credit risk assessments, economic crime monitoring and CO2 emissions reporting — data-access-first, then GenAI on top.

## Evidence

**T5** — Technology Record describes letter generation at a UK building society. The timing includes a change in how staff accessed data.

## Source

[Alice Chambers (reporting Srinath Kanisapakkam, CDO, and Paul Ballard, Nationwide)](https://www.technologyrecord.com/article/nationwide-saves-30-minutes-per-customer-query-with-microsoft-azure-openai) · Technology Record / Nationwide · 2025-01-21
