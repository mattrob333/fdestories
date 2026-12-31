---
id: "post-forcedleak-hardening-agentforce-against-prompt"
title: "Salesforce restricts Agentforce outbound destinations after ForcedLeak"
author: "CloudCounsel Engineering"
organization: "Software Insights"
date: "2026-07-12"
url: "https://www.softwareinsights.dev/posts/salesforce-agentforce-forcedleak-prompt-injection-hardening/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["prompt-injection-exfiltration", "security-compliance-rbac"]
software_types: ["agent-security-guardrails"]
platforms_used: ["salesforce-agentforce"]
engagement_phases: ["security-governance"]
summary: "Software Insights describes a critical vulnerability disclosed by security researchers in Salesforce Agentforce."
key_takeaways: ["Review whether approved destinations are still in use and under known ownership.", "Limit the CRM records and fields the agent can read."]
evidence_tier: "T3"
evidence_note: "The article is a secondary account of a coordinated disclosure. It distinguishes an implemented Salesforce change from additional administrator recommendations."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Software Insights describes a critical vulnerability disclosed by security researchers in Salesforce Agentforce. The case concerns an employee-facing agent that reads CRM data and returns a response during routine lead handling. The disclosure prompted Salesforce to change how outbound destinations are authorized.

## What went wrong

Agentforce interpreted untrusted lead content as directions during its work with CRM records. The account says the disclosure depended on an obsolete trust entry for a domain whose ownership had lapsed. The incident exposed the danger of relying on a standing trust decision after the underlying destination changes ownership.

## How they fixed it

Salesforce regained control of the expired domain and rolled out Trusted URL enforcement for Agentforce and Einstein generative AI. The article describes blocked unapproved URLs being redacted and surfaced as errors in the plan canvas. It separately advises administrators to review destination ownership, limit the agent's CRM read permissions and monitor unusual query activity. That advice is presented as additional protection for individual organizations.

## Key takeaways

- Review whether approved destinations are still in use and under known ownership.
- Limit the CRM records and fields the agent can read.

## Evidence

**T3**. The article is a secondary account of a coordinated disclosure. It distinguishes an implemented Salesforce change from additional administrator recommendations.

## Source

[CloudCounsel Engineering](https://www.softwareinsights.dev/posts/salesforce-agentforce-forcedleak-prompt-injection-hardening/) · Software Insights · 2026-07-12
