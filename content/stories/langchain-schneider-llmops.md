---
id: "langchain-schneider-llmops"
title: "Schneider Electric gave each product its own workspace"
author: "Yoann Bersihand, Nicolas Gauthier, and Amaury Gelin (Schneider Electric)"
organization: "Schneider Electric / LangChain"
date: "2026-07-07"
url: "https://www.langchain.com/blog/how-schneider-electric-built-their-llmops-foundations-at-enterprise-scale-with-langsmith"
source_type: "case-study"
industries: ["energy-utilities", "manufacturing", "horizontal-enterprise"]
problem_types: ["evaluation-measurement", "production-monitoring-drift", "security-compliance-rbac", "latency-cost", "handoff-maintainability", "data-quality-silos"]
software_types: ["agentic-workflow", "copilot-assistant", "document-extraction-idp", "fine-tuning-mlops"]
platforms_used: ["langchain", "langgraph", "langsmith", "aws-eks", "azure", "postgres", "kubernetes"]
engagement_phases: ["evaluation-hardening", "security-governance", "production-rollout", "handoff-maintenance", "adoption-training"]
summary: "Schneider Electric describes running LangSmith inside its AWS environment. Separate tools for tracing, testing and release made it hard to follow a change across stages."
key_takeaways: ["Group traces, evaluations and deployments by product under a common access policy.", "Follow one failed request back to the release that served it."]
evidence_tier: "T3"
evidence_note: "Schneider Electric describes a self-hosted installation serving a large internal engineering group. Its support resources matter."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Schneider Electric, a global energy technology leader with 160,000 employees and roughly €40 billion in annual revenue, runs an ambitious AI program: an internal AI Hub of 350 experts who have deployed 60+ agents across product-embedded intelligence (e.g., thermal learning in room controllers), demand/production forecasting, and agentic copilots for grid management, customer success, and carbon-emissions software. The guest post by Schneider's AI Platform team describes building LLMOps capabilities around LangSmith and the broader LangChain ecosystem.

## What went wrong

- **Classical MLOps did not translate.** Without a dedicated LLMOps discipline, teams risked limited ability to debug agent behavior beyond raw application logs, no precise measurement for prompt or model changes, and difficulty validating production readiness.
- **Data residency and cybersecurity controls.** Agents operate in critical infrastructure with strict data residency requirements; third-party data egress had to stay inside the corporate security perimeter.
- **Accuracy, quality, and guardrails at scale.** CAIO Philippe Rambach: The team needed tools to assess answer quality and guardrails across deployments.
- **Adoption across many squads and products.** With over 60 AI products, adoption of tracing and evaluation took work; self-hosting added operational cost (Helm chart upgrades, EKS lifecycle management, version pinning, network-policy debugging).

## How they fixed it

- **Three pillars: observability, evaluation, deployment.** LangSmith self-hosted on AWS EKS behind the corporate security perimeter.
- **One workspace per product, spanning all environments.** The key design decision: co-locating dev, QA, pre-prod, and prod in one workspace per AI product so SMEs can annotate production traces and push straight to datasets for offline evaluation. One workspace per environment would break that loop. Production example: "One Jo", the internal AI assistant serving ~160,000 employees in 107 countries, whose production traces systematically feed regression datasets.
- **Evaluation accelerator plus maturity framework.** Agentic RAG GitHub templates on Azure and AWS plus a lightweight evaluation CLI on the LangSmith SDK standardize dataset conventions and evaluator interfaces (openevals patterns). An internal LLMOps maturity model (instrumented? offline eval suite? online evaluators? user feedback reused?) is reported via scheduled GitHub workflows against the LangSmith API and used as part of gate reviews moving use cases from exploration → incubation → industrialization → operations.
- **SME involvement without developer surface area.** A custom LangSmith role grants SMEs access to annotation queues and datasets. About 20% of AI products include at least one active annotation queue with SME participation. The Customer Success Management Copilot (250+ Customer Success Managers) was co-built with SMEs from day one and reached high quality and adoption at first deployment.
- **One runtime per product.** LangSmith Deployment (Agent Server with Postgres and Redis) in AWS and Azure landing zones; each AI product runs its own dedicated stack. Principles: "you build it, you run it" (squads retain control over latency, cost, incident response) and no single point of failure. Trade-off: more infrastructure to manage.
- **Long-running task queues.** A Digital Energy document-processing agent analyzing customer quote requests (specifications, building plans, PDFs) runs just over 15 minutes on average — exactly what LangSmith Deployment's task queue model is designed for.

## Playbook steps

1. Organize LLMOps by product lifecycle: observability ("we can see what's happening"), evaluation ("we can decide whether to ship"), deployment.
2. Co-locate dev and prod traces in one workspace per product so production failures become offline eval cases in one motion.
3. Standardize a thin CLI/templates on top of the platform SDK instead of building elaborate internal frameworks first.
4. Codify a maturity model and use it in gate reviews; report adoption automatically against the platform API.
5. Give SMEs a least-privilege annotation role early — domain expertise in the loop is the hardest part of evaluation.
6. Prefer one runtime per product when isolation and squad ownership outweigh shared-runtime economies.

## Key takeaways

- The engineers credit early tracing and offline evaluations with helping them diagnose regressions that were difficult to repeat.
- Self-hosting works but costs operational effort; if the context allows SaaS, go for it.
- Adoption depends on the organization, not the tech — aligning multiple teams on shared practices, standards, and workflows is the differentiator.
- Results: 60+ AI products in development or production on the LangChain ecosystem, ~200 active LangSmith users across engineering and SME communities.

## Evidence

**T3** — Schneider Electric describes a self-hosted installation serving a large internal engineering group. Its support resources matter.

## Source

[Yoann Bersihand, Nicolas Gauthier, and Amaury Gelin (Schneider Electric)](https://www.langchain.com/blog/how-schneider-electric-built-their-llmops-foundations-at-enterprise-scale-with-langsmith) · Schneider Electric / LangChain · 2026-07-07
