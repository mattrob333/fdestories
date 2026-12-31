"""Offline compiler tests. Only temporary outputs, synthetic grants and local fixtures."""
from pathlib import Path
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import unittest
from unittest.mock import patch

import export_training_corpus as corpus
from validate_content import ROOT, render

BASELINE = os.environ.get("FDE_EXPECT_BASELINE") == "1"
REVIEW = dict(clearance_evidence_ref="test-license", reviewed_by="Test reviewer", reviewed_date="2026-12-01")


def cli(*args, root=ROOT, refused=False):
    run = subprocess.run([sys.executable, corpus.__file__, "--root", str(root), *map(str, args)],
                         capture_output=True, text=True)
    if refused:
        if run.returncode != 2 or run.stdout or not re.fullmatch(r"REFUSED: [^\n]+\n", run.stderr):
            raise AssertionError(run)
        return run.stderr
    if run.returncode or run.stderr:
        raise AssertionError(run)
    return json.loads(run.stdout)


def records(folder, name="tuples"):
    return [json.loads(line) for line in (folder / (name + ".jsonl")).read_text("utf-8").splitlines()]


def snapshot(folder):
    return {p.name: p.read_bytes() for p in folder.iterdir()}


class FixtureTests(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.scratch = Path(temp.name).resolve()
        self.root = self.scratch / "fixture"
        content = self.root / "content"
        (content / "stories").mkdir(parents=True)
        (content / "graph").mkdir()
        for name in ("taxonomy.json", "taxonomy_groups.json", "graph_ontology.json"):
            shutil.copyfile(ROOT / "content" / name, content / name)
        self.output = self.root / ".autopilot" / "test"
        self.ledger = self.scratch / "ledger.json"
        self.ledger.write_text(json.dumps({"one": REVIEW}))
        tax = corpus.read_json(content / "taxonomy.json")
        self.fields = dict(id="one", organization="Test org", author="Test author", date="unknown",
                           source_type="war-story", title="Private title", url="https://example.org/report",
                           summary="Private summary", key_takeaways=["Private takeaway"], evidence_note="Private note",
                           evidence_tier="T1", usage_rights_status="licensed", training_eligible=True,
                           assumption_vs_reality="We expected success. Reality differed.  More evidence.",
                           **{key: tax[key][:1] for key in ("problem_types", "industries", "platforms_used",
                                                           "software_types", "engagement_phases")})
        defs = corpus.read_json(content / "graph_ontology.json")
        self.graph = dict(story_id="one", deployment_cluster="example", workflow="Private workflow",
                          failure_mode="Private failure", severity="high", extraction_confidence=0.9,
                          earliest_detection_phase=defs["detection_phases"][0],
                          root_causes=[dict(id=defs["root_causes"][0]["id"], provenance="inferred", note="Private cause")],
                          solution_patterns=[dict(id=s["id"], fix_status=status, note="Private fix")
                                             for s, status in zip(defs["solution_patterns"], ["suggested", "implemented"])],
                          constraints=["Private constraint"], custom_glue_built=["Private glue"], eval_tests=["Private eval"])
        self.save()

    def save(self):
        (self.root / "content/stories/one.md").write_text(render(self.fields, "Private body"), encoding="utf-8")
        (self.root / "content/graph/one.json").write_text(json.dumps(self.graph), encoding="utf-8")

    def export(self, *args, refused=False):
        return cli("--out", self.output, *args, root=self.root, refused=refused)

    def test_firewall(self):
        fake = self.scratch / "other-worktree"
        fake.mkdir()
        (fake / ".git").write_text("gitdir: example")
        (self.root / ".git").mkdir()
        paths = [self.root, self.root / ".autopilot", fake / "out", self.output / "cleared" / "nested",
                 self.output / "../../public/escape"]
        for sub in ("public", "dist", "src", "content", ".astro", "api", "tools", ".git", "scripts", ".vercel"):
            paths.extend((self.root / sub, self.root / sub / "bad"))
        before = set(self.scratch.rglob("*"))
        for path in paths:
            with self.subTest(path=path):
                cli("--out", path, root=self.root, refused=True)
                self.assertEqual(set(self.scratch.rglob("*")), before)
        (fake / ".git").unlink()
        (fake / ".git").mkdir()
        cli("--out", fake / "nested", root=self.root, refused=True)
        self.assertFalse((fake / "nested").exists())

    def test_root_override_cannot_trust_another_checkout(self):
        # Run against a complete, otherwise exportable fixture. A nested root
        # must also detect .git above the fixture, even if it is a worktree file.
        for boundary in (self.scratch, self.root):
            marker = boundary / ".git"
            marker.write_text("gitdir: simulated")
            before = set(self.scratch.rglob("*"))
            self.assertIn("another repository", self.export(refused=True))
            self.assertEqual(set(self.scratch.rglob("*")), before)
            marker.unlink()

    def test_junction_in_output_or_mode(self):
        public = self.root / "public"
        public.mkdir()
        self.output.mkdir(parents=True)
        for name in ("escape", "cleared"):
            link = self.output / name
            try:
                link.symlink_to(public, target_is_directory=True)
            except OSError:
                if os.name != "nt":
                    raise
                subprocess.run(["powershell.exe", "-NoProfile", "-Command",
                                "New-Item -ItemType Junction -Path $env:FDE_LINK -Target $env:FDE_TARGET | Out-Null"],
                               env={**os.environ, "FDE_LINK": str(link), "FDE_TARGET": str(public)}, check=True)
            self.assertEqual(link.resolve(), public)
            cli("--out", link / "bad" if name == "escape" else self.output, root=self.root, refused=True)
            self.assertEqual(list(public.iterdir()), [])

    def test_default_and_ledger(self):
        self.assertEqual(self.export()["cleared"], 0)
        for name in corpus.ARTIFACTS:
            self.assertEqual(records(self.output / "cleared", name), [])
        args = ("--clearance-ledger", self.ledger)
        for key in REVIEW:
            self.ledger.write_text(json.dumps({"one": {**REVIEW, key: " "}}))
            self.assertEqual(self.export(*args)["cleared"], 0)
        self.ledger.write_text(json.dumps({"one": REVIEW}))
        self.assertEqual(self.export(*args)["cleared"], 1)
        row, = records(self.output / "cleared")
        self.assertEqual(row["rights"]["clearance_evidence_ref"], REVIEW["clearance_evidence_ref"])
        self.assertFalse(row["prose_quarantined"])
        self.assertIsNone(row["provenance"]["date"])
        self.fields["training_eligible"] = False
        self.save()
        self.assertEqual(self.export(*args)["cleared"], 0)
        self.fields.update(training_eligible=True, usage_rights_status="unknown")
        self.save()
        before = snapshot(self.output / "cleared")
        for mode in corpus.FOLDERS:
            self.assertIn("unknown rights", self.export(*args, "--mode", mode, refused=True))
        self.assertEqual(before, snapshot(self.output / "cleared"))
        self.ledger.write_text('{"one":{}, "one":{}}')
        self.assertIn("duplicate", self.export(*args, refused=True))

    def test_dpo_is_verbatim_and_requires_an_expectation_and_implemented_fix(self):
        folder = self.output / corpus.FOLDERS["dev-quarantined"]
        args = ("--mode", "dev-quarantined")
        self.export(*args)
        pair, = records(folder, "dpo_antislop")
        self.assertEqual((pair["rejected"], pair["chosen"]), ("We expected success.", "Reality differed.  More evidence."))
        self.assertEqual(len(pair["metadata"]["implemented_solutions"]), 1)
        self.fields["assumption_vs_reality"] = dict(expected="It was supposed to work", happened="It did not.")
        self.save()
        self.export(*args)
        pair, = records(folder, "dpo_antislop")
        self.assertEqual(pair["rejected"], "It was supposed to work")
        self.assertEqual(pair["chosen"], "It did not.")
        for value in ("The project began. It failed.", "We thought it worked.", dict(expected="A fact", happened="More")):
            self.fields["assumption_vs_reality"] = value
            self.save()
            self.assertEqual(self.export(*args)["counts"]["dpo_antislop"], 0)
        self.fields.update(evidence_tier="T3", assumption_vs_reality="We hoped it worked. It failed.")
        for tier in ("T3", "T4", "T5", "T1"):
            self.fields["evidence_tier"] = tier
            if tier == "T1":
                self.graph["solution_patterns"].pop()
            self.save()
            result = self.export(*args)["counts"]
            self.assertEqual((result["sft_fix_architect"], result["dpo_antislop"]), (0, 0))

    def test_redacted_and_unassigned(self):
        for mode in ("structure-only-audit", "dev-quarantined"):
            self.export("--mode", mode, "--redact-prose", "--clearance-ledger", self.ledger)
            folder = self.output / corpus.FOLDERS[mode]
            row, = records(folder)
            files = b"".join(snapshot(folder).values())
            for forbidden in (b"Private", b"Test org", b"test-license", b"example.org", b"We expected"):
                self.assertNotIn(forbidden, files)
            self.assertIsNone(row["source_prose"])
            self.assertEqual(row["editorial_structure"]["causal_graph"]["counts"]["eval_tests"], 1)
        self.graph = {"story_id": "one", "skip": True, "reason": "Private skip reason"}
        self.save()
        self.export("--mode", "structure-only-audit")
        row, = records(self.output / "structure_audit")
        self.assertIsNone(row["editorial_structure"]["skip_reason"])
        self.assertEqual(row["provenance"]["split"], "unassigned")

    def test_ungrouped_and_input_errors_leave_nothing(self):
        path = self.root / "content/taxonomy.json"
        taxonomy = corpus.read_json(path)
        taxonomy["platforms_used"].append("new-platform")
        path.write_text(json.dumps(taxonomy))
        self.assertIn("ungrouped", self.export(refused=True))
        self.assertFalse(self.output.exists())
        self.export("--temporal-holdout-frac", "nan", refused=True)
        self.assertFalse(self.output.exists())

    def test_atomic_rollback_and_unrelated_files(self):
        self.export()
        folder = self.output / "cleared"
        before = snapshot(folder)
        rename = Path.rename

        def fail_stage(path, target):
            if path.name == "new":
                raise OSError("simulated replacement failure")
            return rename(path, target)

        with patch.object(Path, "rename", fail_stage), self.assertRaises(OSError):
            corpus.write_export(folder, {"tuples.jsonl": "incomplete"})
        self.assertEqual(snapshot(folder), before)
        self.assertEqual(list(self.output.iterdir()), [folder])
        (folder / "other-file").write_text("preserve")
        self.export(refused=True)
        self.assertEqual((folder / "other-file").read_text(), "preserve")


class SplitTests(unittest.TestCase):
    def test_scoped_hosts_org_and_cluster(self):
        def key(sid, path, org, author, cluster=None):
            fields = dict(id=sid, url="https://" + path, organization=org, author=author)
            return corpus.SplitItem((cluster or sid, corpus.organization_key(fields), corpus.source_keys(fields)[1]),
                                    "cause", None)

        pool = {
            "a": key("a", "x.com/foo/status/1", "X", "One"),
            "b": key("b", "mobile.twitter.com/foo/status/2", "Twitter", "Two"),
            "c": key("c", "x.com/bar/status/3", "X", "Three"),
            "d": key("d", "github.com/user/repo/issues/3", "GitHub", "Four"),
            "e": key("e", "github.com/User/Repo/pull/4", "GitHub", "Five"),
            "f": key("f", "github.com/user/different", "GitHub", "Six"),
            "g": key("g", "arxiv.org/abs/123", "arXiv", "Seven"),
            "h": key("h", "arxiv.org/abs/456", "arXiv", "Eight", "same"),
            "i": key("i", "example.org", "JAMIA", "Nine", "same"),
            "j": key("j", "z.wpengine.com", "Alpha Labs", "Ten"),
            "k": key("k", "y.wpengine.com", "Beta Engineering", "Eleven"),
            "l": key("l", "example.com", "Beta, Inc.", "Twelve"),
        }
        self.assertEqual(list(corpus.components(pool).values()),
                         [["a", "b"], ["c"], ["d", "e"], ["f"], ["g"], ["h", "i"], ["j"], ["k", "l"]])
        with self.assertRaises(ValueError):
            corpus.overlap_audit({k: pool[k] for k in "ab"}, {"a": "val", "b": "test"})

    def test_holdout_keeps_whole_components_and_cutoff_ties(self):
        pool = {s: corpus.SplitItem((c, s, None), "cause", day) for s, c, day in (
            ("a", "one", "2025-01-01"), ("b", "two", "2025-01-01"), ("c", "one", None),
            ("d", "three", None), ("e", "four", "2023-01-01"))}
        assigned, manifest = corpus.split_pool(pool, "temporal-holdout", 0.33)
        self.assertEqual({k for k, v in assigned.items() if v == "test"}, set("abc"))
        self.assertEqual(manifest["cutoff_date"], "2025-01-01")
        self.assertEqual(corpus.split_pool({})[0], {})


class LiveTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        temp = tempfile.TemporaryDirectory()
        cls.addClassCleanup(temp.cleanup)
        cls.out = Path(temp.name).resolve()
        cls.cleared = cli("--out", cls.out)
        cls.summary = cli("--mode", "dev-quarantined", "--out", cls.out)
        cls.dev = cls.out / cls.summary["folder"]
        cls.audit = cli("--mode", "structure-only-audit", "--out", cls.out)
        cls.stories = corpus.inventory(ROOT)[2]
        cls.graph = {p.stem: corpus.read_json(p) for p in (ROOT / "content/graph").glob("*.json")}
        cls.analyzed = {k: g for k, g in cls.graph.items() if g.get("skip") is not True}

    def test_default_excludes_unreviewed_stories(self):
        folder = self.out / "cleared"
        self.assertEqual(self.cleared["cleared"], 0)  # No ledger was supplied.
        for name in corpus.ARTIFACTS:
            self.assertEqual((folder / (name + ".jsonl")).read_bytes(), b"")
        text = b"".join(snapshot(folder).values()).decode()
        for fields, _ in self.stories.values():
            self.assertNotIn(fields["title"], text)
            self.assertNotIn(fields["summary"], text)
        rights = corpus.read_json(folder / "rights_audit.json")
        for candidate in rights["candidates"]:
            self.assertIs(candidate["human_review_required"], True)
            self.assertIs(candidate["auto_approved"], False)
            if candidate["source_domain"].startswith(("pubmed.", "pmc.")):
                self.assertEqual(candidate["category"], "pmc-check-oa-ccby-subset")

    def test_quarantine_and_structure(self):
        self.assertTrue((self.dev / corpus.BANNER).is_file())
        for name in corpus.ARTIFACTS:
            rows = records(self.dev, name)
            self.assertEqual([r["record_id"] for r in rows], sorted({r["record_id"] for r in rows}))
            for r in rows:
                self.assertTrue(r["dev_only_do_not_train"] and r["prose_quarantined"])
                for key in ("input", "prompt"):
                    self.assertFalse(set(r.get(key, {})) & {"title", "url", "author", "organization"})
        structure = self.out / "structure_audit"
        self.assertEqual([p.name for p in structure.glob("*.jsonl")], ["tuples.jsonl"])
        self.assertEqual(self.audit["counts"], {"tuples": len(self.stories)})
        for row in records(structure):
            self.assertIsNone(row["source_prose"])
            self.assertIsNone(row["editorial_structure"]["skip_reason"])
            self.assertIsNone(row["provenance"]["canonical_url"])
            g = row["editorial_structure"]["causal_graph"]
            if g:
                for name in ("workflow", "failure_mode", "constraints", "custom_glue_built", "eval_tests"):
                    self.assertFalse(g[name])
                for link in [g["lead_root_cause"], *g["other_root_causes"], *g["solution_patterns"]]:
                    self.assertIsNone(link["note"])

    def test_gates_and_verbatim_pairs(self):
        pre = records(self.dev, "sft_premortem")
        self.assertEqual({r["record_id"] for r in pre}, set(self.analyzed))
        for r in pre:
            causes = self.analyzed[r["record_id"]]["root_causes"]
            self.assertEqual(r["target"]["lead_root_cause"]["provenance"], causes[0]["provenance"])
        fixes = records(self.dev, "sft_fix_architect")
        expected = {sid for sid, graph in self.analyzed.items() if self.stories[sid][0]["evidence_tier"] in ("T1", "T2")
                    and any(s["fix_status"] == "implemented" for s in graph["solution_patterns"])}
        self.assertEqual({r["record_id"] for r in fixes}, expected)
        for r in fixes:
            solutions = r["target"]["implemented_solutions"]
            self.assertTrue(solutions and all(f["fix_status"] == "implemented" for f in solutions))
        for r in records(self.dev, "dpo_antislop"):
            self.assertIn(r["record_id"], expected)
            value = self.stories[r["record_id"]][0]["assumption_vs_reality"]
            pair = (value["expected"], value["happened"]) if isinstance(value, dict) else tuple(
                re.split(r"(?<=[.!?])\s+", value, maxsplit=1))
            self.assertEqual((r["rejected"], r["chosen"]), pair)
            self.assertRegex(r["rejected"].lower(), r"\b(expected|assumed|believed|thought|hoped|presumed|anticipated|supposed to)\b")

    def test_splits_and_determinism(self):
        for strategy in ("stratified", "temporal-holdout"):
            args = ("--mode", "dev-quarantined", "--split-strategy", strategy, "--out", self.out)
            if strategy == "temporal-holdout":
                cli(*args)
            before = snapshot(self.dev)
            summary = cli(*args)
            self.assertEqual(snapshot(self.dev), before)
            self.assertTrue(all(b"\r" not in f for f in before.values()))
            self.assertEqual(sum(summary["splits"].values()), len(self.analyzed))
            keys = [dict() for _ in range(3)]
            for row in records(self.dev):
                sid, provenance = row["record_id"], row["provenance"]
                split = provenance["split"]
                if sid not in self.analyzed:
                    self.assertEqual(split, "unassigned")
                    continue
                for seen, key in zip(keys, (provenance["deployment_cluster"], corpus.organization_key(self.stories[sid][0]),
                                           provenance["source_scope_key"])):
                    if key:
                        self.assertEqual(seen.setdefault(key, split), split)
            self.assertTrue(all(n == 0 for key, n in summary["overlap"].items() if key.endswith("_overlap")))

    def test_sync_safe_counts(self):
        counts = self.summary["counts"]
        self.assertEqual(counts["tuples"], len(self.stories))
        self.assertEqual(counts["sft_premortem"], len(self.analyzed))
        if BASELINE:
            self.assertEqual(counts, dict(tuples=674, sft_premortem=590, sft_fix_architect=335, dpo_antislop=148))
            self.assertEqual((self.summary["components"], self.summary["largest"]), (430, 12))
            self.assertEqual(self.summary["splits"], {"train": 414, "val": 87, "test": 89})


if __name__ == "__main__":
    unittest.main()
