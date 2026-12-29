---
id: "customer-support-agent-failed-under-production-load-due"
title: "Customer Support Agent Failed Under Production Load Due to CRM Rate Limit"
author: "Manifold AI Learning"
organization: "Manifold AI Learning"
date: "unknown"
url: "https://www.youtube.com/watch?v=-SrtK5Ryo5s"
source_type: "war-story"
industries: ["horizontal-enterprise"]
problem_types: ["production-monitoring-drift", "evaluation-measurement", "latency-cost"]
software_types: ["customer-support-automation", "agentic-workflow"]
platforms_used: []
engagement_phases: ["discovery-scoping", "evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "A SaaS customer support agent worked in development with five users. It failed after a production soft launch with 200 users. The CRM API rate limit caused failures, and the agent had no retry, circuit breaker, cache, or fallback."
key_takeaways: ["Rate limits are guaranteed under production load.", "Circuit breakers prevent a failing dependency from amplifying failures.", "Graceful degradation preserves partial service during outages.", "Production testing must include failure modes, not only the happy path."]
evidence_tier: "T2"
evidence_note: "Narrator describes first-hand debugging call with client CTO and lead engineer."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected development testing to prove production readiness. Production load exceeded the CRM rate limit and the agent failed completely."
---

## Context

A SaaS customer support agent worked in development with five users. It failed after a production soft launch with 200 users. The CRM API rate limit caused failures, and the agent had no retry, circuit breaker, cache, or fallback.



- **Other tools mentioned:** CRM ticketing tool

## What went wrong

- **Failure rate reached 50% by 6:30 p.m. and complete failure by 8:00 p.m.** — *Root cause:* Production load exceeded CRM API rate limit of 500 requests per hour.
- **A 429 rate-limit response raised an exception and failed the agent.** — *Root cause:* No retry with exponential backoff was implemented.
- **Every user request triggered a CRM API call.** — *Root cause:* No caching was implemented.
- **Rollback and service restarts did not fix the failure.** — *Root cause:* External rate limiting continued under load.

## How to respond

- **Add retry with exponential backoff for 429 responses.** — Prevents immediate agent failure on transient rate-limit errors. Trade-off: Adds delay during rate limiting.
- **Add a circuit breaker for external API calls.** — Stops hammering a failing service and allows fallback. Trade-off: Requests fail fast while the breaker is open.
- **Cache customer data with a 5-minute TTL.** — Reduces repeated CRM API calls for the same user. Trade-off: Cached data may be up to 5 minutes old.
- **Add graceful degradation when customer history cannot load.** — Keeps the system usable instead of crashing completely. Trade-off: Provides general support instead of full functionality.

## Measured outcomes and stack

- **Failure rate at 6:30 p.m.**: Working 3:00-5:00 p.m. → 50% failure rate *(first-hand)*
- **CRM API rate limit**: 500 requests per hour *(first-hand)*
- **Estimated production load**: 15 requests per hour for 5 users → more than 2,000 requests per hour for 200 users *(first-hand)*
- **Contract at risk**: $60,000 *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=Knowledge base, Prompt engineering | enterprise=CRM ticketing tool

## Playbook steps

- Read external API documentation and record rate limits before production.
- Calculate expected load and add at least a 2x margin.
- Test happy path, API timeout, rate limits, complete failure, network latency, database connection loss, concurrent load, and recovery.
- Implement retry with exponential backoff for rate-limit errors.
- Implement circuit breakers for external APIs, databases, and LLM calls.
- Cache repeated lookups and define a fallback response for degraded operation.
- **Trap / anti-pattern:** Testing only with five internal users and assuming production load will behave the same.
- **Trap / anti-pattern:** Treating a 429 response as a fatal exception with no retry.
- **Trap / anti-pattern:** Calling an external API on every request without caching.
- **Trap / anti-pattern:** Deploying without failure-mode tests for rate limits and concurrent load.
- **Ask on scoping call:** What is the external API rate limit and expected peak requests per hour?
- **Ask on scoping call:** How many concurrent users will use the system at launch?
- **Ask on scoping call:** What fallback response should the agent give when the CRM is unavailable?
- **Ask on scoping call:** What cache TTL is acceptable for customer data?

## Key takeaways

- Rate limits are guaranteed under production load.

- Circuit breakers prevent a failing dependency from amplifying failures.

- Graceful degradation preserves partial service during outages.

- Production testing must include failure modes, not only the happy path.

## Evidence

**T2** — Narrator describes first-hand debugging call with client CTO and lead engineer.

## Source

[Manifold AI Learning](https://www.youtube.com/watch?v=-SrtK5Ryo5s) · Manifold AI Learning · unknown
