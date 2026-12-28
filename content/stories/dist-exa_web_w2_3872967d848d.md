---
id: "dist-exa_web_w2_3872967d848d"
title: "LLM-Driven vs Manual Legacy Code Refactoring for .NET Core Migration"
author: "Arun K Gangula"
organization: "International Journal of Computer Science and Mobile Computing"
date: "2025-09-30"
url: "https://doi.org/10.47760/ijcsmc.2025.v14i09.012"
source_type: "case-study"
industries: ["financial-services"]
problem_types: ["legacy-integration", "legacy-code-modernization", "hallucination-reliability", "evaluation-measurement"]
software_types: ["legacy-code-modernization", "code-engineering-ai"]
platforms_used: ["openai-gpt-4", "openai-codex", "github", "google-gemini", "git"]
engagement_phases: ["discovery-scoping", "evaluation-hardening", "handoff-maintenance"]
summary: "The paper compares manual refactoring with LLM-driven refactoring for a .NET Framework to .NET Core migration. LLM-driven work reduced development time but required thorough verification. Manual work produced better initial quality but took longer."
key_takeaways: ["LLM-driven refactoring reduces development time.", "LLM-driven refactoring demands thorough verification.", "Manual refactoring produces better initial quality but takes longer.", "Human-in-the-loop control inside automated testing is the recommended approach."]
evidence_tier: "T5"
evidence_note: "Journal paper uses a hypothetical FinancePro case study, not a verified production deployment."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected LLMs to speed migration. In practice, LLMs sped code changes but shifted developers into oversight and verification roles."
---

## Context

The paper compares manual refactoring with LLM-driven refactoring for a .NET Framework to .NET Core migration. LLM-driven work reduced development time but required thorough verification. Manual work produced better initial quality but took longer.



- **Other tools mentioned:** .NET Framework 4.7.2, .NET Core, .NET 8, ASP.NET MVC 4, ASP.NET Core, .NET Portability Analyzer

## What went wrong

- **API incompatibilities between .NET Framework and .NET Core.** — *Root cause:* .NET Core lacks complete support for the .NET Framework API collection.
- **Unsupported technologies and Windows-specific dependencies.** — *Root cause:* Legacy code used App Domains, .NET Remoting, CAS, WF, Windows APIs, IIS, Windows Services, and Windows Registry calls.
- **LLM output lacked repository-level context and contained hallucinations.** — *Root cause:* Limited context windows and outdated training data caused non-existent APIs, library misuse, and logical errors.
- **LLM-generated code introduced security and semantic risks.** — *Root cause:* Models learned from datasets containing insecure code and struggled with semantic and architectural changes.

## How to respond

- **Use a human-in-the-loop approach with LLMs inside a robust automated testing framework.** — The paper identifies this as the most effective strategy for legacy system modernization. Trade-off: Verification work offsets some speed gains.
- **Use the .NET Portability Analyzer for complete assessment.** — The tool detects compatibility problems before refactoring.
- **Replace unsupported technologies with gRPC or REST APIs and decouple Windows-specific dependencies.** — Modern APIs remove obsolete platform bindings. Trade-off: Compatibility layers such as the Windows Compatibility Pack restrict platform adaptability.

## Measured outcomes and stack

- No quantified before/after metrics stated in the source excerpt.
- **Stack:** models=n/a | orchestration/RAG=n/a | enterprise=FinancePro monolithic web application

## Playbook steps

- Assess compatibility with the .NET Portability Analyzer.
- Identify unsupported technologies and Windows-specific dependencies.
- Use LLMs for syntactic modifications inside automated tests.
- Require human verification of LLM output.
- Reserve manual work for semantic and architectural changes.
- **Trap / anti-pattern:** Trust LLM output without verification.
- **Trap / anti-pattern:** Use LLMs for repository-level architecture decisions without context.
- **Trap / anti-pattern:** Rely on compatibility layers and expect full platform adaptability.
- **Trap / anti-pattern:** Treat faster generation as better initial quality.
- **Ask on scoping call:** Which APIs and technologies lack .NET Core equivalents?
- **Ask on scoping call:** Where does the code depend on Windows APIs, IIS, or the Registry?
- **Ask on scoping call:** What automated tests exist to verify LLM-generated changes?
- **Ask on scoping call:** Who verifies LLM output and how is quality measured?

## Key takeaways

- LLM-driven refactoring reduces development time.

- LLM-driven refactoring demands thorough verification.

- Manual refactoring produces better initial quality but takes longer.

- Human-in-the-loop control inside automated testing is the recommended approach.

## Evidence

**T5** — Journal paper uses a hypothetical FinancePro case study, not a verified production deployment.

## Source

[Arun K Gangula](https://doi.org/10.47760/ijcsmc.2025.v14i09.012) · International Journal of Computer Science and Mobile Computing · 2025-09-30
