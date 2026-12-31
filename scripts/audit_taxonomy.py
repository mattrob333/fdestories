#!/usr/bin/env python3
"""Read-only vocabulary and stack audit. Warnings never block a content sync."""
import argparse
from collections import Counter
from itertools import combinations
import json
from pathlib import Path
import re
import sys

if __name__ == "__main__":
    sys.dont_write_bytecode = True

from validate_content import ROOT, SLUG, TAGS, parse

NAMESPACES = (*TAGS, "source_types")


def read_json(path):
    return json.loads(path.read_text(encoding="utf-8-sig"))


def read_story(path):
    # The restricted frontmatter reader accepts JSON scalars/arrays. Also accept
    # the structured assumption allowed by the site's schema, without using YAML.
    text = path.read_text(encoding="utf-8-sig")
    header, sep, body = text.partition("\n---\n")
    header = re.sub(r"^assumption_vs_reality: *(\{.*\}) *$",
                    r"assumption_vs_reality: [\1]", header, flags=re.M)
    fields, body = parse(header + sep + body)
    value = fields.get("assumption_vs_reality")
    if isinstance(value, list) and len(value) == 1 and isinstance(value[0], dict):
        fields["assumption_vs_reality"] = value[0]
    return fields, body


def inventory(root):
    content = root / "content"
    taxonomy = read_json(content / "taxonomy.json")
    mapping = read_json(content / "taxonomy_groups.json")
    if mapping.get("v") != 1 or not isinstance(mapping.get("groups"), list):
        raise ValueError("invalid taxonomy_groups.json")
    stories = {}
    for path in sorted((content / "stories").iterdir()):
        if path.suffix != ".md":
            continue
        if path.is_symlink() or not SLUG.fullmatch(path.stem):
            raise ValueError(f"invalid story path {path.name}")
        fields, body = read_story(path)
        if fields["id"] != path.stem or fields["id"] in stories:
            raise ValueError(f"invalid story ID in {path.name}")
        stories[path.stem] = (fields, body)
    return taxonomy, mapping["groups"], stories


def near(a, b):
    if re.sub("[-_]", "", a) == re.sub("[-_]", "", b):
        return True
    if min(len(a), len(b)) < 6 or abs(len(a) - len(b)) > 1:
        return False
    if len(a) == len(b):
        return sum(x != y for x, y in zip(a, b)) == 1
    if len(a) > len(b):
        a, b = b, a
    i = next((i for i, (x, y) in enumerate(zip(a, b)) if x != y), len(a))
    return a[i:] == b[i + 1:]


def check_structure(taxonomy, groups, stories):
    """Shared with the compiler so neither consumer can ignore a missing group."""
    errors = []

    def error(code, namespace, slug, **extra):
        errors.append(dict(code=code, namespace=namespace, slug=slug, **extra))

    def unique(namespace, values, **extra):
        if not isinstance(values, list) or not all(isinstance(v, str) for v in values):
            raise ValueError(f"expected a slug list in {namespace}")
        counts = Counter(values)
        for slug, count in counts.items():
            if not SLUG.fullmatch(slug):
                error("invalid_slug", namespace, slug, **extra)
            if count > 1:
                error("duplicate", namespace, slug, count=count, **extra)
        return set(counts)

    known = {k: unique(k, taxonomy[k]) for k in NAMESPACES}
    platforms = known["platforms_used"]
    for slug in platforms & known["software_types"]:
        error("platform_type_overlap", "platforms_used", slug)
    unique("groups", [g["id"] for g in groups])
    grouped = Counter()
    for group in groups:
        members = unique(group["id"], group["platforms"])
        grouped.update(members)
        for slug in members - platforms:
            error("unknown_group_member", group["id"], slug)
    for slug in platforms:
        if not grouped[slug]:
            error("ungrouped", "platforms_used", slug)
        elif grouped[slug] > 1:
            error("multiple_groups", "platforms_used", slug, count=grouped[slug])
    usage = {k: Counter() for k in NAMESPACES}
    for sid, (fields, _) in stories.items():
        for k in NAMESPACES:
            values = [fields["source_type"]] if k == "source_types" else fields[k]
            tags = unique(k, values, detail=sid)
            for slug in tags - known[k]:
                error("unknown_story_tag", k, slug, detail=sid)
            usage[k].update(tags)
    return errors, usage


def audit(root):
    taxonomy, groups, stories = inventory(root)
    errors, usage = check_structure(taxonomy, groups, stories)
    warnings = []
    total = len(stories)

    def warn(code, namespace, slug, **extra):
        warnings.append(dict(code=code, namespace=namespace, slug=slug, **extra))

    for k in NAMESPACES:
        for slug in sorted(set(taxonomy[k])):
            n = usage[k][slug]
            if not n and (k, slug) != ("source_types", "playbook"):
                warn("unused", k, slug, count=n)
            if k == "platforms_used" and n in (1, 2):
                warn("rare_platform", k, slug, count=n)
            if k in TAGS and k != "platforms_used" and 5 * n > 2 * total:
                warn("saturated", k, slug, count=n, total=total)

    slugs = sorted({v for k in NAMESPACES for v in taxonomy[k]})
    for a, b in combinations(slugs, 2):
        if near(a, b):
            warn("near_collision", "taxonomy", a, detail=b)

    statuses = Counter()
    for sid in stories:
        graph = root / "content" / "graph" / (sid + ".json")
        if not graph.exists():
            status = "unextracted"
        elif read_json(graph).get("skip") is True:
            status = "skipped"
        else:
            status = "extracted"
        statuses[status] += 1
        if status != "extracted":
            warn(status, "stories", sid)
    counts = dict(stories=total, platforms=len(taxonomy["platforms_used"]), groups=len(groups),
                  used_platforms=len(usage["platforms_used"]), extracted=statuses["extracted"],
                  skipped=statuses["skipped"], unextracted=statuses["unextracted"],
                  errors=len(errors), warnings=len(warnings))
    for findings in (errors, warnings):
        findings.sort(key=lambda f: (f["code"], f["namespace"], f["slug"], f.get("detail", "")))
    return dict(version=1, complete=True, counts=counts, errors=errors, warnings=warnings)


class Arguments(argparse.ArgumentParser):
    def error(self, message):
        raise ValueError(message)


def main(argv=None):
    argv = sys.argv[1:] if argv is None else argv
    parser = Arguments(description=__doc__, allow_abbrev=False)
    parser.add_argument("--root", type=Path, default=ROOT)
    parser.add_argument("--json", action="store_true")
    try:
        args = parser.parse_args(argv)
        result = audit(args.root)
        status = int(bool(result["errors"]))
    except (OSError, ValueError, TypeError, KeyError, AttributeError) as e:
        result = dict(version=1, complete=False, counts={}, warnings=[],
                      errors=[dict(code="input", namespace="audit", slug="", detail=str(e))])
        status = 2
    if "--json" in argv:
        print(json.dumps(result, sort_keys=True))
    else:
        print("Taxonomy audit", result["counts"])
        for item in result["errors"]:
            print("ERROR", item)
        for code, count in sorted(Counter(w["code"] for w in result["warnings"]).items()):
            print(f"WARNING {code}: {count}")
        if result["warnings"]:
            print("Use --json for findings by slug.")
    return status


if __name__ == "__main__":
    sys.exit(main())
