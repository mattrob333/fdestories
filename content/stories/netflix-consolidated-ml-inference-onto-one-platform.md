---
id: "netflix-consolidated-ml-inference-onto-one-platform"
title: "Netflix Consolidated ML Inference onto One Platform"
author: "Andrew Hoblitzell"
organization: "InfoQ"
date: "2026-12-26"
url: "https://www.infoq.com/news/2026/12/netflix-ml-inference-platform/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=AI%2C+ML+%26+Data+Engineering-news"
source_type: "engineering-blog"
industries: ["media-entertainment"]
problem_types: ["legacy-integration", "latency-cost", "production-monitoring-drift", "handoff-maintainability", "dependency-lock-in"]
software_types: ["fine-tuning-mlops"]
platforms_used: ["kubernetes", "vllm", "openai", "anthropic-claude"]
engagement_phases: ["discovery-scoping", "data-integration", "evaluation-hardening", "production-rollout"]
summary: "Netflix consolidated ML inference over five years onto one platform. The platform serves about one million requests per second across more than 300 models. Netflix defines a model as a workflow that fetches facts, computes features, runs inference, and post-processes results."
key_takeaways: ["Consolidation lets one optimization land on all models at once.", "Keep the hot path thin.", "Placement is config, not a model rewrite.", "Add backends, not platforms."]
evidence_tier: "T5"
evidence_note: "Secondary InfoQ report of a Netflix QCon AI NY 2026 session."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Netflix expected bespoke inference services to support each use case. In practice, dozens of services caused redundant rebuilding and slow model changes of up to three days."
---

## Context

Netflix consolidated ML inference over five years onto one platform. The platform serves about one million requests per second across more than 300 models. Netflix defines a model as a workflow that fetches facts, computes features, runs inference, and post-processes results.



- **Other tools mentioned:** Triton, Envoy, Lightbulb, Switchboard, KServe, NVIDIA Dynamo, llm-d, SGLang, JNI, gRPC

## What went wrong

- **A five-second wait on one serving node exhausted Switchboard gRPC executor threads.** — *Root cause:* Routing and request handling shared the same hot path.
- **Each use case needed manual code and infrastructure setup from the platform team.** — *Root cause:* No self-serve control plane existed.
- **One bad model on a shared CPU cluster could hit the whole domain.** — *Root cause:* Models shared a cluster without isolation levels.
- **Self-hosting stops at one eight-GPU node, enough for about 300B parameters.** — *Root cause:* Open-source serving stacks target Kubernetes and are hard to bring onto Netflix in-house compute.

## How they fixed it

- **Replaced Switchboard with Lightbulb for routing metadata outside the request path and Envoy proxies in each domain service.** — The hot path stayed thin and calls routed straight to serving clusters. Trade-off: Routing metadata moved outside the request path.
- **Built a self-serve control plane for containers, models, experiments, and isolation levels.** — Practitioners configure models without manual platform-team setup. Trade-off: Platform team now runs clusters, alerting, autoscaling, and rollback centrally.
- **Deployed CPU and GPU clusters as one unit under a single control plane.** — One control plane and common protocols replaced separate planes. Trade-off: First GPU fix created a second control plane and custom API.
- **Published workflow and inference artifacts under a single model ID and version, canaried on shadow traffic, and rolled back together.** — Placement became a deployment setting, not a model rewrite. Trade-off: Interface contract is checked at publish time.
- **Added a routing layer over Triton and vLLM, a Kubernetes backend, and external hosted APIs behind the same API.** — Callers keep the same API and routing regardless of backend. Trade-off: Netflix plans to build only the customization layer.

## Measured outcomes and stack

- **Requests per second across models**: about one million requests per second *(unverified)*
- **Models served**: more than 300 models *(unverified)*
- **Model change time**: up to three days → n/a *(unverified)*
- **CPU recommendation workload throughput at 120 rps offered**: 89 requests per second in-process JNI → 119 requests per second co-located container *(unverified)*
- **CPU recommendation workload p99**: 7,850 ms in-process JNI → 1,130 ms co-located container *(unverified)*
- **Remote network hop overhead**: about 2 ms to a 681 ms median *(unverified)*
- **Stack:** models=n/a | orchestration/RAG=Lightbulb routing metadata, Envoy proxy routing, Open Inference Protocol (KServe v2) over gRPC, OpenAI chat API for LLMs | enterprise=Java domain services, Switchboard routing service (replaced)

## Playbook steps

- Define a model as a workflow, not only weights.
- Move routing metadata outside the request path.
- Route from domain services straight to serving clusters.
- Provide a self-serve control plane with isolation levels.
- Publish workflow and inference artifacts under one model ID and version.
- Canary on shadow traffic and roll back workflow and artifacts together.
- **Trap / anti-pattern:** Building bespoke inference services for each use case.
- **Trap / anti-pattern:** Putting routing in the hot request path.
- **Trap / anti-pattern:** Sharing one CPU cluster without model isolation.
- **Trap / anti-pattern:** Creating a second control plane for GPU inference.
- **Trap / anti-pattern:** Treating placement as a model rewrite.
- **Ask on scoping call:** Which use cases share feature fetching and post-processing?
- **Ask on scoping call:** What p95 latency does each use case require?
- **Ask on scoping call:** What isolation level does each model need?
- **Ask on scoping call:** Which models fit one eight-GPU node?
- **Ask on scoping call:** Which backends must sit behind one caller API?

## Key takeaways

- Consolidation lets one optimization land on all models at once.

- Keep the hot path thin.

- Placement is config, not a model rewrite.

- Add backends, not platforms.

## Evidence

**T5** — Secondary InfoQ report of a Netflix QCon AI NY 2026 session.

## Source

[Andrew Hoblitzell](https://www.infoq.com/news/2026/12/netflix-ml-inference-platform/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=AI%2C+ML+%26+Data+Engineering-news) · InfoQ · 2026-12-26
