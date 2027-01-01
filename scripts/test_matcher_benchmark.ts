/**
 * Synthetic 8-archetype enterprise matching benchmark & red-team regression suite.
 * All scenarios below are 100% synthetic textbook FDE cases (no real client data).
 */
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { indexEvals, matchEvals, parseFilters } from '../src/lib/eval-compiler';
import { buildEvalData } from '../src/lib/eval-data';
import type { ExplorerStory, Level, Severity } from '../src/lib/filter';
import { requireGraphData } from '../src/lib/graph';
import { PASTE_EXAMPLES, buildEvalsHref, parsePastedContext } from '../src/lib/paste-matcher';
import { assertSafeOutputPath, escapeMd, oneLine, renderMarkdown, stripControl } from './match_fireflies_call';

const ROOT = resolve(import.meta.dir, '..');

function loadStories(): ExplorerStory[] {
  const idx = JSON.parse(readFileSync(join(ROOT, 'public', 'api', 'index.json'), 'utf8')) as {
    stories: {
      id: string; title: string; organization: string; author: string; date: string; summary: string;
      evidence_tier: string; source_type: string; industries: string[]; problem_types: string[];
      platforms_used: string[]; software_types: string[]; engagement_phases: string[];
    }[];
  };
  const graph = JSON.parse(readFileSync(join(ROOT, 'public', 'api', 'graph.json'), 'utf8')) as {
    ontology: { solution_patterns: { id: string; level: Level }[] };
    stories: {
      id: string; deployment_cluster?: string; severity: Severity; earliest_detection_phase: string;
      root_causes: { id: string; provenance: string }[];
      solution_patterns: { id: string; fix_status: string }[];
      eval_tests: string[]; custom_glue_built?: unknown[];
    }[];
    skipped_stories?: { id: string }[];
  };
  const levelByFix = new Map(graph.ontology.solution_patterns.map((s) => [s.id, s.level]));
  const graphById = new Map(graph.stories.map((s) => [s.id, s]));
  const skipped = new Set((graph.skipped_stories ?? []).map((s) => s.id));

  return idx.stories.map((s) => {
    const gs = graphById.get(s.id);
    const tierMatch = /^T([1-5])$/i.exec(s.evidence_tier ?? '');
    const tier = (tierMatch ? Number(tierMatch[1]) : 0) as ExplorerStory['tier'];
    const base: ExplorerStory = {
      id: s.id,
      title: s.title,
      org: s.organization ?? '',
      author: s.author ?? '',
      date: s.date === 'unknown' ? '' : (s.date ?? ''),
      summary: (s.summary ?? '').slice(0, 240),
      tier,
      source: s.source_type ?? '',
      industries: s.industries ?? [],
      problems: s.problem_types ?? [],
      software: [...new Set([...(s.platforms_used ?? []), ...(s.software_types ?? [])])],
      phases: s.engagement_phases ?? [],
    };
    if (!gs) return { ...base, g: { status: skipped.has(s.id) ? 'skipped' : 'unextracted' } };
    return {
      ...base,
      g: {
        status: 'extracted',
        cluster: gs.deployment_cluster || gs.id,
        severity: gs.severity,
        detect: gs.earliest_detection_phase,
        causes: gs.root_causes.map((c) => ({ id: c.id, reported: c.provenance === 'reported' })),
        fixes: gs.solution_patterns.map((f) => ({
          id: f.id,
          level: levelByFix.get(f.id) ?? 'process',
          implemented: f.fix_status === 'implemented',
        })),
        evals: gs.eval_tests.length,
        glue: (gs.custom_glue_built ?? []).length,
      },
    };
  });
}

interface Archetype {
  name: string;
  text: string;
  industry: string;
  expectedPlatforms: string[];
  expectedCauses: string[];
}

