---
id: "army-enterprise-llm-workspace"
title: "How the Army tackled 300,000 personnel descriptions"
author: "U.S. Army Public Affairs"
organization: "U.S. Army"
date: "2025-05-15"
url: "https://www.army.mil/article/285537"
source_type: "case-study"
industries: ["defense-gov"]
problem_types: ["security-compliance-rbac", "user-adoption-change-mgmt", "evaluation-measurement"]
software_types: ["copilot-assistant", "agentic-workflow"]
platforms_used: ["ask-sage", "azure-gov-openai", "aws-bedrock", "google-gemini"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "production-rollout", "adoption-training"]
summary: "The US Army reports reclassifying 300,000 personnel descriptions in a week. Reading each description by hand made a large change in classification expensive to repeat."
key_takeaways: ["Define the categories first and send ambiguous descriptions to a reviewer.", "Audit a sample from every category before reusing the labels."]
evidence_tier: "T3"
evidence_note: "First-party U.S. Army Public Affairs release generated with the platform itself; processing volume is self-reported with no independent accuracy evaluation."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

The Army article explicitly states the workspace 'utilized provided prompts to author this article' — a demonstration of capability that also means the article is not an independent evaluation. The platform is hosted within cArmy Cloud, uses Azure OpenAI Gov, Mistral, AWS Bedrock Gov, Google Gemini and several open-source LLMs, and was deploying by end of May to SIPRNET and higher networks for classified workloads. Access was via Common Access Card (CAC) with no installation.

## What went wrong

- **Installation and hardware friction.** A SaaS model with CAC registration was chosen specifically to eliminate complex installations — the adoption barrier for enterprise-wide LLM access.
- **Token economics after trial.** After the 30-day free period, access required tokens: the Army CIO procured a limited number, and organizations had to procure more from Army IDIQ.
- **Classified expansion.** The CUI-accredited IL5 workspace was a first step; SIPRNET and higher networks needed a separate deployment path by end of May.

## How they fixed it

- **Authorized SaaS in cArmy.** IL5 Software-as-a-Service, CUI-accredited, hosted in cArmy Cloud — security posture inherited from the authorized environment rather than rebuilt per team.
- **Multi-model access.** Azure OpenAI Gov, Mistral, AWS Bedrock Gov, Google Gemini and open-source LLMs under one workspace.
- **Use-case harvesting.** Soldiers and civilians were invited to submit experiences/ideas (innovation@army.mil) to shape future integration.

## Playbook steps

1. In government deployments, the authorization model (IL5 SaaS in the authorized cloud) is the product — lead with it, then with use cases.
2. Price the trial honestly: 30-day free access followed by token procurement creates a cliff; name the procurement path (Army IDIQ here) on day one.
3. Discount self-authored evidence: the launch article was written by the platform, so treat its proof points as Army-reported claims needing independent confirmation.
4. Plan the classified tier separately — CUI/IL5 success does not automatically extend to SIPRNET.

## Key takeaways

- Official Army-reported result: the platform updated 300,000 personnel descriptions in a week, compared with approximately 10 minutes per description by a human — amounting to 50,000 hours (5.7 years) of human review.
- The workspace is Ask Sage IL5 SaaS hosted in cArmy Cloud, CUI-accredited, CAC-registered, free for 30 days, then token-based; the Army awarded Ask Sage an IDIQ contract with a $49 million ceiling and five-year ordering period.
- Models included Azure OpenAI Gov, Mistral, AWS Bedrock Gov, Google Gemini and several open-source LLMs, with deployment by end of May to SIPRNET and higher networks.
- The article was authored by the Army Enterprise LLM Workspace itself from provided prompts — a capability demonstration, not independent evidence; its metrics are Army-reported.

## Evidence

**T3** — First-party U.S. Army Public Affairs release generated with the platform itself; processing volume is self-reported with no independent accuracy evaluation.

## Source

[U.S. Army Public Affairs](https://www.army.mil/article/285537) · U.S. Army · 2025-05-15
