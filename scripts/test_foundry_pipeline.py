#!/usr/bin/env python3
"""Unit tests for the multi-agent Intelligence Foundry pipeline."""
import json
import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import foundry_pipeline as fp


class FoundryPipelineTests(unittest.TestCase):
    def setUp(self):
        self.ontology = fp.load_ontology(fp.ROOT)

    def test_prefilter_accepts_clean_story_and_rejects_bad_candidates(self):
        existing = {"status:12345", "example.com/already-have"}

        ok, info = fp.prefilter_candidate(
            {
                "url": "https://engineering.acme.io/real-rag-postmortem",
                "title": "How we fixed stale policy chunks in production",
                "organization": "Acme Engineering",
                "raw_text": "Our internal RAG served outdated 2022 policy PDFs until we added effective dates and pre-retrieval ACL checks.",
            },
            existing,
        )
        self.assertTrue(ok)
        self.assertEqual(info, "engineering.acme.io/real-rag-postmortem")

        bad_cases = [
            ({"url": "http://insecure.com/a", "raw_text": "x" * 120}, "non-https"),
            ({"url": "https://exa.ai/library/podcast/foo", "raw_text": "x" * 120}, "wrapper host"),
            ({"url": "https://x.com/user/status/12345", "raw_text": "x" * 120}, "duplicate"),
            ({"url": "https://blog.io/post", "organization": "Exa.ai", "raw_text": "x" * 120}, "exa wrapper"),
            ({"url": "https://blog.io/post", "title": "Composite teaching narrative", "raw_text": "x" * 120}, "synthetic"),
            ({"url": "https://blog.io/short", "raw_text": "Too short."}, "insufficient"),
        ]
        for cand, expected in bad_cases:
            passed, reason = fp.prefilter_candidate(cand, existing)
            self.assertFalse(passed, f"Expected reject for {cand}")
            self.assertIn(expected, reason)

    def test_slop_scanner_catches_banned_phrases(self):
        clean = "The refund tool returned HTTP 200 while silently approving $64 refunds."
        self.assertEqual(fp.scan_slop(clean), [])

        sloppy = "In today's landscape, it's not just a bug, it's a seamless game-changer to unlock value."
        hits = fp.scan_slop(sloppy)
        self.assertGreaterEqual(len(hits), 4)

    def test_snap_graph_record_enforces_canonical_ontology(self):
        good, errs = fp.snap_graph_record(
            "demo-story",
            {
                "deployment_cluster": "demo-cluster",
                "workflow": "Refund triage",
                "failure_mode": "Told customer denied while issuing refund",
                "root_causes": [{"id": "missing-deterministic-validation", "provenance": "reported", "note": "No post-decision check."}],
                "solution_patterns": [{"id": "deterministic-pre-execution-validator", "fix_status": "implemented", "note": "Added server gate."}],
                "eval_tests": ["Reject mismatched refund reply and tool write."],
                "constraints": ["Human review above $50."],
                "earliest_detection_phase": "evaluation-hardening",
                "severity": "critical",
                "extraction_confidence": 0.92,
            },
            self.ontology,
        )
        self.assertIsNotNone(good)
        self.assertEqual(errs, [])
        self.assertEqual(good["deployment_cluster"], "demo-cluster")

        bad, bad_errs = fp.snap_graph_record(
            "bad-story",
            {
                "root_causes": [{"id": "made-up-cause", "provenance": "maybe", "note": "bad"}],
                "solution_patterns": [{"id": "made-up-fix", "fix_status": "shipped", "note": "bad"}],
                "earliest_detection_phase": "never",
                "severity": "catastrophic",
            },
            self.ontology,
        )
        self.assertIsNone(bad)
        self.assertGreaterEqual(len(bad_errs), 4)

        skipped, skip_errs = fp.snap_graph_record(
            "role-profile",
            {"skip": True, "reason": "Role overview without an AI system failure."},
            self.ontology,
        )
        self.assertEqual(skip_errs, [])
        self.assertEqual(skipped, {"story_id": "role-profile", "skip": True, "reason": "Role overview without an AI system failure."})

        bad_skip, bad_skip_errs = fp.snap_graph_record("role-profile", {"skip": True, "reason": "   "}, self.ontology)
        self.assertIsNone(bad_skip)
        self.assertTrue(bad_skip_errs)

    def test_manifest_generation_and_quarantine(self):
        with tempfile.TemporaryDirectory() as tmp:
            out_dir = Path(tmp) / "manifests"
            summary = fp.run_batch(
                [
                    {
                        "url": "https://engineering.example.org/new-case-study-2026",
                        "title": "Fixing duplicate writes in ERP sync",
                        "organization": "Example Corp",
                        "raw_text": "Retrying failed API calls caused duplicate journal entries until we added idempotency keys and verified record IDs.",
                    },
                    {
                        "url": "https://exa.ai/library/podcast/junk",
                        "title": "Junk wrapper",
                        "raw_text": "Should be rejected by stage 1 prefilter." * 5,
                    },
                ],
                mode="manifest",
                root=fp.ROOT,
                out_dir=out_dir,
            )
            self.assertEqual(summary["passed_prefilter"], 1)
            self.assertEqual(summary["rejected_prefilter"], 1)
            self.assertEqual(summary["manifests_written"], 1)
            files = list(out_dir.glob("*.manifest.json"))
            self.assertEqual(len(files), 1)
            manifest = json.loads(files[0].read_text("utf-8"))
            self.assertEqual(manifest["routing"]["stage3a_author"], "codex/gpt-6.3-astra")
            self.assertEqual(manifest["routing"]["stage4a_critic_notes_only"], "claudeAgent/claude-opus-5-6")
            self.assertEqual(manifest["routing"]["stage4b_cold_gate"], "antigravity/gemini-helium")
            sonnet = manifest["prompts"]["sonnet_graph"]
            self.assertIn("missing-offline-evals: Missing offline evals & golden sets", sonnet)
            self.assertIn("human-exception-routing: Human exception routing & review queues", sonnet)
            self.assertIn("fault-isolation-and-queue-design: Fault isolation & resilient queue design", sonnet)
            self.assertIn('"skip": true', sonnet)


if __name__ == "__main__":
    unittest.main()
