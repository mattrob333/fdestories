---
id: "microsoft-st-lukes-security-copilot"
title: "How St. Luke’s handles suspected phishing"
author: "Microsoft (reporting David Finkelstein, Krista Arndt and Wayde Williams, St. Luke's University Health Network)"
organization: "Microsoft / St. Luke's University Health Network"
date: "2025-09-25"
url: "https://www.microsoft.com/en/customers/story/25330-st-lukes-university-health-network-microsoft-security-copilot"
source_type: "case-study"
industries: ["healthcare", "horizontal-enterprise"]
problem_types: ["soc-alert-triage", "data-quality-silos", "legacy-integration", "user-adoption-change-mgmt", "security-compliance-rbac"]
software_types: ["soc-triage-automation", "copilot-assistant"]
platforms_used: ["microsoft-security-copilot", "microsoft-sentinel", "microsoft-defender-xdr", "microsoft-purview"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "production-rollout", "adoption-training"]
summary: "Microsoft reports that security agents saved St. Luke’s nearly 200 hours a month. Analysts spent time collecting the same evidence for similar messages."
key_takeaways: ["Automate evidence gathering and send ambiguous messages to an analyst with the findings attached.", "Sample messages the system cleared and check for missed threats."]
evidence_tier: "T3"
evidence_note: "Microsoft quotes St. Luke’s staff. The monthly estimate includes time across several security tools."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

St. Luke's University Health Network's CISO, David Finkelstein, frames healthcare as the number one cyberattack target and DDoS as an existential threat to care delivery. Despite a robust stack — Defender, Sentinel, Entra, Purview and other tools — the team lacked unified, real-time visibility: "We had strong tools, but they were disconnected." Security Copilot was adopted as an AI layer across that stack, first as an early-adopter set of agents (Conditional Access Optimization in Entra, Vulnerability Remediation in Intune, Alert Triage in Purview DLP/IRM) and centrally the Security Alert Triage Agent (formerly Phishing Triage Agent) in Defender.

## What went wrong

- **Disconnected tools.** Analysts dug through multiple portals and tabs to understand hundreds of alerts a day; triage took hours.
- **Phishing-report volume.** Analysts were inundated with user-reported suspicious emails, each demanding careful investigation — slowing response and increasing the risk real threats slipped through.
- **Manual behavioral analytics at scale.** "Behavioral analytics at scale is almost impossible for a human to do," says Associate CISO Krista Arndt; Power BI dashboards did not pinpoint non-obvious threats.
- **Slow incident reporting.** Hand-written incident reports took hours, a compliance burden for an organization with millions of patient records.

## How they fixed it

- **AI layer, not a replacement stack.** Security Copilot connected Defender (endpoints, email, identity, applications, cloud) with Sentinel's SIEM, summarizing signals across platforms into actionable insights inside existing workflows.
- **Autonomous phishing triage.** The Security Alert Triage Agent uses language-model analysis of email content and intent to decide genuine phishing vs. false alarm, autonomously handling and closing thousands of false positives, and giving plain-text explanations of its reasoning.
- **Human trust built on explanations.** Senior Network Cybersecurity Engineer Wayde Williams reports the explanations were "detailed and accurate," and over time the team grew confident in classification accuracy and no longer double-checked every incident; triage fell from hours to minutes.
- **Report generation.** Security Copilot in Defender produces clear, sequential incident reports in minutes instead of hours, which staff copy, add context to, and escalate to leadership or forensics.

## Playbook steps

1. Start with one high-volume, low-ambiguity agent (phishing triage) across an existing stack, not a stack rip-out.
2. Require plain-text explanations for every automated disposition so analysts can audit why, not just what.
3. Reclaim time explicitly: shift from reactive triage to proactive threat hunting, and name the new work.
4. Automate report drafting, keep human context and escalation decisions.

## Key takeaways

- Vendor/customer-reported: nearly 200 hours saved monthly in phishing triage; thousands of false positives closed autonomously; incident reports from hours to minutes.
- The adoption mechanism named by the customer is explainability: detailed plain-text reasoning built confidence until routine double-checking stopped.
- The reported gain is noise reduction and prioritization, not autonomous incident response — analysts still respond to the real threats the agent surfaces.

## Evidence

**T3** — Microsoft quotes St. Luke’s staff. The monthly estimate includes time across several security tools.

## Source

[Microsoft (reporting David Finkelstein, Krista Arndt and Wayde Williams, St. Luke's University Health Network)](https://www.microsoft.com/en/customers/story/25330-st-lukes-university-health-network-microsoft-security-copilot) · Microsoft / St. Luke's University Health Network · 2025-09-25
