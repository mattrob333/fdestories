---
id: "fde-engagement-playbook"
title: "Run an FDE engagement from discovery to handoff"
author: "FDE Stories editors"
organization: "Tier4 Intelligence"
date: "2026-12-28"
url: "https://fdestories.com/playbooks/fde-engagement-playbook"
source_type: "playbook"
industries: ["horizontal-enterprise"]
problem_types: ["stakeholder-alignment", "evaluation-measurement", "handoff-maintainability"]
software_types: ["agentic-workflow", "copilot-assistant"]
platforms_used: []
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening", "security-governance", "production-rollout", "adoption-training", "handoff-maintenance"]
summary: "Choose one decision, test it against real cases and give the customer a release process they can run alone."
key_takeaways: ["Ask for a replay of the last real case before agreeing on scope.", "Make the customer lead one release and one recovery drill."]
evidence_tier: "T5"
evidence_note: "Editorial synthesis. Each section links to its supporting accounts and their evidence limits."
usage_rights_status: "unknown"
training_eligible: false
---

## Name the decision

Sit beside the operator. Ask them to replay the last request, including the spreadsheet or phone call outside the main system. Write one sentence that names who decides what, how often and at what cost. If a fixed rule can settle the case, test it first.

[Get the sponsor’s signature before the first build](/stories/abhinav-bhatia-fde-discovery) · [Who belongs in a Palantir bootcamp?](/stories/palantir-bootcamps-qualifying-out)

## Agree on a useful result

Measure the queue for a normal week. Record volume, time per case, corrections and the share that needs judgment. Ask the sponsor which change would justify rollout. A hospital and its vendor read the same 40% automation result very differently.

[Why 40% automation fell short at MUSC Health](/stories/beckers-health-ai-didnt-scale) · [Six fields that can stop a pilot from drifting](/stories/precision-federal-scoping-pilot)

## Start the slow work

Name the owner of each data source. Request the smallest read-only sample that shows routine cases, denials and exceptions. Book a security review and reserve operator time for grading. Record who can halt the pilot.

[Why Anthropic starts access reviews during discovery](/stories/anthropic-fde-13-step-playbook) · [Start enterprise due diligence during the pilot](/stories/arjun-jaggi-startup-enterprise-ai-playbook)

## Build one complete path

Take a single request from intake to a draft decision. Show where each fact came from. Leave the final action with the operator. Collect the time spent checking the draft as well as the time spent generating it.

[How a Palantir engineer chooses what to build](/stories/palantir-fdse-day-in-life) · [First American kept sales reps in charge of outbound messages](/stories/salesforce-first-american-agentforce)

## Freeze the test cases

Save the information the operator had at decision time. Keep a separate answer key. Ask two people to grade the hardest examples and resolve disagreements before comparing models.

[How Datadog replays an outage for an investigation agent](/stories/datadog-bits-ai-eval-platform) · [Distyl found the error in the grading rules](/stories/distyl-no-one-hands-right-answer) · [How an OpenAI team calibrated a ticket grader](/stories/x-sahkho-2131060524104249508)

## Rehearse a failure

Revoke a permission, interrupt a write and retry the same request. The system must stop safely, show who owns the exception and avoid a second write. Restore a backup in isolation.

[Filtering after retrieval leaked restricted results](/stories/x-ando_w-2075048886972907736) · [The WhatsApp bot confirmed tickets it never created](/stories/x-rarestomaa-2125129659926855695) · [A staging task deleted the PocketOS production database](/stories/zenity-pocketos-agent-database-deletion)

## Release in stages

Run on live inputs with actions disabled. Compare proposed decisions with the team’s actual work. Let one group opt in and record corrections. Pause expansion when a critical error occurs.

[Qover reviewed every answer on a new insurance product](/stories/qover-ai-claims-processing-lessons) · [Morgan Stanley spent longer testing than building](/stories/openai-jarvis-morgan-stanley-adoption)

## Hand over ownership

Give the customer a release checklist, a rollback command, an exception queue and a schedule for reviewing errors. Watch the owner complete a release without help. Record the first unresolved step as work for the delivery team.

[Who takes over after the field engineers leave?](/stories/cohere-fdes-capability-not-dependency) · [What the second customer should inherit](/stories/x-colintjarvis-2113264496512762130)
