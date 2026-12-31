"""Local validation and sync regressions. No GitHub, SSH, build or push calls."""
import json
import subprocess
import tempfile
import unittest
from argparse import Namespace
from pathlib import Path
from unittest.mock import patch

import autopilot_sync as sync
import editorial_audit as audit
import sync_fde_jobs as jobs_sync
import validate_content as gate


class EditorialTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.docs, cls.tax, cls.routes = gate.load()
        cls.path = next(iter(cls.docs))
        cls.fields, cls.body = cls.docs[cls.path]

    def validate(self, body=None, **kwargs):
        return gate.validate({**self.fields, **kwargs}, body or self.body, self.path, self.tax, self.routes)

    def test_metadata(self):
        for key in gate.FIELDS:
            with self.subTest(key=key), self.assertRaises(ValueError):
                gate.validate({k:v for k,v in self.fields.items() if k != key},
                              self.body, self.path, self.tax, self.routes)
        for bad in ({"date": "2025-02-29"}, {"date": "2026-10-24T16:00:31.000Z"},
                    {"source_type": "unsupported"}, {"url": "ftp://example.org"},
                    {"training_eligible": True}, {"training_eligible": "false"},
                    {"key_takeaways": ["partial..."]}, {"summary": "cut off…"},
                    *({key: ["nonexistent"]} for key in gate.TAGS)):
            with self.subTest(bad=bad), self.assertRaises(ValueError):
                self.validate(**bad)

    def test_secrets_paths_and_links(self):
        for text in (r"C:\Users\test", "C:/Users/test", "/Users/test", "intake/grok/example",
                     "<script>alert(1)</script>", "[bad](../entries/wrong.md)",
                     "[x](/stories/nothing)", "[x](https://fdestories.com/stories/missing.md)",
                     "[x](#missing)", "[x](javascript:alert(1))",
                     *(prefix + "x"*22 for prefix in ("sk-", "ghp_", "AIza", "tvly-"))):
            with self.subTest(text=text), self.assertRaises(ValueError):
                self.validate(body=self.body + "\n" + text)
        self.validate(body="[link](" + self.path + ".md#context)")

    def test_canonical_identity(self):
        self.assertEqual(gate.canonical("https://www.example.com/a/?utm_source=someone#foo"),
                         gate.canonical("http://example.com/a"))
        self.assertEqual(gate.canonical("https://twitter.com/old/status/123?s=1"),
                         gate.canonical("https://x.com/new/status/123/photo/1"))
        with self.assertRaises(ValueError):
            gate.parse("---\nid: a\nid: b\n---\nbody")

    def test_exports(self):
        outputs = gate.exports(self.docs, self.tax, "https://example.org")
        self.assertEqual(outputs["content/index.json"], outputs["public/api/index.json"])
        data = json.loads(outputs["content/index.json"])
        ids = {s["id"] for s in data["stories"]}
        self.assertEqual(len(ids), data["counts"]["stories"])
        for tags in data["by_tag"].values():
            self.assertTrue(all(set(values) <= ids for values in tags.values()))
        for row in data["playbooks"]:
            self.assertTrue(set(row["cited_story_ids"]) <= ids)
        for row in data["playbooks"]:
            self.assertEqual(outputs["public/llms.txt"].count(row["markdown_url"] + ")"), 1)
            self.assertTrue(row["html_url"].startswith("https://example.org/"))
            self.assertIn(row["html_url"], outputs["public/llms-full.txt"])
        in_brief = sum(outputs["public/llms.txt"].count(row["markdown_url"] + ")") for row in data["stories"])
        self.assertEqual(in_brief, min(len(data["stories"]), gate.BRIEF_LIMIT))
        for row in data["stories"]:
            self.assertTrue(row["html_url"].startswith("https://example.org/"))
            if len(outputs["public/llms-full.txt"].encode()) < gate.FULL_LIMIT - 5000:
                self.assertIn(row["source_url"], outputs["public/llms-full.txt"])

    def test_export_limits(self):
        docs = {path: row for path, row in self.docs.items() if path.startswith("/playbooks/")}
        for i in range(502):
            slug = f"example-{i}"
            f = dict(self.fields, id=slug, title=slug, date="2025-01-01", evidence_tier="T3")
            docs["/stories/" + slug] = f, "Useful context. " * 300
        docs["/stories/example-501"][0]["evidence_tier"] = "T1"
        docs["/stories/example-500"][0]["date"] = "2026-10-01"
        out = gate.exports(docs, self.tax, gate.SITE)
        short = out["public/llms.txt"]
        self.assertEqual(short.count("/stories/"), 500)
        self.assertIn("/stories/example-501.md", short)
        self.assertIn("/stories/example-500.md", short)
        full = out["public/llms-full.txt"]
        self.assertLessEqual(len(full.encode()), 2_000_000)
        self.assertIn("stories omitted", full)
        self.assertIn("/stories/example-501)", full)

    def test_templates_export_and_links(self):
        templates = gate.load_templates(gate.ROOT, self.routes, "https://example.org")
        self.assertEqual(len(templates), 10)
        outputs = gate.exports(self.docs, self.tax, "https://example.org", templates)
        data = json.loads(outputs["content/index.json"])
        self.assertEqual(data["counts"]["templates"], 10)
        self.assertEqual(data["total_templates"], 10)
        ids = {s["id"] for s in data["stories"]}
        for row in data["templates"]:
            self.assertTrue(set(row["cited_story_ids"]) <= ids)
            self.assertEqual(outputs["public/llms.txt"].count(row["markdown_url"] + ")"), 1)


