---
id: "arstechnica-air-canada-chatbot-liability"
title: "Air Canada’s chatbot promised a refund the airline refused"
author: "Ashley Belanger"
organization: "Ars Technica"
date: "2024-02-16"
url: "https://arstechnica.com/tech-policy/2024/02/air-canada-must-honor-refund-policy-invented-by-airlines-chatbot/"
source_type: "postmortem"
industries: ["horizontal-enterprise"]
problem_types: ["hallucination-reliability", "evaluation-measurement", "stakeholder-alignment"]
software_types: ["customer-support-automation", "copilot-assistant"]
platforms_used: []
engagement_phases: ["production-rollout", "evaluation-hardening"]
summary: "A traveler relied on a chatbot’s instructions for claiming a bereavement fare after a flight. The bot invented a 90-day window. The tribunal held the airline responsible for the advice."
key_takeaways: ["Serve refund terms from the current policy and hand exceptions to a person who can authorize them.", "Test the same request before booking and after travel."]
evidence_tier: "T5"
evidence_note: "Ars Technica reports a British Columbia tribunal decision about one fare dispute."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Ars Technica (February 16, 2024) reports the tribunal found the chatbot's statement — 'If you need to travel immediately or have already travelled and would like to submit your ticket for a reduced bereavement rate, kindly do so within 90 days...' — was misleading against the actual policy (no refunds after travel/bookings completed). Air Canada argued the chatbot linked to a 'Bereavement travel' webpage with the correct policy and that the chatbot is a separate legal entity responsible for its own actions; Rivers called the defense 'remarkable' and found Moffatt had no reason to believe one part of the site was accurate and another was not. Experts told the Vancouver Sun the case appeared to be the first Canadian attempt to argue non-liability for chatbot information.

## What went wrong

- **Two parts of the same website contradicted each other.** The chatbot promised a 90-day retroactive claim; the linked bereavement webpage said the policy does not apply after travel was completed. Customers had to choose which part of Air Canada's own site to trust.
- **No accuracy warning.** Experts told the Vancouver Sun Air Canada may have avoided liability if the chatbot had warned that its information may not be accurate; it did not.
- **The 'separate legal entity' defense failed.** The tribunal held it should be obvious that a company is responsible for all information on its website, whether from a static page or a chatbot.

## How to respond

- **Accountability stayed with the company.** Damages were calculated as the difference between what Moffatt paid ($1,640.36 CAD) and the bereavement-fare cost ($979.48 CAD), plus $36.14 pre-judgment interest and $125 in tribunal fees — $812.02 total.
- **The chatbot appeared disabled.** When Ars visited Air Canada's website on Friday, no chatbot support was available, suggesting the airline had disabled it (Air Canada did not confirm).
- **The CIO's original framing was an 'experiment'.** Mel Crocker had told the Globe and Mail the chatbot was launched to lighten call-center load during disruptions, with hopes to automate every service not requiring a 'human touch'.

## Playbook steps

1. Treat every customer-facing AI statement as a company representation: accuracy, consistency across channels, and a disclaimer are legal controls, not UX polish.
2. Test the chatbot against the source of truth (the published policy page) as a regression suite — divergence between channels is the failure mode.
3. If a chatbot can make policy commitments (refunds, fares, deadlines), require a human-review or source-grounding gate before it states them.
4. Do not ship policy-answering bots as an 'experiment' on high-stakes bereavement, refund or eligibility journeys without an accuracy bar and owner.

## Key takeaways

- The chatbot told Jake Moffatt he could submit a ticket for a reduced bereavement rate within 90 days of issuance; the actual policy did not permit post-travel/post-booking claims, and Air Canada rejected his refund request.
- Tribunal member Christopher Rivers ordered $650.88 CAD in damages (plus $36.14 interest and $125 tribunal fees), finding Air Canada liable for negligent misrepresentation and that it 'did not take reasonable care to ensure its chatbot was accurate'.
- Air Canada's argument that 'the chatbot is a separate legal entity that is responsible for its own actions' was rejected as 'remarkable': 'It makes no difference whether the information comes from a static page or a chatbot.'
- Air Canada said it would comply with the ruling and considers the matter closed; the chatbot appeared disabled when Ars visited the site days later.

## Evidence

**T5** — Ars Technica reports a British Columbia tribunal decision about one fare dispute.

## Source

[Ashley Belanger](https://arstechnica.com/tech-policy/2024/02/air-canada-must-honor-refund-policy-invented-by-airlines-chatbot/) · Ars Technica · 2024-02-16
