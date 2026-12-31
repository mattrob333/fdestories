---
id: "four-eval-engineering-lessons-google-cloud-blog"
title: "Google Cloud’s grader missed three successful plugin runs"
author: "Casey West"
organization: "Google Cloud"
date: "2026-10-16"
url: "https://cloud.google.com/blog/topics/developers-practitioners/four-eval-engineering-lessons"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["llm-as-judge-bias", "evaluation-measurement"]
software_types: ["llm-evaluation-harness", "code-engineering-ai"]
platforms_used: ["google-cloud-run"]
engagement_phases: ["evaluation-hardening"]
summary: "A judge reading only final replies missed command checks and could not explain how parallel calls preceded plugin instructions."
key_takeaways: ["Verify required commands against execution records even when the summary omits them.", "Keep calls grouped by turn when checking whether instructions arrived before an action."]
evidence_tier: "T2"
evidence_note: "Casey West describes individual test failures and the manual review that corrected the grading. The examples come from plugin evaluations."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Google Cloud evaluated its Developer plugin with an initial suite of 11 prompts. A model compared the final reply against a checklist. For a Cloud Run cleanup request, the rubric required the agent to verify command syntax before acting. The user-facing response concentrated on the risk of permanent data loss.

## What went wrong

The judge failed three prompts that passed when engineers examined the underlying calls. In the cleanup run, the agent had consulted command help as its first action. A separate trace showed a skill loading alongside two documentation searches. The searches had already executed by the time the full instructions arrived in the following turn. A flattened timeline concealed that concurrency.

## How they fixed it

Engineers compared transcripts with tool logs and ran tasks both with sandboxed credentials and in a planning condition without credentials. A live onboarding attempt stopped at a project listing permission error. The corresponding plan continued for 8,000 characters while omitting organizational policies and administrator approvals. Comparing runs exposed an omission the live test never reached.

## Key takeaways

- Verify required commands against execution records even when the summary omits them.
- Keep calls grouped by turn when checking whether instructions arrived before an action.

## Evidence

**T2** Casey West describes individual test failures and the manual review that corrected the grading. The examples come from plugin evaluations.

## Source

[Casey West](https://cloud.google.com/blog/topics/developers-practitioners/four-eval-engineering-lessons) · Google Cloud · 2026-10-16
