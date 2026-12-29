---
id: "machine-learning-routes-u-s-navy-support-requests"
title: "Machine Learning Routes U.S. Navy Support Requests"
author: "Michael Powell, Jamison A Rotz, Kevin Dermit O'Malley"
organization: "U.S. Navy"
date: "2020-04-03"
url: "https://doi.org/10.1609/aaai.v34i08.7023"
source_type: "research-paper"
industries: ["defense-gov"]
problem_types: ["workflow-orchestration", "latency-cost", "evaluation-measurement"]
software_types: ["customer-support-automation"]
platforms_used: []
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "The U.S. Navy deployed NLP and machine learning at a fleet support center. The system categorized plain-text support requests and routed them to the correct provider. A pilot reduced agent time on tickets, assignment time, and closure time."
key_takeaways: ["A TF-IDF plus SVM pipeline can automate text ticket categorization and routing.", "Pilot metrics showed large reductions in assignment and closure time.", "Archive quality drives similarity matching and routing accuracy."]
evidence_tier: "T1"
evidence_note: "Peer-reviewed AAAI conference paper reporting a Navy pilot deployment."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected manual reading and routing by agents. The deployed system automated categorization and routing with a reported 2% error rate in internal tests."
---

## Context

The U.S. Navy deployed NLP and machine learning at a fleet support center. The system categorized plain-text support requests and routed them to the correct provider. A pilot reduced agent time on tickets, assignment time, and closure time.



- **Other tools mentioned:** TF-IDF, support vector machine (SVM) classifiers

## What went wrong

- **Agents manually read and analyzed text requests for routing.** — *Root cause:* Manual input and coding into CRM systems were required.
- **Support centers processed more than 1,000 requests each day, mostly by email.** — *Root cause:* Demand grew as technology advanced and service desks needed frequent integration.

## How they fixed it

- **Built a five-step pipeline: archive documents, generate word and phrase library, vectorize requests with TF-IDF, compute similarity scores, then classify and route with SVM classifiers.** — Similarity to SOP memos, FAQs, knowledge articles, and closed requests matched incoming requests to providers. Trade-off: Depends on quality and coverage of the document archive.

## Measured outcomes and stack

- **Time agents spend on tickets**: 35% decrease *(first-hand)*
- **Time required to assign tickets**: 74% decrease *(first-hand)*
- **Time to close tickets**: 60% decrease *(first-hand)*
- **Ticket volume reduction at full deployment**: 35% reduction *(first-hand)*
- **Error rate in internal tests**: 2% *(first-hand)*
- **Stack:** models=support vector machine (SVM) classifiers | orchestration/RAG=TF-IDF vectorization, similarity scoring against document archive | enterprise=NAVY 311 CRM / Distance Support

## Playbook steps

- Collect SOP memos, FAQs, knowledge articles, and previously closed support requests into an archive.
- Generate a library of words and phrases from the archive.
- Vectorize each incoming request with TF-IDF.
- Compute similarity scores against archive documents.
- Use SVM classifiers to categorize and route the request.
- Pilot at one support center and measure agent, assignment, and closure time.
- **Trap / anti-pattern:** Do not rely on generic vendor APIs alone when routing needs center-specific business rules.
- **Trap / anti-pattern:** Do not assume full-deployment volume gains from pilot results without testing error rate at scale.
- **Ask on scoping call:** What document sources exist for SOPs, FAQs, and closed tickets?
- **Ask on scoping call:** What categories and provider organizations must the system route to?
- **Ask on scoping call:** What error rate is acceptable before full deployment?

## Key takeaways

- A TF-IDF plus SVM pipeline can automate text ticket categorization and routing.

- Pilot metrics showed large reductions in assignment and closure time.

- Archive quality drives similarity matching and routing accuracy.

## Evidence

**T1** — Peer-reviewed AAAI conference paper reporting a Navy pilot deployment.

## Source

[Michael Powell, Jamison A Rotz, Kevin Dermit O'Malley](https://doi.org/10.1609/aaai.v34i08.7023) · U.S. Navy · 2020-04-03
