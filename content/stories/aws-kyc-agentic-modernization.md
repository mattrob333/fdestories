---
id: "aws-kyc-agentic-modernization"
title: "Where a bank should pause an automated identity check"
author: "Neeraj Kaushik, Amit Deshpande, Nisha Dekhtawala, and Subhash Sharma"
organization: "AWS / IBM Consulting"
date: "2026-04-23"
url: "https://aws.amazon.com/blogs/architecture/modernizing-kyc-with-aws-serverless-solutions-and-agentic-ai-for-financial-services/"
source_type: "engineering-blog"
industries: ["financial-services"]
problem_types: ["security-compliance-rbac", "workflow-orchestration", "unstructured-documents", "model-governance-mrm", "latency-cost"]
software_types: ["kyc-aml-screening", "agentic-workflow", "document-extraction-idp"]
platforms_used: ["aws-bedrock-agentcore", "aws-bedrock", "amazon-msk", "aws-lambda", "amazon-opensearch-serverless"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening", "production-rollout"]
summary: "AWS and IBM describe a reference design for customer due diligence. A single score can hide disagreement between a document and a screening result."
key_takeaways: ["Route uncertain matches to a reviewer with the conflicting evidence attached.", "Replay a case with two people who share a name."]
evidence_tier: "T4"
evidence_note: "AWS and IBM present a reference architecture. The proposed confidence thresholds need local testing."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

AWS Architecture Blog (April 23, 2026, authors from IBM Consulting and AWS) extends IBM's Digital KYC on AWS into an agentic reference architecture. It is a pattern document — supervisor plus five domain sub-agents on Bedrock AgentCore, MSK event backbone, knowledge-base grounding, secure on-premises integration via Direct Connect/VPN with CloudTrail/CloudWatch audit logging. The post explicitly labels the architecture 'for reference purposes only' and says IBM and AWS will work with customers on a POC and implementation plan.

## What went wrong

- **Batch and manual KYC.** Legacy monoliths processed in batches with manual handoffs — slow, inconsistent across jurisdictions, unable to integrate modern AI services or adapt to new fraud patterns without reconfiguration.
- **Sequential, siloed checks.** Document analysis, identity verification and fraud detection ran sequentially instead of in parallel.
- **Un-grounded agents.** Without policy/regulation grounding, agents would hallucinate compliance decisions; without confidence thresholds, escalation was ad hoc.

## How to respond

- **Supervisor + sub-agent decomposition** with parallel/sequential execution chosen by case characteristics and dependencies.
- **Confidence-tiered decisions** with human review below 75% and full context on escalation.
- **Policy knowledge bases** with version tracking and context-aware retrieval.
- **Auditability by construction:** decisions published with confidence scores and audit trails; CloudTrail/CloudWatch logging on on-premises integrations.

## Playbook steps

1. Decompose KYC into domain sub-agents with explicit confidence semantics before choosing models; set thresholds (>95 / 75–95 / <75 here) with compliance, not engineering alone.
2. Ground every agent in a versioned policy knowledge base (regulations, internal rules, vendor docs) with jurisdiction-aware retrieval.
3. Design escalation as the default for low confidence: publish the case with agent analysis so human review starts from findings.
4. Keep the reference architecture honest: prototype, threat-model agentic risks, and validate with compliance before production claims.

## Key takeaways

- The architecture is reference-only (the post says so explicitly): a supervisor routes by case characteristics and sub-agent confidence — >95% auto-approve, 75–95% additional verification, <75% escalate to human review with context.
- Five specialized sub-agents: identity verification (watchlists/sanctions, name variations), document analysis (OCR, poor image quality, multiple languages, forgery signals), fraud detection (behavioral patterns, semantic similarity to historical fraud), compliance & risk (jurisdiction-specific BSA/AMLD/MAS/FATF interpretation, audit attestations), customer experience (friction, abandonment).
- Grounding matters: a KYC knowledge base (S3 + OpenSearch Serverless, Bedrock embeddings) of regulations, compliance rules and internal policies keeps agents policy-aligned instead of hallucinating — with context-aware retrieval by jurisdiction, document type and risk level.
- Event-driven design: MSK inbound/outbound topics, Lambda as the integration layer, asynchronous AgentCore invocation — target sub-5-minute processing, thousands of concurrent requests, decisions published with confidence scores and audit trails.
- Claimed design targets (not measured customer results): typical 3–5 days to near-real-time for standard cases; compliance specialists handling up to 4x current caseload.

## Evidence

**T4** — AWS and IBM present a reference architecture. The proposed confidence thresholds need local testing.

## Source

[Neeraj Kaushik, Amit Deshpande, Nisha Dekhtawala, and Subhash Sharma](https://aws.amazon.com/blogs/architecture/modernizing-kyc-with-aws-serverless-solutions-and-agentic-ai-for-financial-services/) · AWS / IBM Consulting · 2026-04-23
