---
id: "air-gapped-ai-deploying-enterprise-llms-in-defense"
title: "Air-Gapped AI: Deploying Enterprise LLMs in Defense and Regulated Finance"
author: "Boyu Wang"
organization: "truefoundry.com"
date: "2026-05-12"
url: "https://www.truefoundry.com/blog/air-gapped-ai-deploying-enterprise-llms-in-highly-regulated-industries"
source_type: "engineering-blog"
industries: ["defense-gov", "financial-services", "healthcare"]
problem_types: ["security-compliance-rbac", "production-monitoring-drift", "dependency-lock-in"]
software_types: ["agent-security-guardrails"]
platforms_used: ["kubernetes", "vllm", "openai", "twilio", "slack", "docker", "qdrant", "huggingface"]
engagement_phases: ["discovery-scoping", "data-integration", "security-governance", "production-rollout"]
summary: "Air-gapped means no NAT, no external DNS, and no public CA chain. Every runtime dependency must be pre-staged inside the enclave. Updates arrive on signed physical media on a monthly to quarterly cadence."
key_takeaways: ["Air-gapped is an architecture constraint, not a configuration flag.", "The same gateway features can run on-prem if telemetry goes to a local stack.", "Updates, certificates, and alerts create the main operational load.", "Audit logs must reconstruct who asked what, of which model, under which policy."]
evidence_tier: "T4"
evidence_note: "Vendor blog describing TrueFoundry air-gapped installs for named customer sectors."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams often call a private VPC with NAT and an egress allowlist isolated. In an air-gapped enclave, outbound traffic must be zero, and alerting, certificates, and updates need a separate on-prem design."
---

## Context

Air-gapped means no NAT, no external DNS, and no public CA chain. Every runtime dependency must be pre-staged inside the enclave. Updates arrive on signed physical media on a monthly to quarterly cadence.



- **Other tools mentioned:** TrueFoundry, Helm, Prometheus, Grafana, Loki, TGI, OpenTelemetry

## What went wrong

- **Isolated deployments still phone home through NAT, external DNS, or public CA renewal.** — *Root cause:* Egress allowlists and public certificate tools remain in the design.
- **Alert routing assumes external SMS or paging services.** — *Root cause:* Connected-deployment runbooks use Twilio or PagerDuty by default.
- **Updates cannot stream from a vendor control plane.** — *Root cause:* No network route exists into the enclave.

## How to respond

- **Pre-stage model registry, GPU workers, vector DB, registry mirrors, package mirrors, observability, and internal PKI inside the enclave.** — The system needs no external dependency at runtime. Trade-off: Higher upfront staging and accreditation work for each bundle.
- **Deliver updates as signed bundles on physical media and verify them against pre-loaded public keys.** — Each update becomes a discrete accreditation event with a clear before-and-after. Trade-off: Monthly to quarterly cadence instead of continuous updates.
- **Route alerts through internal email or on-prem chat equivalents and export telemetry only through a one-way data diode if allowed.** — Alerts no longer leave the enclave through external services. Trade-off: Incident response runbooks must be rewritten for the enclave.
- **Use the customer internal CA for mTLS between gateway, workers, IdP, and internal services.** — No public CA chain is trusted inside the enclave. Trade-off: The customer PKI team must plan certificate rotation and automation.

## Measured outcomes and stack

- **Stack:** models=n/a | orchestration/RAG=vLLM workers on local GPUs, Local vector DB with local embedding, Local model registry with signed import | enterprise=Container registry mirrors, Package mirrors, Internal PKI, On-prem Prometheus, Grafana, and Loki

## Playbook steps

- Define air-gapped as zero outbound packets, not a restricted allowlist.
- Inventory every runtime dependency and pre-stage it inside the enclave.
- Install the gateway via Helm into customer-owned Kubernetes clusters.
- Configure the same gateway YAML to point at on-prem endpoints.
- Replace external observability and alerting with on-prem Prometheus, Grafana, Loki, and internal channels.
- Load internal CA trust anchors at install time and automate short-lived certificate rotation.
- **Trap / anti-pattern:** Calling a NAT gateway plus egress allowlist air-gapped.
- **Trap / anti-pattern:** Leaving certbot or another tool reaching a public CA endpoint.
- **Trap / anti-pattern:** Sending saturation alerts via Twilio or PagerDuty.
- **Trap / anti-pattern:** Sending telemetry to a vendor observability cloud.
- **Trap / anti-pattern:** Treating the model registry as an uncurated cache instead of an accountable inventory.
- **Ask on scoping call:** Does the accreditation regime allow a one-way data diode for telemetry export?
- **Ask on scoping call:** Who owns the internal CA and certificate rotation automation?
- **Ask on scoping call:** What update cadence can the accreditation review support?
- **Ask on scoping call:** Which internal channels replace external SMS and paging?
- **Ask on scoping call:** What audit log retention period does the regime require?

## Key takeaways

- Air-gapped is an architecture constraint, not a configuration flag.

- The same gateway features can run on-prem if telemetry goes to a local stack.

- Updates, certificates, and alerts create the main operational load.

- Audit logs must reconstruct who asked what, of which model, under which policy.

## Evidence

**T4** — Vendor blog describing TrueFoundry air-gapped installs for named customer sectors.

## Source

[Boyu Wang](https://www.truefoundry.com/blog/air-gapped-ai-deploying-enterprise-llms-in-highly-regulated-industries) · truefoundry.com · 2026-05-12
