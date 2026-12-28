---
id: "workday-tx-group-fpa-forecasting"
title: "TX Group revisited the rolling forecast"
author: "Workday (reporting TX Group's Group Head of Cloud ERP Planning)"
organization: "Workday / TX Group"
date: "unknown"
url: "https://workday.com/en-us/customer-stories/q-z/tx-group-pioneered-adaptive-decision-intelligence.html"
source_type: "case-study"
industries: ["media-entertainment", "horizontal-enterprise"]
problem_types: ["forecast-accuracy", "data-quality-silos", "legacy-integration", "evaluation-measurement"]
software_types: ["fpa-forecasting", "decision-intelligence-platform"]
platforms_used: ["workday-adaptive-planning"]
engagement_phases: ["discovery-scoping", "data-integration", "prototype-poc", "production-rollout", "evaluation-hardening"]
summary: "Workday describes introducing predictive forecasting at TX Group. Repeated manual updates made it hard to refresh projections quickly."
key_takeaways: ["Generate a baseline and ask planners to explain material changes.", "Compare the revised forecast with the baseline after actuals arrive."]
evidence_tier: "T3"
evidence_note: "Workday describes a planning change across seven TX Group businesses. The team also standardized its planning process."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Before Workday, TX Group's finance function was structurally and culturally diverse — accounting, controlling and FP&A operated with different data and interpretations of the same reality. Integration and standardization were existential. TX Group harmonized finance on Workday Financial Management, established a shared source of truth, and then ran all group planning on Adaptive from Workday: ~220 planners including ~150 cost-center planners and 45–50 FP&A users, with driver-based models per business unit and Workforce Planning feeding headcount/cost data to finance. Five on-premise servers supporting custom integrations were shut down.

## What went wrong

- **Manual, inaccurate forecasts.** Monthly rolling forecasts took two to three days and "still wasn't as accurate as we needed it."
- **Data round-trips.** Forecasting used a separate third-party AI time-series tool, with data constantly moved back and forth and manually cleaned in Google Sheets.
- **No balance-sheet planning.** TX Group planned P&L and free cash flow but never modeled the balance sheet.

## How they fixed it

- **Predictive Forecaster inside Adaptive.** It generates all 11 monthly rolling forecasts; the team feeds in new actuals, runs predictions, distributes results, and planners make only targeted adjustments while the algorithm provides the baseline. A separate third-party time-series tool was decommissioned.
- **Decision Intelligence early-adopter pilot.** Conversational Monte Carlo simulation and probabilistic scenario analysis; in ~10 minutes it built a complete 2027 cash-flow forecast (operating, investing, financing) from a Workday Financial Management balance-sheet structure, Adaptive P&L and ledger balances — a multi-week Excel project.
- **Human firmly in the loop.** Decision Intelligence generates analysis and perspective; people still review, validate and explain results — which the story credits with earning trust and driving adoption.

## Playbook steps

1. Forecast AI only works on top of a single data repository: "Once you remove the data noise, you can apply AI, forecasting models, or whatever you want."
2. Keep the model as baseline generator and planners as targeted-adjustment owners — do not hand over the forecast.
3. Pilot the next capability on a small cohort (~10 users) before wider rollout, and keep human validation explicit.

## Key takeaways

- Vendor/customer-reported: 98.5% revenue accuracy vs actuals, rolling-forecast cycle 3 days → 4 hours, 11 forecasts automated. Accuracy is a single customer-reported revenue figure with no definition of error metric, horizon, or sample in the story.
- Sequence matters: finance harmonization and platform standardization preceded AI; the AI gain is attributed to that foundation.
- The 10-minute cash-flow forecast is an early-adopter pilot result, not a production outcome for the whole group.

## Evidence

**T3** — Workday describes a planning change across seven TX Group businesses. The team also standardized its planning process.

## Source

[Workday (reporting TX Group's Group Head of Cloud ERP Planning)](https://workday.com/en-us/customer-stories/q-z/tx-group-pioneered-adaptive-decision-intelligence.html) · Workday / TX Group · unknown
