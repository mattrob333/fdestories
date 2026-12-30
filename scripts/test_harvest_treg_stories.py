#!/usr/bin/env python3
"""Unit tests for the multi-platform treg.to FDE story harvester."""
import io
import json
import sys
import tempfile
import unittest
import urllib.error
from datetime import datetime, timedelta, timezone
from pathlib import Path
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parent))
import harvest_treg_stories as hts
import sync_fde_jobs as jobs_mod


class HarvestTregStoriesTests(unittest.TestCase):
    def test_metadata_prefilter_blocks_bad_sources(self):
        existing_ids = {"example.com/already-have"}
        existing_titles = ["How Stripe stopped silent duplicate invoice retries in production"]
        seen = set()

        good = {
            "platform": "reddit",
            "url": "https://www.reddit.com/r/dataengineering/comments/abc123/how_our_rag_failed/",
            "title": "How our enterprise RAG retrieval silently returned stale policy docs",
            "subreddit": "dataengineering",
            "score": 42,
            "comments": 14,
        }
        ok, info = hts.metadata_prefilter(good, existing_ids, existing_titles, seen)
        self.assertTrue(ok)
        self.assertIn("reddit.com/r/dataengineering/comments/abc123", info)

        # Within-run duplicate
        ok_dup, reason_dup = hts.metadata_prefilter(good, existing_ids, existing_titles, seen)
        self.assertFalse(ok_dup)
        self.assertIn("within harvest run", reason_dup)

        cases = [
            ({**good, "url": "https://example.com/already-have"}, "existing/removed"),
            ({**good, "url": "https://www.reddit.com/r/ChatGPT/comments/x1/hi/", "subreddit": "ChatGPT"}, "banned consumer"),
            ({**good, "url": "https://www.reddit.com/r/dataengineering/comments/x2/hi/", "score": 2, "comments": 1}, "low reddit signal"),
            ({**good, "platform": "web", "url": "https://blog.foo.com/top-10", "title": "Top 10 AI tools for beginners"}, "listicle"),
            ({**good, "platform": "web", "url": "https://exa.ai/library/podcast/foo", "title": "Enterprise AI incident review"}, "wrapper host"),
            ({**good, "platform": "youtube", "url": "https://www.youtube.com/watch?v=123", "title": "Quick RAG demo reel", "duration_sec": 90}, "short youtube clip"),
            ({**good, "platform": "web", "url": "https://stripe.dev/dup", "title": "Stripe stopped silent duplicate invoice retries in production"}, "near-duplicate title"),
        ]
        for cand, expect in cases:
            ok_c, reason_c = hts.metadata_prefilter(cand, existing_ids, existing_titles, set())
            self.assertFalse(ok_c, f"Expected reject for {cand}")
            self.assertIn(expect, reason_c)

    def test_final_text_check_blocks_thin_and_paywalls(self):
        cand = {"url": "https://eng.acme.io/rag-fail", "title": "RAG failure postmortem", "organization": "Acme"}
        ok_thin, r_thin = hts.final_text_check(cand, "Too short.")
        self.assertFalse(ok_thin)
        self.assertIn("insufficient", r_thin)

        ok_wall, r_wall = hts.final_text_check(cand, "Enable JavaScript and cookies to continue reading " + ("x" * 600))
        self.assertFalse(ok_wall)
        self.assertIn("paywall", r_wall)

        ok_good, _ = hts.final_text_check(
            cand,
            "In Q2 our support search pipeline returned outdated 2023 return policies across 40,000 tickets. " * 10,
        )
        self.assertTrue(ok_good)

    def test_round_robin_selection_balances_platforms(self):
        items = [
            {"platform": "reddit", "title": "r1", "score": 20, "comments": 5},
            {"platform": "reddit", "title": "r2", "score": 15, "comments": 4},
            {"platform": "reddit", "title": "r3", "score": 10, "comments": 3},
            {"platform": "hn", "title": "h1", "score": 0, "comments": 0},
            {"platform": "substack", "title": "s1", "score": 0, "comments": 0},
            {"platform": "youtube", "title": "y1", "score": 0, "comments": 0},
        ]
        picked = hts.choose_extraction_batch(items, 4)
        plats = {p["platform"] for p in picked}
        self.assertEqual(plats, {"reddit", "hn", "substack", "youtube"})

    def test_budget_cap_blocks_overage_and_normalizers(self):
        with tempfile.TemporaryDirectory() as tmp:
            cfg = Path(tmp) / "config.json"
            ledger = Path(tmp) / "ledger.jsonl"
            cfg.write_text(json.dumps({"base_url": "https://treg.to", "token": "dummy"}), encoding="utf-8")
            client = hts.StoryTregClient(cfg, max_budget_usd=0.01, daily_budget_usd=0.05, free_only=False, ledger_path=ledger)
            client._free_exhausted.add("treg.web.search")
            with self.assertRaises(jobs_mod.BudgetExceededError):
                client.post("treg.web.search", {"q": "test"}, est_usd=0.02)

        r = hts.normalize_reddit_rows(
            {"output": {"posts": [{"url": "/r/n8n/comments/1/a/", "subreddit": "n8n", "title": "Workflow broke silently in production", "score": 12, "comments": 8, "author": "alice"}]}},
            "broken workflow",
        )
        self.assertEqual(r[0]["url"], "https://www.reddit.com/r/n8n/comments/1/a/")
        self.assertEqual(r[0]["author"], "u/alice")

        s = hts.normalize_search_rows(
            {"output": {"results": [{"url": "https://foo.substack.com/p/rag-fail", "title": "Our RAG broke", "snippet": "Lessons from prod."}]}},
            "web",
            "rag",
        )
        self.assertEqual(s[0]["platform"], "substack")
        self.assertEqual(hts.parse_duration_seconds("24:15"), 1455)
        self.assertEqual(hts.clean_vtt("WEBVTT\n\n00:00:01.000 --> 00:00:04.000\n<c>Hello world</c>\nHello world\n"), "Hello world")

    def test_free_first_paid_fallback_and_daily_cap(self):
        class _Resp:
            status = 200

            def __init__(self, payload, cost_micro=0):
                self._raw = json.dumps(payload).encode("utf-8")
                self.headers = {"X-Treg-Cost-Micro": str(cost_micro)}

            def read(self):
                return self._raw

            def __enter__(self):
                return self

            def __exit__(self, *args):
                return False

        def _http_429(url, msg):
            return urllib.error.HTTPError(
                url, 429, "Too Many Requests", {}, io.BytesIO(json.dumps({"detail": {"message": msg}}).encode("utf-8"))
            )

        with tempfile.TemporaryDirectory() as tmp:
            cfg = Path(tmp) / "config.json"
            ledger = Path(tmp) / "ledger.jsonl"
            cfg.write_text(json.dumps({"base_url": "https://treg.to", "token": "dummy"}), encoding="utf-8")

            # 1) :free succeeds at $0.00 without calling paid route
            seen_urls = []

            def fake_free_ok(req, timeout=45):
                seen_urls.append((req.full_url, req.get_header("X-treg-route-max-cost")))
                return _Resp({"output": {"results": []}}, cost_micro=0)

            client1 = hts.StoryTregClient(cfg, max_budget_usd=0.05, daily_budget_usd=0.05, free_only=False, ledger_path=ledger)
            with mock.patch("urllib.request.urlopen", side_effect=fake_free_ok):
                client1.post("treg.web.search", {"q": "rag"}, est_usd=0.0015, max_cost_usd=0.005)
            self.assertEqual([u for u, _ in seen_urls], ["https://treg.to/call/treg.web.search:free"])
            self.assertEqual(client1.spend, 0.0)
            self.assertEqual(client1.last_tool_id, "treg.web.search:free")

            # 2) :free hourly 429 falls back to paid, clamps max-cost header to remaining daily budget, caches exhaustion
            now = datetime.now(timezone.utc)
            yesterday = (now - timedelta(days=1)).isoformat(timespec="seconds").replace("+00:00", "Z")
            today = now.isoformat(timespec="seconds").replace("+00:00", "Z")
            ledger.write_text(
                json.dumps({"at": yesterday, "cost_usd": 0.05}) + "\n"
                + json.dumps({"at": today, "cost_usd": 0.047}) + "\n",
                encoding="utf-8",
            )
            calls = []

            def fake_fallback(req, timeout=45):
                calls.append((req.full_url, req.get_header("X-treg-route-max-cost")))
                if req.full_url.endswith(":free"):
                    raise _http_429(req.full_url, "Your team has used its free calls for this hour. More at 00:00 UTC")
                return _Resp({"output": {"results": ["ok"]}}, cost_micro=2500)

            client2 = hts.StoryTregClient(cfg, max_budget_usd=0.05, daily_budget_usd=0.05, free_only=False, ledger_path=ledger)
            self.assertAlmostEqual(client2.prior_daily_spend, 0.047, places=6)
            with mock.patch("urllib.request.urlopen", side_effect=fake_fallback):
                res = client2.post("treg.google.serp.organic", {"q": "fde"}, est_usd=0.001, max_cost_usd=0.005)
            self.assertEqual(res["output"]["results"], ["ok"])
            self.assertEqual(calls[0][0], "https://treg.to/call/treg.google.serp.organic:free")
            self.assertEqual(calls[1][0], "https://treg.to/call/treg.google.serp.organic")
            self.assertEqual(calls[1][1], "0.00300")
            self.assertIn("treg.google.serp.organic", client2._free_exhausted)
            self.assertEqual(client2.last_tool_id, "treg.google.serp.organic")
            self.assertAlmostEqual(client2.prior_daily_spend + client2.spend, 0.0495, places=6)

            # 3) Remaining today budget ($0.0005) blocks another $0.001 paid call
            with self.assertRaises(jobs_mod.BudgetExceededError):
                client2.post("treg.google.serp.organic", {"q": "fde2"}, est_usd=0.001, max_cost_usd=0.005)
            self.assertTrue(client2.budget_cap_reached)

    def test_max_age_hours_fresh_skip(self):
        with tempfile.TemporaryDirectory() as tmp:
            out_dir = Path(tmp) / "run"
            out_dir.mkdir()
            (out_dir / "01_harvest_raw.json").write_text("{}", encoding="utf-8")
            cfg = Path(tmp) / "config.json"
            cfg.write_text(json.dumps({"base_url": "https://treg.to", "token": "dummy"}), encoding="utf-8")
            ledger = Path(tmp) / "ledger.jsonl"
            res = hts.run_harvest(cfg, out_dir, max_age_hours=20, ledger_path=ledger)
            self.assertEqual(res["status"], "fresh_skip")


if __name__ == "__main__":
    unittest.main()