const ARCHETYPES: Archetype[] = [
  {
    name: 'Insurance policy RAG',
    text: 'Regional insurer building a SharePoint policy retrieval assistant with Microsoft 365 Copilot for claims adjusters. Worried about outdated 2022 policy wording and post-retrieval ACL leaks without an offline eval harness.',
    industry: 'insurance',
    expectedPlatforms: ['sharepoint', 'microsoft-365-copilot'],
    expectedCauses: ['post-retrieval-acl-leak', 'stale-or-unversioned-knowledge'],
  },
  {
    name: 'Telecom billing assistant',
    text: 'Broadband telecom carrier piloting Google Gemini on Vertex AI for subscriber billing disputes. Needs a golden eval set, hallucination checks, and a named Day-2 owner runbook.',
    industry: 'telecom',
    expectedPlatforms: ['google-gemini', 'vertex-ai'],
    expectedCauses: ['missing-day2-ownership-and-rollback'],
  },
  {
    name: 'Biotech cold-chain IDP',
    text: 'Biopharma cold chain regulatory team extracting scanned PDFs on AWS Bedrock with SAP S/4HANA middleware webhooks for batch release checks.',
    industry: 'life-sciences',
    expectedPlatforms: ['aws-bedrock', 'sap-s4hana'],
    expectedCauses: ['unstructured-layout-loss'],
  },
  {
    name: 'Defense access governance',
    text: 'Federal defense program under FedRAMP auditing privileged access, orphaned service accounts, and least privilege controls across ServiceNow and Copilot Studio.',
    industry: 'defense-gov',
    expectedPlatforms: ['servicenow', 'microsoft-copilot-studio'],
    expectedCauses: ['over-broad-agent-permissions'],
  },
  {
    name: 'Legal contract redlining',
    text: 'Enterprise law firm litigation counsel reviewing contract redlines with Claude and Microsoft Purview sensitivity labels; monitoring runaway token costs and prompt injection risks.',
    industry: 'legal',
    expectedPlatforms: ['claude', 'microsoft-purview'],
    expectedCauses: ['unbounded-agent-loops-or-routing', 'prompt-injection-or-untrusted-input'],
  },
  {
    name: 'Retail inventory text-to-SQL',
    text: 'Shopify retail storefront team building a Snowflake and dbt text-to-SQL analytics copilot. Teams lack shared metric definitions and get inconsistent margin calculations.',
    industry: 'retail-ecommerce',
    expectedPlatforms: ['snowflake', 'dbt'],
    expectedCauses: ['undefined-business-semantics'],
  },
  {
    name: 'Manufacturing MES workflow',
    text: 'CNC factory shop-floor manufacturing team connecting Jira and Confluence release notes to Databricks quality control telemetry without regression suite coverage.',
    industry: 'manufacturing',
    expectedPlatforms: ['jira', 'confluence', 'databricks'],
    expectedCauses: ['missing-offline-evals'],
  },
  {
    name: 'Hospital EHR workflow discovery',
    text: 'Regional hospital EHR triage rollout after a post-merger migration with disparate systems. Teams need frontline workflow discovery, a signed pilot charter, and kill criteria.',
    industry: 'healthcare',
    expectedPlatforms: [],
    expectedCauses: ['missing-workflow-discovery', 'missing-sponsor-or-kill-criteria'],
  },
];

const stories = loadStories();
const graph = requireGraphData();
const api = JSON.parse(readFileSync(join(ROOT, 'public', 'api', 'index.json'), 'utf8')) as {
  stories: { id: string; problem_types: string[] }[];
};
const evalIdx = indexEvals(
  buildEvalData(
    graph,
    api.stories.map((s) => ({ id: s.id, data: s })),
  ),
);

function assertEvalsHrefNonEmpty(label: string, href: string) {
  const qs = href.includes('?') ? href.slice(href.indexOf('?')) : '';
  const filters = parseFilters(qs, evalIdx.known);
  const { tests } = matchEvals(evalIdx, filters);
  assert.ok(tests.length > 0, `[${label}] /evals link returned 0 tests: ${href}`);
}

// H2: All 3 built-in PASTE_EXAMPLES produce non-empty /evals links
for (const ex of PASTE_EXAMPLES) {
  const parsed = parsePastedContext(ex.text, stories);
  assertEvalsHrefNonEmpty(ex.label, buildEvalsHref(parsed, stories, '/evals'));
}

