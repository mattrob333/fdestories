---
id: "palantir-alums-lessons-ssaraf"
title: "What a free Palantir pilot costs the delivery team"
author: "Sanjay Saraf"
organization: "Palantir (alumni synthesis)"
date: "2024-11-13"
url: "https://writing.ssaraf.com/p/lessons-from-palantir-alums-about"
source_type: "war-story"
industries: ["horizontal-enterprise", "defense-gov", "healthcare"]
problem_types: ["stakeholder-alignment", "data-quality-silos", "legacy-integration", "scope-creep", "handoff-maintainability"]
software_types: ["decision-intelligence-platform", "agentic-workflow"]
platforms_used: ["palantir-foundry", "palantir-aip", "palantir-gotham"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "production-rollout"]
summary: "Palantir alumni describe small teams working on executive-sponsored pilots. An executive sponsor can open the door while users and administrators still lack time to help."
key_takeaways: ["Arrange access with administrators and schedule working sessions with operators before committing the team.", "Set a decision date and a limit on unpaid work."]
evidence_tier: "T2"
evidence_note: "A Palantir alumnus combines five alumni accounts. The pilot economics reflect the company’s approach at that time."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Sanjay Saraf, who joined Palantir in 2015, synthesizes a session with four Palantir alumni (plus one current employee) on what made Palantir different. The focus is the customer model: how deals started, how pilots were run, and how the field organization related to product development. The account describes the pre-IPO-era model; Saraf notes some specifics have changed since the IPO (Palantir now has a sales team).

## What went wrong

- **The org-chart trap.** Introductions came from the top of the org chart, but data access required going to the middle (IT and admins), while value required going to the bottom (individual contributors getting work done). Middle managers put up "random processes/hoops."
- **Pilot conversion depended on a single meeting.** The pilot ended in a critical meeting; if the presentation went well, the customer would "convert" — paying seven figures to productionize what was built in the pilot, often adding new use-case pilots.
- **Technical debt built into the demo.** Closing the pilot was "critical and frantic": sleepless nights, changes to a critical dashboard minutes before the meeting, dashboards that were "the epitome of technical debt — with random Javascript and CSS holding it together" and demo flows that only worked for certain question types.
- **Field-to-product leakage.** A large portion of product development's work was retrofitting, rewriting, and cleaning up code the field org (BD) had built for one deployment.

## How they fixed it

- **Free, executive-sponsored pilots.** Once a deal was "started" at the executive level, Palantir usually offered a free pilot. A small team of deltas (forward deployed engineers) and echos (deployment strategists) flew to the customer's office and worked on three things: getting access to data, integrating data together, and visualizing the integrated data in a useful way.
- **The "sandwich."** Teams pushed from the top (via an executive) and up from the bottom (via users) to get data access and unblock processes middle managers put in the way. Saraf notes navigating the internal hierarchy was as critical to success as building a great product, because the final room often depended on relationships, an internal champion, and showing the best world view versus the alternative.
- **Build anything to solve the problem.** From an infrastructure-support perspective, the FDE and analyst team built anything that would solve the problem and help the end user; the presentation demonstrated a concrete positive outcome.
- **Field credibility as the promotion path.** Internal credibility was based on what you crushed on the edge. Returning from a converted pilot and explaining what was broken carried weight; product development then retrofitted the field's discoveries (e.g., the Gaia application, built in the field because it could not be cleanly extended from existing geospatial capabilities, was eventually merged back into defense offerings).

## Playbook steps

1. Secure executive sponsorship first, then use a time-boxed, politically sponsored pilot as the vehicle for learning.
2. Send a small mixed team (engineers + deployment strategists) onsite; the first three jobs are data access, data integration, and a useful visualization.
3. Work the org chart deliberately: top for air cover, bottom for truth about the workflow, middle for access — and use the sandwich when middle management blocks.
4. Identify and cultivate an internal champion early; the final room is won on relationships plus a concrete outcome.
5. Accept that pilot code will be disposable/debt-laden; plan for product development to retrofit and clean it up after conversion.
6. Demonstrate a concrete positive outcome in the close meeting, not a feature list.

## Key takeaways

- In enterprise deployments, navigating hierarchy and bureaucracy can matter as much as the software.
- The pilot is a political instrument as much as a technical one: it is sponsored from above and validated from below.
- Field-built code that wins a customer becomes product debt until the core org retrofits it — budget for that handoff.
- Palantir's model valued going rogue when a customer problem demanded it ("the question was never whether you had permission… the question was if what you did had an impact on a user"), which is powerful and hard to sustain.

## Evidence

**T2** — A Palantir alumnus combines five alumni accounts. The pilot economics reflect the company’s approach at that time.

## Source

[Sanjay Saraf](https://writing.ssaraf.com/p/lessons-from-palantir-alums-about) · Palantir (alumni synthesis) · 2024-11-13
