---
id: "why-a-50-cloud-spend-cap-wont-save-you-from-an-agent-loop"
title: "Why a $50 Cloud Spend Cap Won't Save You From an Agent Loop"
author: "Ibrahim Ulukaya"
organization: "Ibrahim Ulukaya"
date: "2026-08-01"
url: "https://ulukaya.dev/posts/cloud-spend-caps-firebase"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["runaway-cost-loops", "production-monitoring-drift", "agent-excessive-agency", "latency-cost"]
software_types: ["agentic-workflow", "llm-caching"]
platforms_used: ["google-gemini", "google-cloud-run", "vertex-ai"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "A $50 Firebase spend cap enforces minutes late and cuts every user of a service at once. In a first-hand test, a runaway prompt loop burned $412 above the $50 cap before shutdown. The author stacks App Check at the edge, a per-user token bucket in Firestore, and the spend cap as a last cutoff."
key_takeaways: ["Billing caps lag minutes and bill the overage.", "Per-user buckets isolate a runaway user from all other users.", "Mid-chain infrastructure pauses can orphan committed state."]
evidence_tier: "T2"
evidence_note: "Named author reports first-hand test of a runaway prompt loop against a billing spend cap."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected a $50 billing cap to stop a runaway agent loop near $50. The cap lagged by minutes, billed the overage, and then failed all users."
---

## Context

A $50 Firebase spend cap enforces minutes late and cuts every user of a service at once. In a first-hand test, a runaway prompt loop burned $412 above the $50 cap before shutdown. The author stacks App Check at the edge, a per-user token bucket in Firestore, and the spend cap as a last cutoff.



- **Other tools mentioned:** Firebase, Firebase App Check, Cloud Firestore, Google Cloud Billing, Pub/Sub, Cloud Functions, Genkit, ADK

## What went wrong

- **Billing cap enforcement lagged minutes behind spend.** — *Root cause:* Cloud billing alerts and spend caps use asynchronous batch metering.
- **Cap trip cut all users of the service, not only the runaway session.** — *Root cause:* Firebase spend caps apply per service in one project for every caller.
- **Mid-chain pause left orphaned state in multi-step tool chains.** — *Root cause:* LLM loops lack native ACID transaction boundaries across tool calls.

## How they fixed it

- **Validate client attestation with Firebase App Check at the ingress edge before inference.** — Stops invalid callers before expensive inference runs. Trade-off: Blocks unauthorized bots and scripts before model cost is incurred.
- **Enforce a per-user token bucket in Cloud Firestore with atomic increments inside ACID transactions.** — Only the runaway user is refused and other users keep working. Trade-off: Returns structured application-level rate limits instead of abrupt infrastructure crashes.
- **Keep Google Cloud Spend Caps as the final account solvency cutoff.** — Provides a last cutoff if both earlier layers fail. Trade-off: Still minutes late and service-wide when it trips.

## Measured outcomes and stack

- **Spend above $50 cap in runaway loop test**: $50 budget cap → $412 above cap *(first-hand)*
- **Simulated overshoot during 10-minute meter lag**: $50.00 cap → $2.02 over cap *(first-hand)*
- **Documented Gemini API cap latency**: around a 10 minute latency period *(vendor-claimed)*
- **Stack:** models=Gemini | orchestration/RAG=Firebase App Check, per-user token bucket in Cloud Firestore | enterprise=Google Cloud Billing, Pub/Sub, Cloud Functions, Cloud Run

## Playbook steps

- Block unauthorized callers with App Check attestation at the edge.
- Charge estimated tokens to a per-user bucket in a Firestore ACID transaction before LLM calls.
- Settle real input and output counts with an atomic increment after the call.
- Use the spend cap only as the final service-wide cutoff.
- Test a runaway loop against the cap and measure overshoot.
- **Trap / anti-pattern:** Rely solely on asynchronous cloud billing pauses to rate-limit autonomous agents.
- **Trap / anti-pattern:** Use a service-wide spend cap as the only circuit breaker.
- **Trap / anti-pattern:** Assume a cap covers Firestore or other projects and services.
- **Ask on scoping call:** What is the burn rate of one runaway agent loop per minute?
- **Ask on scoping call:** Which services have caps, and which callers share each service?
- **Ask on scoping call:** Can token budgets be enforced synchronously before each LLM call?

## Key takeaways

- Billing caps lag minutes and bill the overage.

- Per-user buckets isolate a runaway user from all other users.

- Mid-chain infrastructure pauses can orphan committed state.

## Evidence

**T2** — Named author reports first-hand test of a runaway prompt loop against a billing spend cap.

## Source

[Ibrahim Ulukaya](https://ulukaya.dev/posts/cloud-spend-caps-firebase) · Ibrahim Ulukaya · 2026-08-01
