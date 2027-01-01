import { ChevronDown, Copy, Download, Link2, LockKeyhole, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { trackEvent } from '../../lib/analytics';
import {
  FACETS, FORMATS, defaultFilters, exportPlan, indexEvals, matchEvals,
  parseFilters, serializeFilters, starterPack,
  type EvalFilters, type EvalIndex, type Facet, type Format, type TestIdea,
} from '../../lib/eval-compiler';
import { PLATFORM_OVERRIDES, tagLabel } from '../../lib/labels';
import { resolveStack } from '../../lib/stack-resolver';
import { plural } from '../../lib/text';
import TierBadge from '../TierBadge';

const EXAMPLES = [
  ['Claude + MCP', '{"dependencies":{"@anthropic-ai/sdk":"latest","@modelcontextprotocol/sdk":"latest"}}'],
  ['SharePoint', 'Healthcare RAG over clinical policies in SharePoint'],
  ['Voice AI', 'Voice AI for insurance claims with Zendesk tickets'],
];
const FACET_NAMES = { software: 'Software', industry: 'Industry', problem: 'Problem', cause: 'Cause' };
const FILES = {
  checklist: { label: 'Checklist', file: 'fde-field-checklist.md', type: 'text/markdown' },
  pytest: { label: 'pytest', file: 'test_fde_field_cases.py', type: 'text/x-python' },
  csv: { label: 'CSV', file: 'fde-field-cases.csv', type: 'text/csv' },
  agents: { label: 'AGENTS.md', file: 'AGENTS.md', type: 'text/markdown' },
};

function labelFor(index: EvalIndex, key: Facet, slug: string) {
  if (key === 'cause') return index.causes[slug];
  if (key === 'software') return PLATFORM_OVERRIDES[slug] ?? tagLabel('software', slug);
  return tagLabel(key, slug);
}

function IdeaList({ tests, selected, toggle }: {
  tests: TestIdea[];
  selected?: Set<string>;
  toggle?: (id: string) => void;
}) {
  return (
    <ul className="eval-list">
      {tests.map((t) => (
        <li key={t.id} className="eval-item">
          {toggle ? (
            <label className="eval-choice">
              <input type="checkbox" className="check" checked={selected?.has(t.id)} onChange={() => toggle(t.id)} />
              <span>{t.text}</span>
            </label>
          ) : <p>{t.text}</p>}
          <div className="eval-source small muted">
            <TierBadge tier={t.tier} />
            <span>{t.severity} severity</span>
            <a className="link" href={'/stories/' + t.storyId}>{t.title}</a>
          </div>
        </li>
      ))}
    </ul>
  );
}

function ExportPanel({ format, onFormat, count, noMatches, body, link, clear }: {
  format: Format;
  onFormat: (format: Format) => void;
  count: number;
  noMatches: boolean;
  body: string | null;
  link: string;
  clear: () => void;
}) {
  const [filename, setFilename] = useState('AGENTS.md');
  const [message, setMessage] = useState('');
  const [expanded, setExpanded] = useState(() => format !== 'checklist');
  const timer = useRef<number | undefined>(undefined);
  const info = FILES[format];
  const file = format === 'agents' ? filename : info.file;
  const preview = useRef<HTMLPreElement>(null);
  useEffect(() => {
    preview.current?.scrollTo(0, 0);
    setMessage('');
    return () => window.clearTimeout(timer.current);
  }, [format, body, link]);

  function announce(text: string) {
    window.clearTimeout(timer.current);
    setMessage(text);
    timer.current = window.setTimeout(() => setMessage(''), 3000);
  }

  async function copy(action: 'copy' | 'copy_link') {
    try {
      await navigator.clipboard.writeText(action === 'copy' ? body! : new URL(link, location.origin).href);
      trackEvent('evals_export', { format, action, count });
      announce(action === 'copy' ? 'Copied' : 'Link copied. Filters and format only.');
    } catch {
      announce(action === 'copy' ? 'Copy failed. Select the preview to copy it.' : 'Copy failed. Copy the address from your browser.');
    }
  }

  function download() {
    if (!body) return;
    const url = URL.createObjectURL(new Blob([body], { type: info.type + ';charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = file;
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    trackEvent('evals_export', { format, action: 'download', count });
    announce('Download started');
  }

  return (
    <section className="eval-export rail-panel" aria-label="Export test plan">
      <div className="eval-export-head">
        <h2 className="h2">Your test plan</h2>
        <span className="nums muted" role="status">{count} selected</span>
        <button className="btn btn-sm eval-disclosure" type="button" aria-controls="eval-export-body"
          aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
          {expanded ? 'Close' : 'Export'} <ChevronDown aria-hidden="true" />
        </button>
      </div>
      <div id="eval-export-body" className="stack-12" data-expanded={expanded}>
        <div className="eval-formats" role="group" aria-label="Export format">
          {FORMATS.map((f) => (
            <button key={f} className="btn btn-sm" type="button" aria-pressed={format === f} onClick={() => onFormat(f)}>
              {FILES[f].label}
            </button>
          ))}
        </div>
        {format === 'agents' && body && (
          <label className="eval-filename">Save as
            <select className="select" value={filename} onChange={(e) => setFilename(e.target.value)}>
              <option>AGENTS.md</option><option>CLAUDE.md</option>
            </select>
          </label>
        )}
        {format === 'pytest' && <p className="small muted">Each pytest skeleton skips until you add inputs and assertions.</p>}
        {format === 'agents' && body && <p className="small muted">Rules use all matching deployments. Checks use your first five selections.</p>}
        {body === null ? (
          <div className="stack-8" role="status">
            <p>Not enough implemented fixes for this stack</p>
            <button type="button" className="btn-text" onClick={clear}>Clear filters</button>
          </div>
        ) : body ? (
          <pre ref={preview} className="code-block eval-preview" data-format={format} tabIndex={0}
            aria-label={file + ' preview'}>{body}</pre>
        ) : <p className="muted">{noMatches ? 'Adjust the filters to find test ideas.' : 'Select a test idea to preview your plan.'}</p>}
        <div className="eval-actions">
          <button className="btn btn-solid" type="button" disabled={!body} onClick={() => void copy('copy')}>
            <Copy aria-hidden="true" />Copy
          </button>
          <button className="btn" type="button" disabled={!body} onClick={download}>
            <Download aria-hidden="true" />Download
          </button>
          <button className="btn" type="button" onClick={() => void copy('copy_link')}>
            <Link2 aria-hidden="true" />Copy link
          </button>
        </div>
        <p className="small muted" role="status">{message || 'Links share filters and format only.'}</p>
      </div>
    </section>
  );
}

function Compiler({ index }: { index: EvalIndex }) {
  const [filters, setFilters] = useState(() => parseFilters(location.search, index.known));
  const [stack, setStack] = useState('');
  const [chosen, setChosen] = useState<Set<string> | null>(null);
  const [limit, setLimit] = useState(40);
  const [onlyChosen, setOnlyChosen] = useState(false);
  const detected = useMemo(() => resolveStack(stack, index.known), [stack, index]);
  const options = useMemo(() => FACETS.map((key) => ({
    key,
    items: [...index.known[key]].map((slug) => ({ slug, label: labelFor(index, key, slug) }))
      .sort((a, b) => a.label.localeCompare(b.label, 'en')),
  })), [index]);
  const { tests, stories } = useMemo(() => matchEvals(index, filters), [index, filters]);
  const defaults = useMemo(() => new Set(starterPack(tests).map((t) => t.id)), [tests]);
  const selected = chosen ?? defaults;
  const pack = tests.filter((t) => selected.has(t.id));
  const list = onlyChosen ? pack : tests;
  const { format } = filters;
  const query = serializeFilters(filters);
  const hasFilters = FACETS.some((key) => filters[key].length) || filters.tier === 'all';
  const addIndustry = detected.industry && !filters.industry.includes(detected.industry) ? detected.industry : '';
  const addCauses = (detected.causes ?? []).filter((slug) => !filters.cause.includes(slug)).slice(0, 2);
  const body = exportPlan(filters, index, stories, pack);

  function filter(next: EvalFilters) {
    setFilters(next);
    setChosen(null);
    setLimit(40);
    setOnlyChosen(false);
  }
  function clear() {
    setStack('');
    filter({ ...defaultFilters(), format });
  }
  function toggleFacet(key: Facet, slug: string) {
    const values = filters[key];
    filter({ ...filters, [key]: values.includes(slug) ? values.filter((s) => s !== slug) : [...values, slug].sort() });
  }
  function paste(value: string, log: boolean) {
    setStack(value);
    const { software, platformCount } = resolveStack(value, index.known);
    if (log) trackEvent('evals_paste', { platform_count: platformCount });
    if (software.join() !== filters.software.join()) filter({ ...filters, software });
  }
  function toggle(id: string) {
    const next = new Set(selected);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    if (!next.size) setOnlyChosen(false);
    setChosen(next);
  }

  useEffect(() => {
    if (location.search !== query) history.replaceState(history.state, '', location.pathname + query + location.hash);
  }, [query]);
  useEffect(() => {
    const restore = () => {
      setStack('');
      filter(parseFilters(location.search, index.known));
    };
    window.addEventListener('popstate', restore);
    return () => window.removeEventListener('popstate', restore);
  }, [index]);

  return (
    <div className="eval-grid">
      <section className="eval-input paste-box" aria-label="Match test ideas">
        <div className="eval-stack-head">
          <label className="h3" htmlFor="eval-stack">Your stack</label>
          <span id="eval-private" className="small muted"><LockKeyhole size={14} aria-hidden="true" />Stays in this browser</span>
        </div>
        <textarea id="eval-stack" className="input paste-box-input" rows={2} value={stack}
          placeholder="Paste package.json, requirements.txt, or a few lines about your stack."
          aria-describedby="eval-private" autoComplete="off" autoCapitalize="off" spellCheck={false}
          onChange={(e) => paste(e.target.value, (e.nativeEvent as InputEvent).inputType === 'insertFromPaste')} />
        <div className="paste-examples" role="group" aria-label="Try an example stack">
          <span className="small muted" aria-hidden="true">Try</span>
          {EXAMPLES.map(([name, text]) => (
            <button key={name} type="button" className="jobs-pill" onClick={() => paste(text, false)}>{name}</button>
          ))}
        </div>
        <div className="eval-filters">
          {options.map(({ key, items }) => (
            <select key={key} className="select" aria-label={'Add ' + FACET_NAMES[key].toLowerCase()} value=""
              onChange={(e) => toggleFacet(key, e.target.value)}>
              <option value="" disabled>{FACET_NAMES[key]}</option>
              {items.map(({ slug, label }) => (
                <option key={slug} value={slug} disabled={filters[key].includes(slug)}>{label}</option>
              ))}
            </select>
          ))}
          <label className="eval-tier" title="Independent studies and first-hand accounts only">
            <input type="checkbox" className="check" checked={filters.tier === 'strong'}
              onChange={(e) => filter({ ...filters, tier: e.target.checked ? 'strong' : 'all' })} />
            T1/T2 only
          </label>
        </div>
        {(hasFilters || stack.trim()) && (
          <div className="eval-chips">
            {FACETS.flatMap((key) => filters[key].map((slug) => {
              const label = labelFor(index, key, slug);
              return (
                <button className="chip" type="button" key={key + slug} aria-label={'Remove ' + label}
                  onClick={() => toggleFacet(key, slug)}>{label} <X aria-hidden="true" /></button>
              );
            }))}
            {stack.trim() && !detected.software.length &&
              <span className="small muted">
                {addCauses.length ? 'No software detected. Add a cause below or choose a filter above.' : 'No software detected. Choose a filter above.'}
              </span>}
            {addIndustry && <button className="btn btn-sm" type="button" onClick={() => toggleFacet('industry', addIndustry)}>
              Add {tagLabel('industry', addIndustry)}
            </button>}
            {addCauses.map((slug) => (
              <button key={slug} className="btn btn-sm" type="button" onClick={() => toggleFacet('cause', slug)}>
                Add cause: {labelFor(index, 'cause', slug)}
              </button>
            ))}
            {tests.length > 0 && <button className="btn-text small" type="button" onClick={clear}>Clear filters</button>}
          </div>
        )}
      </section>

      <ExportPanel count={pack.length} noMatches={!tests.length} format={format} onFormat={(f) => setFilters({ ...filters, format: f })}
        body={body} link={'/evals' + query} clear={clear} />

      <section className="eval-results" aria-labelledby="eval-count">
        <div className="eval-result-head">
          <h2 className="h3" id="eval-count" aria-live="polite" aria-atomic="true">
            {plural(tests.length, 'test')} from {plural(stories.length, 'story', 'stories')}
          </h2>
          {tests.length > 0 && (
            <div className="eval-actions">
              {chosen && <button type="button" className="btn-text small" onClick={() => {
                setChosen(null); setOnlyChosen(false); setLimit(40);
              }}>Reset selection</button>}
              {pack.length > 0 && (
                <button type="button" className="btn btn-sm" aria-pressed={onlyChosen}
                  onClick={() => { setOnlyChosen(!onlyChosen); setLimit(40); }}>
                  {onlyChosen ? 'Show all tests' : <span>Review <span className="eval-selected-label">selected </span>({pack.length})</span>}
                </button>
              )}
            </div>
          )}
        </div>
        {!tests.length ? (
          <div className="panel stack-12">
            <p>No tests match these filters.</p>
            <div className="eval-actions">
              {filters.tier === 'strong' && <button type="button" className="btn" onClick={() => filter({ ...filters, tier: 'all' })}>
                Include all evidence tiers
              </button>}
              <button type="button" className="btn btn-solid" onClick={clear}>Clear filters</button>
            </div>
          </div>
        ) : (
          <>
            <IdeaList tests={list.slice(0, limit)} selected={selected} toggle={toggle} />
            {list.length > limit && <button type="button" className="btn btn-block" onClick={() => setLimit(limit + 40)}>Show more</button>}
          </>
        )}
      </section>
    </div>
  );
}

export default function EvalCompiler({ initial }: { initial: TestIdea[] }) {
  const [index, setIndex] = useState<EvalIndex | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    fetch('/data/evals.json', { signal: controller.signal, cache: attempt ? 'reload' : 'default' })
      .then((response) => {
        if (!response.ok) throw new Error('Test index unavailable.');
        return response.json();
      })
      .then((data) => setIndex(indexEvals(data)))
      .catch(() => { if (!controller.signal.aborted) setFailed(true); });
    return () => controller.abort();
  }, [attempt]);

  if (index) return <Compiler index={index} />;
  return (
    <section className="eval-fallback measure stack-12" aria-labelledby="starter-title">
      <h2 className="h2" id="starter-title">Starter test plan</h2>
      {!failed && <p className="eval-loading small muted" role="status">Loading filters and export tools…</p>}
      {failed && <div className="stack-8" role="status">
        <p>Couldn’t load the test library. The starter plan is still available below.</p>
        <button className="btn" type="button" onClick={() => { setFailed(false); setAttempt(attempt + 1); }}>Try again</button>
      </div>}
      <IdeaList tests={initial} />
    </section>
  );
}