def sample():
    return dict(url="https://x.com/Example/status/12345678", author_handle="@Example",
                topic="A retry created two support tickets", evidence_tier="T2",
                text_summary="A linear queue sent the same box through an epic number of steps.",
                failure_mode="An agent submitted the same ticket twice after a timeout.",
                fix="Look up the transaction identifier before attempting a second write.",
                date="2026-10-24T16:00:31.000Z", platforms=["GitHub", "Claude"])


class IntakeTests(unittest.TestCase):
    def setUp(self):
        self.docs, self.tax, self.routes = gate.load()
        self.report = dict(examined=0, unchanged=0, quarantined=0)
        self.changes = {}
        cache = sync.ROOT / ".autopilot"
        cache.mkdir(exist_ok=True)
        temp = tempfile.TemporaryDirectory(dir=cache)
        self.addCleanup(temp.cleanup)
        self.out = Path(temp.name)
        state = patch.object(sync, "STATE", self.out)
        state.start()
        self.addCleanup(state.stop)

    def collect(self, items):
        sync.collect("github", items, self.docs, self.tax, self.routes,
                     self.changes, self.report, False)

    def test_individual_quarantine(self):
        item = sample()
        self.collect([None, {}, {**item, "fix": "/Users/test/private"}, item,
                      {**item, "topic": "Duplicate with a different title"}])
        self.assertEqual(len(self.changes), 1)
        self.assertEqual(self.report["quarantined"], 4)
        reasons = list((self.out / "quarantine").glob("*.reason.json"))
        self.assertEqual(len(reasons), 4)
        for reason in reasons:
            self.assertNotIn("/Users/", reason.read_text("utf-8"))
        f, _ = gate.parse(next(iter(self.changes.values())))
        self.assertEqual(f["date"], "2026-10-24")
        self.assertEqual(set(f["platforms_used"]), {"github", "anthropic-claude"})
        self.assertFalse(f["training_eligible"])

    def test_mac_unavailable_and_dry_run(self):
        args = Namespace(skip_mac=False, dry_run=True, skip_build=True, push=True, max_mac=15)
        with patch.object(sync, "MAC", "host"), patch.object(sync, "REMOTE", "/r/"), \
             patch.object(sync, "MAC_KEY", "k"), \
             patch.object(sync, "mac", side_effect=subprocess.TimeoutExpired("ssh", 8)), \
             patch.object(sync, "github", return_value=[sample()]), \
             patch.object(sync, "run", return_value="checked") as runner:
            sync.sync(args, self.report)
            self.assertEqual(self.report["changes"], 1)
            self.assertIn("unavailable", self.report["mac"])
            runner.assert_called_once()
            self.assertIn("--check", runner.call_args.args[0])
            self.assertFalse(list(self.out.iterdir()))

    def test_blocklist(self):
        (self.out / "content").mkdir()
        (self.out / "content/removed_ids.json").write_text(
            '["x-formername-12345678", "https://example.org/removed-story?utm_source=x"]', "utf-8")
        blocked = gate.removals(self.out)
        self.assertIn("id:x-formername-12345678", blocked)
        self.assertIn("status:12345678", blocked)
        self.assertIn("example.org/removed-story", blocked)
        with patch.object(gate, "removals", return_value=blocked):
            self.collect([sample()])
        self.assertEqual(self.report["quarantined"], 1)
        self.assertFalse(self.changes)

    def test_distiller(self):
        f, body = next(iter(self.docs.values()))
        f = {**f, "id": "dist-sample", "url": "https://engineering.example.com/unique-postmortem-case", "title": "Unique Postmortem Case Title Here"}
        raw = gate.render(f, body)
        raw = "\n".join(line for line in raw.splitlines() if not line.startswith("evidence_tier:"))
        raw = raw.replace("## Context", "## Context\n\n- **Pipeline:** private\n- **Quality gates:** private\n- **Channel:** private")
        raw += "\n- **Tier:** `T2`"
        strict_rec = {
            "pipeline_version": "v3-strict",
            "publish_ready": True,
            "ml_strict_pass": True,
            "critic_approved": True,
            "has_real_system_context": True,
            "has_concrete_problem": True,
            "has_concrete_solution": True,
            "has_concrete_outcome": True,
            "has_implemented_fix": True,
            "is_promotional_or_vendor_pitch": False,
            "is_opinion_only": False,
            "is_tutorial_or_101": False,
            "is_hypothetical_or_composite": False,
            "is_academic_benchmark_only": False,
            "is_consumer_or_non_enterprise": False,
            "is_group_debate_thread": False,
            "is_synthetic": False,
        }
        # Legacy v2 record (missing v3-strict) must be rejected
        with self.assertRaises(ValueError):
            sync.candidate("mac", {"id": f["id"], "text": raw, "record": {}}, self.tax)
        # Missing/false critic_approved or publish_ready must be rejected
        for req in ("critic_approved", "publish_ready", *sync.STRICT_POSITIVE_FLAGS):
            with self.subTest(missing_req=req), self.assertRaises(ValueError):
                sync.candidate("mac", {"id": f["id"], "text": raw, "record": {**strict_rec, req: False}}, self.tax)
        # Opinion/promo/debate flags must be rejected
        for flag in sync.STRICT_NEGATIVE_FLAGS:
            with self.subTest(flag=flag), self.assertRaises(ValueError):
                sync.candidate("mac", {"id": f["id"], "text": raw, "record": {**strict_rec, flag: True}}, self.tax)
        # Reddit anonymous post caps at T4 and derives r/<subreddit>; Exa caps at T3 and requires real org
        rf = {**f, "url": "https://www.reddit.com/r/LocalLLaMA/comments/abc123/real_build/", "organization": "reddit.com"}
        r_raw = "\n".join(line for line in gate.render(rf, body).splitlines() if not line.startswith("evidence_tier:")) + "\n- **Tier:** `T2`"
        r_res, _ = sync.candidate("mac", {"id": rf["id"], "text": r_raw, "record": dict(strict_rec)}, self.tax)
        self.assertEqual(r_res["evidence_tier"], "T4")
        self.assertEqual(r_res["organization"], "r/LocalLLaMA")
        ef = {**f, "url": "https://exa.ai/library/podcast/xyz123/episode/abc456", "organization": "Latent Space"}
        e_raw = "\n".join(line for line in gate.render(ef, body).splitlines() if not line.startswith("evidence_tier:")) + "\n- **Tier:** `T2`"
        e_res, _ = sync.candidate("mac", {"id": ef["id"], "text": e_raw, "record": dict(strict_rec)}, self.tax)
        self.assertEqual(e_res["evidence_tier"], "T3")
        with self.assertRaises(ValueError):
            ef_bad = {**ef, "organization": "exa.ai"}
            e_bad_raw = "\n".join(line for line in gate.render(ef_bad, body).splitlines() if not line.startswith("evidence_tier:")) + "\n- **Tier:** `T3`"
            sync.candidate("mac", {"id": ef_bad["id"], "text": e_bad_raw, "record": dict(strict_rec)}, self.tax)
        # Valid v3-strict passes and sets How they fixed it
        item = {"id": f["id"], "text": raw, "record": dict(strict_rec)}
        result, text = sync.candidate("mac", item, self.tax)
        self.assertEqual(result["evidence_tier"], "T2")
        self.assertNotIn("private", text)
        self.assertIn("## How they fixed it", text)
        item["record"]["evidence_tier"] = "T5"
        self.assertEqual(sync.candidate("mac", item, self.tax)[0]["evidence_tier"], "T5")
        item["record"]["evidence_tier"] = "T2-first-hand-practitioner"
        self.assertEqual(sync.candidate("mac", item, self.tax)[0]["evidence_tier"], "T2")
        # Near-duplicate title rejected in collect()
        dup_item = {**sample(), "url": "https://x.com/Other/status/99999999", "author_handle": "@Other",
                    "topic": "Stripe Security Agents: Threat Modeling and Routing Guardrails"}
        self.collect([dup_item])
        self.assertEqual(self.report["quarantined"], 1)
        self.assertFalse(self.changes)

    def test_strict_editorial_rules(self):
        path, (fields, body) = next(iter(self.docs.items()))
        for bad in (
            {"organization": "exa.ai"},
            {"organization": "ex a.ai - Eye On A.I."},
            {"organization": "someblog.dev"},
            {"organization": "arxiv.org"},
            {"author": "LinkedIn X Bluesky WhatsApp Email"},
            {"author": "podcast_guest"},
            {"evidence_tier": "T1", "url": "https://arxiv.org/abs/2601.12345"},
            {"evidence_tier": "T1", "url": "https://exa.ai/library/podcast/abc/episode/def", "organization": "Latent Space"},
            {"evidence_tier": "T1", "url": "https://www.reddit.com/r/LocalLLaMA/comments/abc/test/", "organization": "r/LocalLLaMA"},
        ):
            with self.subTest(bad=bad), self.assertRaises(ValueError):
                gate.validate({**fields, **bad}, body, path, self.tax, self.routes)
        # Valid T3 exa.ai with real org and valid T4 reddit with r/<subreddit> pass
        gate.validate({**fields, "evidence_tier": "T3", "url": "https://exa.ai/library/podcast/abc/episode/def", "organization": "Latent Space"}, body, path, self.tax, self.routes)
        gate.validate({**fields, "evidence_tier": "T4", "url": "https://www.reddit.com/r/LocalLLaMA/comments/abc/test/", "organization": "r/LocalLLaMA"}, body, path, self.tax, self.routes)
        for bad_body in ("This worked engagement at Widget Co shows...", "A composite teaching narrative."):
            with self.subTest(bad_body=bad_body), self.assertRaises(ValueError):
                gate.validate(fields, body + "\n" + bad_body, path, self.tax, self.routes)

    def test_build_failure_restores_content(self):
        args = Namespace(skip_mac=True, dry_run=False, skip_build=False, push=False, max_mac=15)
        (self.out / "package.json").touch()
        with patch.object(sync, "ROOT", self.out), patch.object(sync, "github", return_value=[sample()]), \
             patch.object(sync, "run", side_effect=["validated", subprocess.CalledProcessError(1, "bun")]):
            with self.assertRaises(subprocess.CalledProcessError):
                sync.sync(args, self.report)
            self.assertFalse(list(self.out.rglob("*.md")))

    def test_pipeline_stats_helper(self):
        # Missing file tolerated cleanly
        text, sig = sync.next_pipeline_stats(self.out, {}, False)
        self.assertFalse(sig)
        self.assertEqual(json.loads(text)["sources_screened"], 0)
        (self.out / "content").mkdir(exist_ok=True)
        (self.out / sync.STATS_FILE).write_text(
            json.dumps({"sources_screened": 1000, "sources_total_batch": 2000, "sources_in_queue": 1000, "sources_rejected": 800}),
            "utf-8",
        )
        # Small delta with no story changes does not trigger commit churn
        _, sig_small = sync.next_pipeline_stats(self.out, {"processed": 1010, "total_candidates": 2000, "rejected": 810}, False)
        self.assertFalse(sig_small)
        # >=250 delta triggers refresh and computes queue
        text_big, sig_big = sync.next_pipeline_stats(self.out, {"processed": 1300, "total_candidates": 2000, "rejected": 1050}, False)
        self.assertTrue(sig_big)
        parsed = json.loads(text_big)
        self.assertEqual(parsed["sources_in_queue"], 700)
        self.assertEqual(parsed["sources_rejected"], 1050)
        # Finishing queue (1000 -> 0) triggers refresh
        text_done, sig_done = sync.next_pipeline_stats(self.out, {"processed": 2000, "total_candidates": 2000, "rejected": 1600}, False)
        self.assertTrue(sig_done)
        self.assertEqual(json.loads(text_done)["sources_in_queue"], 0)

    def test_editorial_audit_flags_dupes_and_commentary(self):
        base_body = (
            "## Context\n\nDetails here.\n\n## What went wrong\n\nSomething broke.\n\n"
            "## Key takeaways\n\n- Check tokens.\n\n## Evidence\n\n**T5** — Report.\n\n## Source\n\n[A](https://example.org)\n"
        )
        stories = {
            "zenity-pocketos-agent-database-deletion": (
                {"id": "zenity-pocketos-agent-database-deletion", "title": "A staging task deleted the PocketOS production database", "organization": "PocketOS", "evidence_tier": "T5", "url": "https://example.org/1", "summary": "PocketOS incident.", "problem_types": ["agent-excessive-agency"], "software_types": ["agentic-workflow"]},
                base_body,
            ),
            "coding-agent-deleted-pocketos-production-database": (
                {"id": "coding-agent-deleted-pocketos-production-database", "title": "Coding agent deleted PocketOS production database with stray Railway token", "organization": "PocketOS", "evidence_tier": "T5", "url": "https://example.org/2", "summary": "Secondary commentary plus a demo, not a production postmortem.", "problem_types": ["agent-excessive-agency"], "software_types": ["finance-ap-automation"]},
                base_body,
            ),
        }
        rep = audit.audit_stories(stories)
        codes = {fl["code"] for item in rep["flags"] for fl in item["flags"]}
        self.assertIn("POSSIBLE_DUPE", codes)
        self.assertIn("COMMENTARY", codes)
        self.assertIn("TAG_MISMATCH", codes)

    def test_jobs_filters_dedupe_and_validation(self):
        self.assertTrue(jobs_sync.is_fde_role("Forward Deployed Engineer"))
        self.assertTrue(jobs_sync.is_fde_role("Senior Forward-Deployed AI Engineer"))
        self.assertTrue(jobs_sync.is_fde_role("Staff FDE - Applied AI"))
        self.assertFalse(jobs_sync.is_fde_role("Front Desk Associate (FDE)"))
        self.assertFalse(jobs_sync.is_fde_role("Account Executive"))
        self.assertFalse(jobs_sync.is_fde_role("Full Disk Encryption Engineer"))
        self.assertTrue(jobs_sync.is_recruiter_noise("Fonzi AI", False))
        self.assertTrue(jobs_sync.is_recruiter_noise("Acme", True))
        self.assertFalse(jobs_sync.is_recruiter_noise("Databricks", False))
        self.assertEqual(
            jobs_sync.clean_apply_url("https://jobs.ashbyhq.com/acme/123?utm_source=x&gh_jid=99"),
            "https://jobs.ashbyhq.com/acme/123?gh_jid=99",
        )
        r_li = jobs_sync.sanitize_job({
            "title": "Forward Deployed Engineer",
            "company": "Acme Corp",
            "location": "New York, NY",
            "country": "US",
            "work_mode": "Remote",
            "salary_display": "$180k–$240k",
            "salary_min": 180000,
            "salary_max": 240000,
            "posted_at": "2026-12-28",
            "ats": "linkedin",
            "direct_ats": False,
            "apply_url": "https://www.linkedin.com/jobs/view/forward-deployed-engineer-123456",
            "skills": ["Python"],
            "source": "crawl4ai-jobs",
        })
        r_ats = jobs_sync.sanitize_job({
            "title": "Forward Deployed Engineer",
            "company": "Acme Corp",
            "location": "New York, NY",
            "country": "US",
            "work_mode": "Unspecified",
            "posted_at": "2026-12-27",
            "ats": "ashby",
            "direct_ats": True,
            "apply_url": "https://jobs.ashbyhq.com/acme/role-123",
            "skills": ["Python", "TypeScript"],
            "source": "treg-companies-jobs",
        })
        merged = jobs_sync.dedupe_jobs([r_li, r_ats])
        self.assertEqual(len(merged), 1)
        self.assertTrue(merged[0]["direct_ats"])
        self.assertEqual(merged[0]["ats"], "ashby")
        self.assertEqual(merged[0]["salary_display"], "$180k–$240k")
        self.assertEqual(merged[0]["work_mode"], "Remote")
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            (root / "content").mkdir()
            feed = jobs_sync.build_feed(merged, 30, ["test"])
            (root / "content/jobs.json").write_text(json.dumps(feed), "utf-8")
            validated, _ = gate.validate_jobs(root)
            self.assertEqual(validated["total_count"], 1)
            feed["total_count"] = 2
            (root / "content/jobs.json").write_text(json.dumps(feed), "utf-8")
            with self.assertRaises(ValueError):
                gate.validate_jobs(root)

    def test_graph_validation_and_determinism(self):
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            (root / "content/graph").mkdir(parents=True)
            (root / "content/graph_ontology.json").write_text(
                (gate.ROOT / "content/graph_ontology.json").read_text("utf-8"), "utf-8")
            (root / "content/removed_ids.json").write_text("[]", "utf-8")
            story_ids = [p.split("/")[-1] for p in self.docs if p.startswith("/stories/")]
            sid, sid2 = story_ids[0], story_ids[1]
            sample_graph = {
                "story_id": sid,
                "deployment_cluster": sid,
                "workflow": "Support triage",
                "failure_mode": "Unverified response",
                "root_causes": [{"id": "missing-offline-evals", "provenance": "reported", "note": "No golden set."}],
                "solution_patterns": [{"id": "golden-eval-ci-gate", "fix_status": "implemented", "note": "Added CI evals."}],
                "eval_tests": ["Block regression when fixture fails."],
                "constraints": ["Human sign-off for refunds."],
                "earliest_detection_phase": "evaluation-hardening",
                "severity": "high",
                "extraction_confidence": 0.88,
            }
            (root / "content/graph" / f"{sid}.json").write_text(json.dumps(sample_graph), "utf-8")
            (root / "content/graph" / f"{sid2}.json").write_text(
                json.dumps({"story_id": sid2, "skip": True, "reason": "Role profile without an AI failure incident."}),
                "utf-8",
            )
            g1 = gate.load_graph(root, self.docs, self.tax, "https://example.org")
            self.assertEqual(g1["counts"]["stories_extracted"], 1)
            self.assertEqual(g1["counts"]["stories_skipped"], 1)
            self.assertEqual(g1["skipped_stories"][0]["id"], sid2)
            (root / "public/api").mkdir(parents=True)
            (root / "public/api/graph.json").write_text(json.dumps(g1, ensure_ascii=False, indent=2) + "\n", "utf-8")
            g2 = gate.load_graph(root, self.docs, self.tax, "https://example.org")
            self.assertEqual(g1["generated_at"], g2["generated_at"])

            # Empty skip reason must fail
            (root / "content/graph" / f"{sid2}.json").write_text(
                json.dumps({"story_id": sid2, "skip": True, "reason": "   "}), "utf-8"
            )
            with self.assertRaises(ValueError):
                gate.load_graph(root, self.docs, self.tax, "https://example.org")
            (root / "content/graph" / f"{sid2}.json").unlink()

            # Invalid canonical ID must fail
            bad = {**sample_graph, "root_causes": [{"id": "bogus-cause", "provenance": "reported", "note": "x"}]}
            (root / "content/graph" / f"{sid}.json").write_text(json.dumps(bad), "utf-8")
            with self.assertRaises(ValueError):
                gate.load_graph(root, self.docs, self.tax, "https://example.org")

            # Machine path must fail
            bad_path = {**sample_graph, "workflow": "C:/Users/secret/path"}
            (root / "content/graph" / f"{sid}.json").write_text(json.dumps(bad_path), "utf-8")
            with self.assertRaises(ValueError):
                gate.load_graph(root, self.docs, self.tax, "https://example.org")

            # Valid optional custom_glue_built passes and appears in output
            glue_ok = {**sample_graph, "custom_glue_built": ["Pre-exec SQL column linter"]}
            (root / "content/graph" / f"{sid}.json").write_text(json.dumps(glue_ok), "utf-8")
            g3 = gate.load_graph(root, self.docs, self.tax, "https://example.org")
            self.assertEqual(g3["stories"][0]["custom_glue_built"], ["Pre-exec SQL column linter"])

            # Invalid custom_glue_built (>3, >140 chars, empty, or machine path) must fail
            for bad_glue in (["a", "b", "c", "d"], ["x" * 141], ["   "], ["C:/Users/secret/glue"]):
                with self.subTest(bad_glue=bad_glue):
                    bad_g = {**sample_graph, "custom_glue_built": bad_glue}
                    (root / "content/graph" / f"{sid}.json").write_text(json.dumps(bad_g), "utf-8")
                    with self.assertRaises(ValueError):
                        gate.load_graph(root, self.docs, self.tax, "https://example.org")


if __name__ == "__main__":
    unittest.main()
