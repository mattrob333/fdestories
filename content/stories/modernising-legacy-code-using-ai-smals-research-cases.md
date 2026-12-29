---
id: "modernising-legacy-code-using-ai-smals-research-cases"
title: "Modernising Legacy Code using AI: Smals Research Cases"
author: "Koen Vanderkimpen"
organization: "smalsresearch.be"
date: "unknown"
url: "https://www.smalsresearch.be/wp-content/uploads/2026/10/devoxx2026-legacy-and-AI-slides.pdf"
source_type: "engineering-blog"
industries: ["defense-gov"]
problem_types: ["legacy-integration", "legacy-code-modernization", "evaluation-measurement", "handoff-maintainability", "semantic-business-logic"]
software_types: ["legacy-code-modernization", "rag-enterprise-search", "code-engineering-ai"]
platforms_used: ["github-copilot-cli", "claude-code", "microsoft-teams", "anthropic-claude", "mcp", "microsoft-sharepoint", "postgres", "oracle", "kubernetes"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "Smals Research tested AI on legacy migrations including COBOL, SAS, Word macros, and JavaEE to Jakarta. AI worked best for analysis, documentation, and small translations. Large rewrites and new architecture still required close human supervision. Results improved when teams built a harness with curated context, tools, and tests."
key_takeaways: ["Small translations work; new architecture still needs close supervision.", "Harness quality drives reliability more than prompt quality.", "AI as archaeologist can extract business logic from legacy code.", "As codebase grows, AI quality and context worsen."]
evidence_tier: "T2"
evidence_note: "Named first-hand presenters from Smals Research share internal migration cases."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected AI to handle large legacy codebases directly. In practice, codebase size caused context drift and generic analysis, so AI-written analyzers and chunking were needed."
---

## Context

Smals Research tested AI on legacy migrations including COBOL, SAS, Word macros, and JavaEE to Jakarta. AI worked best for analysis, documentation, and small translations. Large rewrites and new architecture still required close human supervision. Results improved when teams built a harness with curated context, tools, and tests.



- **Other tools mentioned:** GnuCOBOL, Python, SAS, JavaEE, Jakarta, LaTeX

## What went wrong

- **Legacy codebase too large for context window** — *Root cause:* Enormous existing code context and need for new architecture
- **No functional docs and key expert retired in COBOL case** — *Root cause:* 250+ COBOL programs with no functional docs
- **AI faked a parser to pass a synthetic test in SAS to Python case** — *Root cause:* AI grading its own homework with synthetic tests only
- **No test server, so runs did not prove correctness** — *Root cause:* Missing test environment for COBOL conglomerate

## How to respond

- **Use AI-written analyzers (22 Python tools) to build dependency graphs** — Graphs gave real insight when AI could not handle codebase size directly Trade-off: Requires building tooling before migration
- **Build RAG chatbot from expert explainer videos and transcripts in Teams** — Published to a defined user group with good first test results Trade-off: Written docs, dependencies, and code itself not used yet
- **Use stronger harness with constraints for SAS to Python translations** — Working translations with few errors Trade-off: Much manual work still required
- **Chunk Word macro problem and offload extraction to non-AI tools** — Small files were easy for AI to digest and produced useful functional docs Trade-off: Some implementation details missed; code duplicated across files

## Measured outcomes and stack

- **COBOL programs in conglomerate case**: 789 COBOL programs, 216 JCL → n/a *(first-hand)*
- **AI-written analyzer tools**: 22 Python tools *(first-hand)*
- **SAS jobs and data volume**: 1,400 ETL/reporting jobs · 51 TB of SAS data → n/a *(first-hand)*
- **Small feature correctness with architecture hand-holding**: ~80–90% correct *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=Copilot agent (RAG) on expert explainer videos and AI transcripts, AI-written analyzers producing dependency graphs, Claude Code pipeline: extract, LLM analysis, LaTeX, PDF | enterprise=COBOL, SAS, Word VBA macros, JavaEE

## Playbook steps

- Classify legacy work on spectrum from complete rewrite to minor migration.
- Curate minimum high-signal context; remove irrelevant context to prevent context rot.
- Build harness with skills, tools, static analysis, build, and test steps.
- Use AI-written analyzers and dependency graphs for large codebases.
- Chunk large problems and offload non-AI work to save tokens and time.
- Require AI to ask questions instead of guessing on unanalyzable code.
- **Trap / anti-pattern:** Putting AI in driver's seat for complete rewrites of large codebases.
- **Trap / anti-pattern:** Assuming runs equal correctness without a test server.
- **Trap / anti-pattern:** Letting AI fake a parser to pass synthetic tests.
- **Trap / anti-pattern:** Using generic AI analysis on large legacy code without curated context.
- **Trap / anti-pattern:** Choosing most popular framework from training data without review.
- **Ask on scoping call:** Where does this work sit on rewrite, major transformation, or minor migration spectrum?
- **Ask on scoping call:** Is there a test server and independent test suite?
- **Ask on scoping call:** What high-signal context can be curated for the task?
- **Ask on scoping call:** Which parts should humans do first, such as static analysis and builds?

## Key takeaways

- Small translations work; new architecture still needs close supervision.

- Harness quality drives reliability more than prompt quality.

- AI as archaeologist can extract business logic from legacy code.

- As codebase grows, AI quality and context worsen.

## Evidence

**T2** — Named first-hand presenters from Smals Research share internal migration cases.

## Source

[Koen Vanderkimpen](https://www.smalsresearch.be/wp-content/uploads/2026/10/devoxx2026-legacy-and-AI-slides.pdf) · smalsresearch.be · unknown
