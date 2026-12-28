---
id: "thoughtbot-ai-discovery-lessons"
title: "What thoughtbot kept in human hands during discovery"
author: "Dawn Delatte, Fatima Burke & Kevin Kwon"
organization: "thoughtbot"
date: "2025-09-15"
url: "https://thoughtbot.com/blog/lessons-from-using-ai-in-discovery"
source_type: "engineering-blog"
industries: ["healthcare", "horizontal-enterprise"]
problem_types: ["pilot-scoping-pricing", "stakeholder-alignment", "evaluation-measurement", "hallucination-reliability"]
software_types: ["agentic-workflow", "copilot-assistant"]
platforms_used: ["openai", "anthropic-claude", "google-gemini"]
engagement_phases: ["discovery-scoping", "prototype-poc"]
summary: "Consultants describe using AI to organize interviews in healthcare and education. A summary can flatten disagreement between people with different jobs."
key_takeaways: ["Link each theme to interview evidence and have researchers review exceptions.", "Look for a participant whose account contradicts the main theme."]
evidence_tier: "T2"
evidence_note: "The consultants report their own experience across discovery projects in healthcare and education."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

thoughtbot's team ran discovery sprints for healthcare and education clients — stakeholder, SME and customer interviews, ideation, planning and re-planning, market and competitive data — and used ChatGPT, NotebookLM and Gemini to organize and synthesize the documented output. The post is a tool-by-tool comparison from that work, with scores: NotebookLM 7/10, ChatGPT 7/10, Claude 9/10 for synthesis.

## What went wrong

- **Nuance loss at any context level.** "No matter how much context any of these AI tools had, the summarization of interviews and insights were always lacking a certain human perspective or nuance."
- **Verbose, overconfident output.** ChatGPT over-explained, added emojis to clinical lists, and arrived at absolutes not validated by project reality.
- **Wrong-level answers.** NotebookLM's source-grounded segmentation ranking was accurate against its sources but prioritized business opportunity over the qualitative pain points; Claude suggested solutions fitting existing tool categories instead of questioning whether problems needed tool-based solutions at all.
- **Sensitive data.** Healthcare discovery notes contained private personal/organizational details that must not be treated as an AI storage system.

## How they fixed it

- **Daily debriefs, non-negotiable.** Teams aligned on what they were hearing from customers, bringing multiple stakeholders working in parallel together — the human layer that preserved nuance and emotional weight.
- **Source-grounded synthesis.** NotebookLM only referenced provided sources with citations back to raw notes/quotes, organized in notebooks (e.g., segmentation matrix + assumptions tracker, prompted for highest-risk assumptions).
- **Cross-transcript hypothesis generation.** Claude held multiple transcripts and identified patterns and root-cause hypotheses (e.g., users had already solved collaboration; the real issue was system integration), validated against workflow data.
- **Fact-checking discipline.** Prompting "You said _____. Can you cite exactly where you heard this and from whom?" when ChatGPT overclaimed; redacting personal identifiers before AI use; balancing AI output with structured methods such as assumption tracking.

## Playbook steps

1. Use AI for information processing (patterns across sources, hypotheses), humans for strategic interpretation, empathy and voice-weighting.
2. Ground synthesis in provided sources with citations; keep a human recommendation separate from the tool's ranking.
3. Run a daily debrief to re-inject perspective AI flattens.
4. De-identify sensitive notes before AI processing; never treat an LLM as a storage system.

## Key takeaways

- First-hand practitioner account with tool scores that are the authors' judgments from specific sprints, not benchmarks.
- The division of labor that worked: AI processes massive qualitative data and generates testable hypotheses; humans decide process vs. technology and carry empathy.
- "Automated processes... are not worth the cost of a shallow understanding of the opportunities at hand."

## Evidence

**T2** — The consultants report their own experience across discovery projects in healthcare and education.

## Source

[Dawn Delatte, Fatima Burke & Kevin Kwon](https://thoughtbot.com/blog/lessons-from-using-ai-in-discovery) · thoughtbot · 2025-09-15
