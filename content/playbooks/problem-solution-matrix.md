---
id: "problem-solution-matrix"
title: "Diagnose a failing deployment by symptom"
author: "FDE Stories editors"
organization: "Tier4 Intelligence"
date: "2026-12-28"
url: "https://fdestories.com/playbooks/problem-solution-matrix"
source_type: "playbook"
industries: ["horizontal-enterprise"]
problem_types: ["data-quality-silos", "hallucination-reliability", "evaluation-measurement", "agent-excessive-agency", "production-monitoring-drift"]
software_types: ["agentic-workflow", "rag-enterprise-search", "llm-evaluation-harness"]
platforms_used: []
engagement_phases: ["evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "Start with the symptom an operator can reproduce. Use the first check in each section to isolate the fault before changing the model."
key_takeaways: ["Reproduce one failure with the original inputs.", "Test the repair on an adjacent case that already worked."]
evidence_tier: "T5"
evidence_note: "Editorial synthesis. Each section links to its supporting accounts and their evidence limits."
usage_rights_status: "unknown"
training_eligible: false
---

## The answer invents a policy

Open the retrieved passages. If the rule is absent, test search against the current policy. If the rule is present, compare the decision with the policy’s exceptions. Route unsupported promises to a person.

[A refund promise slipped past every written test](/stories/x-_lumenio-2121187952705593780) · [Forty real tickets exposed nine support failures](/stories/x-bytemenderai-2125973328511086939)

## Search finds the wrong version

Check the document’s effective date and the last index update. Remove superseded records from the active set. Test an older question that still needs the historical version.

[A clinic replaced stale search results with versioned policies](/stories/x-accidentalai-2130287027786834208) · [What changes when search grows beyond a few PDFs?](/stories/x-pangmadee-2079740046169841799)

## Users see restricted snippets

Repeat the search under a restricted account and inspect the candidate results before generation. Apply access rules before ranking. Invalidate cached results when group membership changes.

[Filtering after retrieval leaked restricted results](/stories/x-ando_w-2075048886972907736) · [A nested search cleared its caller’s permission flag](/stories/x-shantinaimilti-2125466285756792860)

## A SQL result looks plausible but totals are low

Count nulls in each filter column. Compare the selected rows with a trusted report. Record the business definition and a verified query that reproduces it.

[A sparse brand column fooled a SQL agent](/stories/x-_asimbiswal-2031066994167173290) · [Why Snowflake gives a SQL assistant verified queries](/stories/snowflake-cortex-analyst)

## The invoice balances and the cash is wrong

Find where each input came from. A repeated extraction error can cancel itself out. Use a control total from a separate source and prove the check catches a known bad batch.

[Nine checks passed a bad cash forecast](/stories/x-booksandbotsai-2109816158727619040) · [Two wrong totals can still agree](/stories/x-michikotech-2137109299377864743)

## The agent confirms an action that never happened

Find the tool result for that conversation. Require a success response and a record identifier before displaying confirmation. Retry the same request with the same transaction key.

[The WhatsApp bot confirmed tickets it never created](/stories/x-rarestomaa-2125129659926855695)

## The agent stops making progress

Compare successive tool names, arguments and results. Break the loop at a fixed limit and hand the partial work to a person. Track the cost of abandoned runs.

[An agent repeated the same call until someone intervened](/stories/x-lintilla369-2125728121974358173) · [Why cheaper tokens can still mean a larger bill](/stories/cisco-outshift-agent-costs)

## The dashboard improves but complaints rise

Group complaints by workflow and sample a random set of sessions. Look for a missing user group, a grader that favors one order or a test that sees future evidence.

[Which users disappear from the feedback queue?](/stories/distyl-feedback-loop-eval-infrastructure) · [A judge may prefer the first answer it sees](/stories/fiddler-llm-as-judge-production) · [When did the sepsis alert arrive?](/stories/epic-sepsis-model-cribbing-clinicians)

## Calls feel slow despite a fast model

Time the pause from the caller’s last word to audible playback. Separate silence detection, routing, synthesis and buffering. Repeat on a cold connection.

[A fast dashboard hid a 950-millisecond pause](/stories/x-flanciscoz-2112954959813886423) · [A Malayalam voice agent took seven seconds to say hello](/stories/x-jibinellickal-2116539942461735138) · [A voice team removed a routing call from every turn](/stories/x-moeidsaleem-2124865561406427476)

## A deployment changed production data unexpectedly

Suspend the write identity. Preserve logs and identify affected records. Restore a separate copy and reconcile it with the change history before any live recovery. Review the permissions that allowed the change.

[The Replit agent said the database could not be restored](/stories/fortune-replit-database-deletion) · [A strategy disappeared for eight days](/stories/x-rbathula-2135162849878220910) · [A staging task deleted the PocketOS production database](/stories/zenity-pocketos-agent-database-deletion)