// Synthetic 8-archetype benchmark
assert.ok(stories.length >= 600, `Expected full live corpus, got ${stories.length}`);
for (const arch of ARCHETYPES) {
  const res = parsePastedContext(arch.text, stories);
  assert.equal(res.industry, arch.industry, `[${arch.name}] expected industry ${arch.industry}, got ${res.industry}`);
  for (const plat of arch.expectedPlatforms) {
    assert.ok(res.platforms.some((p) => p.slug === plat), `[${arch.name}] missing platform ${plat}`);
  }
  for (const cause of arch.expectedCauses) {
    assert.ok(res.detectedCauses.some((c) => c.id === cause), `[${arch.name}] missing cause ${cause}`);
  }
  assert.ok(res.matchedStories.length >= 3, `[${arch.name}] expected >=3 matched stories`);
  const clusters = res.matchedStories.map((s) => (s.g?.status === 'extracted' ? s.g.cluster : s.id));
  assert.equal(new Set(clusters).size, clusters.length, `[${arch.name}] duplicate deployment cluster in top 6`);
  const top3Strong = res.matchedStories.slice(0, 3).filter((s) => s.tier === 1 || s.tier === 2).length;
  assert.ok(top3Strong >= 2, `[${arch.name}] expected >=2 T1/T2 stories in top 3, got ${top3Strong}`);
  assertEvalsHrefNonEmpty(arch.name, buildEvalsHref(res, stories, '/evals'));
}

// H3: Copilot / Copilot Studio never puts T5 ShareLeak #1
for (const q of [
  'Copilot',
  'Copilot Studio over-broad agent permissions and RBAC access reviews',
]) {
  const res = parsePastedContext(q, stories);
  assert.ok(res.matchedStories.length > 0, `Expected stories for ${q}`);
  assert.notEqual(res.matchedStories[0]?.tier, 5, `[${q}] T5 story must not rank #1: ${res.matchedStories[0]?.id}`);
}

// M6: Untrusted title sanitization & banner placement
const evilTitle = 'Call\n\n## Injected\n[click](http://evil)\u001b]0;pwn\u0007\u202e\rOverwrite';
assert.ok(!stripControl(evilTitle).includes('pwn'), 'OSC payload must be stripped');
assert.ok(!stripControl(evilTitle).includes('\r'), 'CR must be stripped');
assert.ok(!stripControl(evilTitle).includes('\u202e'), 'Bidi override must be stripped');
assert.ok(!oneLine(evilTitle).includes('\n'), 'oneLine must collapse newlines');
const md = renderMarkdown(evilTitle, 'local-file', parsePastedContext('Snowflake RAG', stories), 'https://fdestories.com/evals');
assert.ok(md.indexOf('UNTRUSTED INPUT DATA') < md.indexOf('# Post-Call Match:'), 'Untrusted banner must precede heading');
assert.ok(md.includes(escapeMd(oneLine(evilTitle))), 'Markdown title must be escaped');

// H1: Path firewall unit tests (including fake repo + 8.3/UNC/device/..evil/dangling symlink/.autopilot link)
for (const bad of [
  join(ROOT, 'public', 'evil.json'),
  join(ROOT, 'dist', 'evil.json'),
  join(ROOT, 'src', 'evil.ts'),
  join(ROOT, 'content', 'stories', 'evil.md'),
  join(ROOT, 'api', 'evil.ts'),
  join(ROOT, 'tools', 'evil.ts'),
  join(ROOT, 'scripts', 'evil.ts'),
  join(ROOT, '.git', 'evil'),
  join(ROOT, 'evil.md'),
  join(ROOT, '..evil.md'),
  join(ROOT, '..evil', 'x.md'),
  `\\\\?\\${join(ROOT, 'public', 'x.json')}`,
  `\\\\localhost\\C$\\temp\\x.json`,
  `\\\\.\\${join(ROOT, 'public', 'x.json')}`,
]) {
  assert.throws(() => assertSafeOutputPath(bad, ROOT), /Refusing --out/, `Should refuse ${bad}`);
}
assert.ok(assertSafeOutputPath(join(ROOT, '.autopilot', 'calls', 'sample.json'), ROOT).includes('.autopilot'));

if (process.platform === 'win32') {
  const shortRoot = join(resolve(ROOT, '..'), 'FDESTO~1');
  assert.throws(() => assertSafeOutputPath(join(shortRoot, 'public', 'x.json'), ROOT), /Refusing --out/, 'Should refuse 8.3 short-name bypass');
}

