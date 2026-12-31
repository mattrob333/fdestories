---
id: "cross-request-kv-cache-exposure-in-the-glm-5-3-workers-ai"
title: "Cloudflare restores tenant isolation for Workers AI inference"
author: "Kevin Flansburg and Michelle Chen"
organization: "Cloudflare"
date: "2026-10-26"
url: "https://blog.cloudflare.com/kv-cache-exposure-remediation/"
source_type: "postmortem"
industries: ["horizontal-enterprise"]
problem_types: ["security-compliance-rbac", "evaluation-measurement"]
software_types: ["model-routing"]
platforms_used: []
engagement_phases: ["security-governance"]
summary: "Cloudflare disabled and then restored the GLM-5.3 model on Workers AI after receiving a report of cross-customer data appearing in responses."
key_takeaways: ["Treat tenant isolation as an end-to-end output property.", "Check effective capacity on the running service before release."]
evidence_tier: "T2"
evidence_note: "Cloudflare’s incident report covers the affected service, the response and the fixes. It reports finding no evidence of deliberate exploitation."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Cloudflare disabled and then restored the GLM-5.3 model on Workers AI after receiving a report of cross-customer data appearing in responses. The company found 155 affected responses and reported that the incident was limited to this model.

## What went wrong

The serving configuration advertised more context capacity than the running cache pool could support. An engine defect allowed request state from separate customers to mix. Before launch, successful HTTP status codes and streaming responses had served as evidence of long-context support. Those checks did not establish whether the responses were coherent or contained data belonging to the requesting customer.

## How they fixed it

Cloudflare took the model offline within 40 minutes of declaring the incident. It increased the pool capacity and deployed a patched inference engine that stops rejected requests before processing can proceed. The model returned to service on September 9. Cloudflare also began checking the running engine's pool size against the configured context window before shipping deployment changes.

## Key takeaways

- Treat tenant isolation as an end-to-end output property.
- Check effective capacity on the running service before release.

## Evidence

**T2**. Cloudflare’s incident report covers the affected service, the response and the fixes. It reports finding no evidence of deliberate exploitation.

## Source

[Kevin Flansburg and Michelle Chen](https://blog.cloudflare.com/kv-cache-exposure-remediation/) · Cloudflare · 2026-10-26
