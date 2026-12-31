#!/usr/bin/env python3
"""Offline unit tests for scripts/sync_fde_jobs.py."""
from __future__ import annotations

import json
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import sync_fde_jobs as sj


def test_ats_board_parsers() -> None:
    # 1. Greenhouse
    gh_rows, gh_inv = sj.parse_ats_board_rows(
        {"output": {"jobs": [{"title": "Forward Deployed AI Engineer", "absolute_url": "https://boards.greenhouse.io/databricks/jobs/123", "location": {"name": "San Francisco, CA"}, "content": "<p>Build LLM agents with Python, SQL, and Databricks.</p>", "updated_at": "2026-12-28T10:00:00Z"}]}},
        {"company_name": "Databricks", "company_domain": "databricks.com", "ats": "greenhouse", "board": "databricks", "sector": "horizontal-enterprise"},
    )
    assert len(gh_rows) == 1 and gh_inv == 0
    assert gh_rows[0]["direct_ats"] is True and gh_rows[0]["source_kind"] == "direct_ats"

    # 2. Ashby
    ash_rows, ash_inv = sj.parse_ats_board_rows(
        {"output": {"jobs": [{"title": "Forward Deployed Engineer", "jobUrl": "https://jobs.ashbyhq.com/openai/abc", "location": "New York, NY", "isRemote": False, "workplaceType": "Hybrid", "descriptionPlain": "Deploy enterprise AI systems with customers.", "compensation": {"compensationTierSummary": "$200k - $300k"}, "publishedAt": "2026-12-29"}]}},
        {"company_name": "OpenAI", "company_domain": "openai.com", "ats": "ashby", "board": "openai"},
    )
    assert len(ash_rows) == 1 and ash_inv == 0
    assert ash_rows[0]["work_mode"] == "Hybrid" and ash_rows[0]["salary_display"]

    # 3. Lever
    lv_rows, lv_inv = sj.parse_ats_board_rows(
        [{"text": "Forward Deployed ML Engineer", "hostedUrl": "https://jobs.lever.co/cohere/xyz", "categories": {"location": "Toronto, Canada", "commitment": "Full-time"}, "descriptionPlain": "Production RAG deployments.", "createdAt": 1766900000000}],
        {"company_name": "Cohere", "company_domain": "cohere.com", "ats": "lever", "board": "cohere"},
    )
    assert len(lv_rows) == 1 and lv_inv == 0 and lv_rows[0]["employment_type"] == "Full-time"

    # 4. Workable
    wk_rows, wk_inv = sj.parse_ats_board_rows(
        {"results": [{"title": "Senior Forward Deployed Engineer", "shortcode": "ABCD1234", "city": "London", "country": "GB", "description": "Customer LLM integration.", "published_on": "2026-12-27"}]},
        {"company_name": "DeepL", "company_domain": "deepl.com", "ats": "workable", "board": "deepl"},
    )
    assert len(wk_rows) == 1 and wk_inv == 0
    assert "apply.workable.com/deepl/j/ABCD1234" in wk_rows[0]["apply_url"]

    # 5. SmartRecruiters
    sr_rows, sr_inv = sj.parse_ats_board_rows(
        {"content": [{"id": "9988", "name": "Staff AI Deployment Engineer", "location": {"city": "Santa Clara", "region": "CA", "country": "US"}, "releasedDate": "2026-12-26T00:00:00Z"}]},
        {"company_name": "ServiceNow", "company_domain": "servicenow.com", "ats": "smartrecruiters", "board": "ServiceNow"},
    )
    assert len(sr_rows) == 1 and sr_inv == 0
    assert "jobs.smartrecruiters.com/ServiceNow/9988" in sr_rows[0]["apply_url"]


def test_routed_jobspipe_regression_and_hirebase() -> None:
    # Regression test: routed treg.companies.jobs.search returning Jobspipe schema previously dropped 100% of rows!
    routed_jp = {
        "_treg": {"served_by": "jobspipe.jobs.search"},
        "output": {
            "jobs": [{
                "job_title": "Forward Deployed AI Engineer",
                "company": "Acme Corp",
                "company_domain": "acme.com",
                "url": "https://www.indeed.com/viewjob?jk=abc",
                "final_url": "https://jobs.ashbyhq.com/acme/1111",
                "date_posted": "2026-12-29T00:00:00+00:00",
                "location": "New York, NY",
                "country_code": "US",
                "remote": False,
                "seniority": "senior",
                "min_annual_salary_usd": 180000,
                "max_annual_salary_usd": 240000,
                "technology_slugs": ["snowflake", "python"],
                "description": "Acme builds enterprise RAG workflows on Snowflake and Python. Own customer deployments end to end.",
                "ghost_score": 12,
            }]
        },
    }
    rows, inv, served = sj.parse_routed_rows(routed_jp)
    assert served == "jobspipe.jobs.search"
    assert len(rows) == 1 and inv == 0
    assert rows[0]["apply_url"] == "https://jobs.ashbyhq.com/acme/1111"
    assert rows[0]["direct_ats"] is True
    assert rows[0]["ghost_score"] == 12
    assert rows[0]["ghost_score_provider"] == "jobspipe"

    # Hirebase schema
    hb_payload = {
        "jobs": [{
            "company_name": "Ramp",
            "job_title_en": "Senior Forward Deployed Engineer",
            "application_link": "https://jobs.ashbyhq.com/ramp/2222",
            "location_raw": "New York, NY",
            "location_type": "Hybrid",
            "job_type": "Full Time",
            "experience_level": "Senior",
            "requirements_summary": "Build financial workflow automation agents with Python and SQL.",
            "salary_range": {"min": 190000, "max": 250000, "currency": "USD", "period": "yearly"},
            "recruiter_agency": False,
            "date_posted": "2026-12-28",
        }]
    }
    hb_rows, hb_inv = sj.parse_hirebase_rows(hb_payload)
    assert len(hb_rows) == 1 and hb_inv == 0 and hb_rows[0]["seniority"] == "Senior"


