# FDE Stories

A controller ran ten checks on a bad cash forecast. Nine passed. Several compared a number with another number derived from it. [Read the field report](https://fdestories.com/stories/x-booksandbotsai-2109816158727619040).

[FDE Stories](https://fdestories.com) is a free, open-source library for forward-deployed engineers. Find a deployment problem, see how a team handled it and take a concrete test into your next customer meeting. Each entry links to the source and explains what the evidence supports.

[Run a scoping call](https://fdestories.com/playbooks/scoping-call-diagnostic-guide) · [Diagnose a failure](https://fdestories.com/playbooks/problem-solution-matrix) · [Plan a handoff](https://fdestories.com/playbooks/fde-engagement-playbook)

## Use it with an assistant

- Give Claude or ChatGPT the [short guide](https://fdestories.com/llms.txt) if it can fetch links. Otherwise download the [full Markdown collection](https://fdestories.com/llms-full.txt) and attach it to a chat or project.
- In Cursor, save the full collection in your workspace and reference the file in chat. For a smaller context, follow a single Markdown link in the short guide.
- For software integrations, fetch the [JSON index](https://fdestories.com/api/index.json). Look up IDs under `by_tag.problem_types`, join them to `stories` by `id`, then fetch `markdown_url`.

Try this prompt.

> We are piloting a support agent that promises refunds. Find three relevant failures. For each, give the original source, evidence tier and one acceptance test. Separate reported outcomes from recommendations. Flag missing evidence.

## Run locally

Use Python 3.11 or newer. All editorial tooling uses the standard library. Install Bun for the site.

```sh
git clone https://github.com/mattrob333/fdestories.git
cd fdestories
python scripts/validate_content.py
python -m unittest discover -s scripts
bun install
bun run dev
```

Run `bun run build` for a production build. The validator regenerates `content/index.json`, `public/api/index.json`, `public/llms.txt` and `public/llms-full.txt`. Use `--check` to validate without writing or `--site-url https://example.org` to change the export origin.

## Contribute a story

1. Fork the repository and copy a short file from `content/stories/`. Use a unique lowercase ID with hyphens or underscores. Save it as `<id>.md`.
2. Credit the original author and organization. Link directly to a public HTTPS source. Use a full calendar date or `"unknown"`. Write a new summary in your own words. Omit confidential details, transcripts and private links.
3. Preserve every metadata key. Write one JSON value per line after the YAML key. Use tags from [the taxonomy](content/taxonomy.json). Leave `platforms_used` empty if the source names no platform. Use `usage_rights_status: "unknown"` and `training_eligible: false` unless rights have been documented.
4. Describe the context, failure, response and a test a reader can run. Say whether the response was deployed or is a proposal. In the evidence note, state what the source cannot establish.
5. Run validation, inspect the generated files and open a pull request with the source link and any uncertainty. Contributions follow the [content license](CONTENT_LICENSE.md).

| Tier | What the source provides |
| --- | --- |
| T1 | Primary public record, independent study or research benchmark |
| T2 | First-hand account from a practitioner or engineering team |
| T3 | Provider’s account of a customer deployment |
| T4 | Vendor guide, product announcement, survey or reference design |
| T5 | Reporting, commentary or editorial synthesis |

A tier describes provenance. Check the evidence note before reusing a number.

## Maintainer sync

The optional sync job needs a GitHub CLI session with read access to the intake folder. It can also read accepted records from the configured Mac over SSH. Public contributors only need the local validator.

```sh
python scripts/autopilot_sync.py --dry-run --skip-build --skip-mac
python scripts/autopilot_sync.py --push
```

The first command previews GitHub candidates and writes a local heartbeat. A normal run accepts valid new stories and eligible Mac upgrades, refreshes the exports and builds when the app exists. `--skip-mac` disables SSH. `--skip-build` prevents a push. Schedule the second command in a dedicated clean checkout of `main` with the required credentials. It pushes only after a successful validation and build and a real content change. The CI workflow validates pull requests separately.

Check `.autopilot/last_sync.json` for counts and source availability. Quarantine reports contain the candidate fingerprint and reason. The original stays in the upstream source. After an interrupted run, confirm that no sync process remains before removing a stale local lock.

## Credits and reuse

Created by Matt Roberson of [Tier4 Intelligence](https://tier4intelligence.com) and [DutyGraph](https://dutygraph.com). The software uses the [MIT license](LICENSE). Original editorial work uses [CC BY 4.0](CONTENT_LICENSE.md). Linked works remain with their authors and publishers.

[Request a correction or removal](https://github.com/mattrob333/fdestories/issues/new).