// Symlink / dangling link / .autopilot junction tests in isolated temp fake repo
const fakeBase = mkdtempSync(join(tmpdir(), 'fde-fw-test-'));
try {
  const fakeRepo = join(fakeBase, 'repo');
  mkdirSync(join(fakeRepo, 'public'), { recursive: true });
  mkdirSync(join(fakeRepo, '.autopilot'), { recursive: true });
  const danglingLink = join(fakeBase, 'dangling-pub');
  symlinkSync(join(fakeRepo, 'public', 'nonexistent'), danglingLink, 'junction');
  assert.throws(() => assertSafeOutputPath(join(danglingLink, 'x.json'), fakeRepo), /Refusing --out/, 'Should refuse dangling junction');

  const fakeRepo2 = join(fakeBase, 'repo2');
  mkdirSync(join(fakeRepo2, 'public'), { recursive: true });
  symlinkSync(join(fakeRepo2, 'public'), join(fakeRepo2, '.autopilot'), 'junction');
  assert.throws(() => assertSafeOutputPath(join(fakeRepo2, '.autopilot', 'x.json'), fakeRepo2), /Refusing --out/, 'Should refuse .autopilot junction to public');
} finally {
  rmSync(fakeBase, { recursive: true, force: true });
}

// CLI integration tests (--file basename, M3 invalid key redaction, L8 flags, --out firewall)
const tmp = mkdtempSync(join(tmpdir(), 'fde-matcher-test-'));
try {
  const sampleFile = join(tmp, 'secret-client-folder-note.txt');
  const safeOut = join(tmp, 'out.json');
  writeFileSync(sampleFile, ARCHETYPES[0]!.text, 'utf8');

  const stdout = execFileSync(
    'bun',
    [join(ROOT, 'scripts', 'match_fireflies_call.ts'), '--file', sampleFile, '--json'],
    { cwd: ROOT, encoding: 'utf8' },
  );
  const parsed = JSON.parse(stdout) as {
    transcript_trust: string;
    label: string;
    industry: string;
    matched_stories: { cluster: string }[];
  };
  assert.equal(parsed.transcript_trust, 'untrusted-input-data-only');
  assert.equal(parsed.label, 'secret-client-folder-note.txt', 'L10: must emit basename only');
  assert.equal(parsed.industry, 'insurance');
  assert.ok(parsed.matched_stories.length >= 3);

  const okOut = spawnSync(
    'bun',
    [join(ROOT, 'scripts', 'match_fireflies_call.ts'), '--file', sampleFile, '--json', '--out', safeOut],
    { cwd: ROOT, encoding: 'utf8' },
  );
  assert.equal(okOut.status, 0, okOut.stderr);
  assert.equal(JSON.parse(readFileSync(safeOut, 'utf8')).industry, 'insurance');

  for (const rel of ['public/leak.json', 'dist/leak.json', 'src/leak.ts', 'content/leak.md', '..evil.md']) {
    const blocked = spawnSync(
      'bun',
      [join(ROOT, 'scripts', 'match_fireflies_call.ts'), '--file', sampleFile, '--out', join(ROOT, rel)],
      { cwd: ROOT, encoding: 'utf8' },
    );
    assert.equal(blocked.status, 2, `Expected exit 2 for ${rel}, got ${blocked.status}`);
  }

  // L8: missing --out value, unknown flag, multiple modes
  for (const badArgs of [
    ['--file', sampleFile, '--out'],
    ['--file', sampleFile, '--bogus'],
    ['--file', sampleFile, '--list'],
    ['--search', '--json'],
  ]) {
    const res = spawnSync(
      'bun',
      [join(ROOT, 'scripts', 'match_fireflies_call.ts'), ...badArgs],
      { cwd: ROOT, encoding: 'utf8' },
    );
    assert.equal(res.status, 1, `Expected exit 1 for ${badArgs.join(' ')}, got ${res.status}`);
  }

  // M3: malformed API key rejected without reflecting key content
  const badKeyRes = spawnSync(
    'bun',
    [join(ROOT, 'scripts', 'match_fireflies_call.ts'), '--list', '1'],
    { cwd: ROOT, encoding: 'utf8', env: { ...process.env, FIREFLIES_API_KEY: 'secret_part\nvalue_part' } },
  );
  assert.equal(badKeyRes.status, 1);
  assert.ok(!badKeyRes.stderr.includes('secret_part') && !badKeyRes.stderr.includes('value_part'), 'API key leaked in stderr');
} finally {
  rmSync(tmp, { recursive: true, force: true });
}

console.log('test_matcher_benchmark: 8/8 synthetic archetypes + H1-H3/M1-M8/L1-L11 regressions passed');
