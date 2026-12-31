"""Vocabulary checks use small fixtures so ordinary story syncs stay green."""
from collections import Counter
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

import audit_taxonomy as audit


class TaxonomyAuditTests(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)
        self.content = self.root / "content"
        (self.content / "stories").mkdir(parents=True)
        (self.content / "graph").mkdir()
        self.tax = {k: [k] for k in audit.NAMESPACES}
        self.tax["platforms_used"] = ["github", "unused"]
        self.groups = [{"id": "cloud", "label": "Cloud", "platforms": ["github", "unused"]}]
        self.story = {k: self.tax[k][:1] for k in audit.TAGS}
        self.story["source_type"] = "source_types"

    def fixture(self, sid="first"):
        (self.content / "taxonomy.json").write_text(json.dumps(self.tax))
        (self.content / "taxonomy_groups.json").write_text(json.dumps(dict(v=1, groups=self.groups)))
        fields = {**self.story, "id": sid}
        header = "".join(f"{k}: {json.dumps(v)}\n" for k, v in fields.items())
        (self.content / "stories" / f"{sid}.md").write_text("---\n" + header + "---\n\nBody")

    def cli(self, exit_code, *extra):
        result = subprocess.run([sys.executable, audit.__file__, "--root", str(self.root), "--json", *extra],
                                capture_output=True, text=True)
        self.assertEqual(result.returncode, exit_code, result.stderr or result.stdout)
        self.assertEqual(result.stderr, "")
        data = json.loads(result.stdout)
        self.assertEqual(set(data), {"version", "complete", "counts", "errors", "warnings"})
        self.assertEqual(data["complete"], exit_code != 2)
        for key in ("errors", "warnings"):
            order = [(f["code"], f["namespace"], f["slug"]) for f in data[key]]
            self.assertEqual(order, sorted(order))
        return data

    def test_live_structure(self):
        result = audit.audit(audit.ROOT)
        self.assertEqual(result["errors"], [])
        if os.environ.get("FDE_EXPECT_BASELINE") == "1":
            self.assertEqual(result["counts"]["platforms"], 169)
            self.assertEqual(Counter(w["code"] for w in result["warnings"]),
                             dict(rare_platform=81, unused=13, saturated=5, skipped=68, unextracted=16))

    def test_deterministic_read_only_warnings(self):
        self.tax["software_types"] += ["web-tool", "webtool", "webtools"]
        self.fixture()
        self.fixture("second")
        (self.content / "graph/first.json").write_text('{"skip":true,"reason":"not audit text"}')
        before = {p: p.stat().st_mtime_ns for p in self.root.rglob("*")}
        result = self.cli(0)
        self.assertEqual(result, self.cli(0))
        self.assertEqual(before, {p: p.stat().st_mtime_ns for p in self.root.rglob("*")})
        self.assertNotIn("not audit text", json.dumps(result))
        self.assertEqual(Counter(w["code"] for w in result["warnings"]),
                         dict(saturated=4, rare_platform=1, skipped=1, unextracted=1, unused=4, near_collision=2))
        self.assertFalse(audit.near("short", "shart"))
        self.assertTrue(audit.near("one_two", "one-two"))
        self.assertTrue(audit.near("python", "pythox"))

    def test_structure_errors(self):
        self.tax["software_types"].append("github")
        self.tax["industries"] *= 2
        self.tax["platforms_used"].append("missing")
        self.groups.append(dict(id="extra", platforms=["github", "bogus", "bogus"]))
        self.story["source_type"] = "invented"
        self.story["platforms_used"] = ["unlisted"]
        self.fixture()
        errors = self.cli(1)["errors"]
        self.assertEqual(Counter(e["code"] for e in errors),
                         dict(duplicate=2, platform_type_overlap=1, unknown_group_member=1,
                              ungrouped=1, multiple_groups=1, unknown_story_tag=2))

    def test_input_and_usage_errors(self):
        self.cli(2)
        self.cli(2, "--unexpected")
        self.fixture()
        (self.content / "graph/first.json").write_text("not JSON")
        self.cli(2)


if __name__ == "__main__":
    unittest.main()