def test_role_filters() -> None:
    assert sj.is_fde_role("Forward Deployed Engineer")
    assert sj.is_fde_role("Senior FDE, AI Platform")
    assert not sj.is_fde_role("Front Desk Executive")
    assert not sj.is_fde_role("Account Executive, Forward Deployed Sales")
    # Adjacent requires both AI term and customer-delivery signal.
    assert sj.is_fde_role("Applied AI Engineer", "Own enterprise LLM deployment and customer integration.", lane="adjacent")
    assert not sj.is_fde_role("Solutions Engineer", "Own customer onboarding for payroll SaaS.", lane="adjacent")
    assert not sj.is_fde_role("Applied AI Engineer", "Pretrain research models internally.", lane="adjacent")


def test_enrichment_and_sanitization() -> None:
    stories = [{
        "id": "demo-rag-story",
        "title": "Clinic fixed stale RAG policies",
        "evidence_tier": "T2",
        "industries": ["healthcare"],
        "platforms_used": ["snowflake", "anthropic-claude"],
        "problem_types": ["evaluation-measurement", "data-quality-silos"],
    }]
    row = {
        "title": "Senior Forward Deployed AI Engineer",
        "company": "MedOps",
        "company_domain": "medops.example",
        "location": "Boston, MA",
        "country": "US",
        "work_mode": "Remote",
        "employment_type": "Full-time",
        "apply_url": "https://jobs.ashbyhq.com/medops/555",
        "posted_at": "2026-12-29",
        "skills": ["python", "snowflake"],
        "description": "<p>Build LLM evaluation harnesses on Snowflake and Claude for enterprise rollouts. Wave 2 intake/foo source excerpt. Equal opportunity employer benefits include dental.</p>",
        "source": "jobspipe-jobs",
        "_lane": "explicit",
    }
    job, err = sj.enrich_and_sanitize_job(row, {"snowflake", "anthropic-claude"}, {"healthcare", "financial-services"}, stories)
    assert err == "" and job is not None
    assert "snowflake" in job["platforms"] and "anthropic-claude" in job["platforms"]
    assert "Python" in job["skills"]
    assert job["seniority"] == "Senior"
    assert job["sector"] == ""  # Uncertain sector stays empty string, never null
    assert "wave 2" not in job["summary"].lower()
    assert "equal opportunity" not in job["summary"].lower()
    assert len(job["matched_stories"]) == 1 and job["matched_stories"][0]["id"] == "demo-rag-story"


def test_cross_run_budget_cap() -> None:
    with tempfile.TemporaryDirectory() as td:
        tmp = Path(td)
        cfg = tmp / "cfg.json"
        cfg.write_text(json.dumps({"token": "dummy-token", "base_url": "https://treg.to"}), encoding="utf-8")
        ledger = tmp / "ledger.jsonl"
        today = sj.utc_today_str()
        ledger.write_text(json.dumps({"utc_day": today, "cost_usd": 0.22}) + "\n", encoding="utf-8")
        client = sj.TregClient(cfg, max_budget_usd=0.25, dry_run=False, ledger_path=ledger)
        assert abs(client.remaining_budget - 0.03) < 1e-6
        raised = False
        try:
            client.post("jobspipe.jobs.search", {"limit": 10}, est_usd=0.05)
        except sj.BudgetExceededError:
            raised = True
        assert raised, "Expected BudgetExceededError from prior UTC-day ledger spend"


def test_reconciliation_invariant() -> None:
    rows = [
        {"title": "Forward Deployed Engineer", "company": "Acme", "apply_url": "https://jobs.ashbyhq.com/acme/1", "posted_at": "2026-12-29"},
        {"title": "Sales Manager", "company": "Acme", "apply_url": "https://jobs.ashbyhq.com/acme/2", "posted_at": "2026-12-29"},
    ]
    kept, inv, rej, reasons = sj._reconcile_batch(3, 1, rows, set(), set(), [], "2026-12-01")
    assert 3 == inv + rej + len(kept)
    assert len(kept) == 1 and rej == 1 and inv == 1 and reasons["non_fde_role"] == 1


if __name__ == "__main__":
    test_ats_board_parsers()
    test_routed_jobspipe_regression_and_hirebase()
    test_role_filters()
    test_enrichment_and_sanitization()
    test_cross_run_budget_cap()
    test_reconciliation_invariant()
    print("test_sync_fde_jobs: all assertions passed")
