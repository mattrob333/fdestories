---
id: "lessons-from-the-front-lines-defending-against-ai-powered"
title: "Cloudflare finds sensitive data exposed outside production"
author: "Cloudflare Engineering"
organization: "Cloudflare"
date: "2026-12-22"
url: "https://blog.cloudflare.com/defending-against-ai-powered-cyber-attacks/"
source_type: "postmortem"
industries: ["horizontal-enterprise"]
problem_types: ["security-compliance-rbac"]
software_types: ["soc-triage-automation"]
platforms_used: []
engagement_phases: ["security-governance"]
summary: "Cloudflare's incident response team reported that it had seen AI-enabled attacks against staging, test and other non-production systems."
key_takeaways: ["Require identity checks for previews that expose internal material.", "Review access controls across every address serving the same backend."]
evidence_tier: "T2"
evidence_note: "Cloudflare published observations from its incident response and threat intelligence teams. The affected customer is anonymized."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Cloudflare's incident response team reported that it had seen AI-enabled attacks against staging, test and other non-production systems. Its anonymized case illustrates the difference between protecting a production hostname and protecting access to the services and data behind it.

## What went wrong

In the case described, public preview deployments exposed test reports and internal SDK documentation. A second access path to the application sat outside the protections on the main domain. Cloudflare reports that 141 user sessions were accessed without authentication. These exposures mattered because the non-production and alternate surfaces retained access to sensitive resources.

## Response and open gaps

Cloudflare advises teams to apply production-grade protections to non-production systems or put them behind an identity gate. The account describes exposure and guidance, with no remediation outcome for the anonymized organization. The suggested review focuses on the whole inventory of deployment surfaces and the data those environments can reach, including previews and platform-provided addresses.

## Key takeaways

- Require identity checks for previews that expose internal material.
- Review access controls across every address serving the same backend.

## Evidence

**T2**. Cloudflare published observations from its incident response and threat intelligence teams. The affected customer is anonymized.

## Source

[Cloudflare Engineering](https://blog.cloudflare.com/defending-against-ai-powered-cyber-attacks/) · Cloudflare · 2026-12-22
