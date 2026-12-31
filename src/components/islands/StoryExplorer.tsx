import { Search, SlidersHorizontal, X } from 'lucide-react';
import { Fragment, useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createExplorerClient, type ExplorerClient } from '../../lib/explorer-client';
import type { ExplorerRow, Result } from '../../lib/explorer-engine';
import type { CausalOptions } from '../../lib/explorer-graph';
import { LENSES, pressed, toggleLens } from '../../lib/explorer-lenses';
import {
  FACETS, SORTS, activeCount, analysis, defaultSort, emptyState, onlyUnanalyzed, toggleFacet,
  type BaseFacet, type ExplorerState, type FacetKey, type FacetOption, type Sort,
} from '../../lib/filter';
import { onMarksChange, readMarks, storageAvailable, toggleMark, type Marks } from '../../lib/marks';
import { parse, serialize, type KnownSlugs } from '../../lib/url-state';
import StoryRow from '../StoryRow';
import ExplorerExport from './ExplorerExport';
import ExplorerFacets, { TITLES, storyCount, type FacetsProps } from './ExplorerFacets';
import '../../styles/explorer.css';

export interface StoryExplorerProps {
  initial: ExplorerRow[];
  total: number;
  options: Record<Exclude<BaseFacet, 'software'>, FacetOption[]>;
  software: { platforms: FacetOption[]; types: FacetOption[] };
  causal: CausalOptions;
  dataUrl: '/data/explorer-v2.json';
  searchUrl: '/data/search.json';
}

const PAGE = 24;
const SORT_LABELS: Record<Sort, string> = {
  evidence: 'Strongest evidence', fixes: 'Shipped fixes first', severity: 'Critical incidents first',
  newest: 'Newest', oldest: 'Oldest', relevance: 'Relevance',
};

export default function StoryExplorer({ initial, total, options, software, causal, dataUrl, searchUrl }: StoryExplorerProps) {
  const idp = useId().replace(/[^a-zA-Z0-9]/g, '');
  const [state, setState] = useState<ExplorerState>(emptyState);
  const [ready, setReady] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [engine, setEngine] = useState<'worker' | 'inline'>();
  const [waiting, setWaiting] = useState(false);
  const [dataError, setDataError] = useState(false);
  const [limit, setLimit] = useState(PAGE);
  const [marks, setMarks] = useState<Marks>({});
  const [canMark, setCanMark] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const client = useRef<ExplorerClient | null>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const urlAction = useRef<'read' | 'edit' | 'type'>('read');

  const { labels, known, all } = useMemo(() => {
    const labels: Record<string, string> = {};
    const all = { ...options, ...causal.options, software: [...software.platforms, ...software.types] };
    const known: KnownSlugs = {};
    for (const key of FACETS) {
      known[key] = new Set(all[key].map(o => o.slug));
      for (const o of all[key]) labels[`${key}:${o.slug}`] = o.label;
    }
    // Preserve v1's bare-slug labels for rows and full-text ranking.
    for (const o of [...all.problem, ...all.phase, ...all.source, ...all.industry, ...all.software]) labels[o.slug] = o.label;
    return { labels, known, all };
  }, [options, software, causal]);

  useEffect(() => {
    const read = () => {
      urlAction.current = 'read';
      setState(parse(location.search, known));
      setLimit(PAGE);
    };
    const api = createExplorerClient({ type: 'init', dataUrl, searchUrl, labels }, {
      engine: setEngine,
      result: next => { setResult(next); setWaiting(false); },
      error: () => { setDataError(true); setWaiting(false); setSheetOpen(false); },
    });
    client.current = api;
    read();
    setReady(true);
    if (storageAvailable()) {
      setCanMark(true);
      setMarks(readMarks());
    }
    const offMarks = onMarksChange(setMarks);
    if (new URLSearchParams(location.search).get('focus') === 'search') {
      requestAnimationFrame(() => searchRef.current?.focus());
    }
    window.addEventListener('popstate', read);
    return () => {
      offMarks();
      window.removeEventListener('popstate', read);
      api.stop();
      client.current = null;
    };
  }, [known, labels, dataUrl, searchUrl]);

  // Send every edit (including marks and pagination) before debouncing URL writes.
  useLayoutEffect(() => {
    if (!ready || dataError) return;
    const show = state.show;
    const marked = show === 'all' ? null : Object.keys(marks).filter(id => marks[id]?.[show]);
    setWaiting(true);
    client.current?.query(state, marked, limit);
  }, [ready, marks, state, limit, dataError]);

  useEffect(() => {
    if (!ready) return;
    const action = urlAction.current;
    const write = () => {
      const url = `${location.pathname}${serialize(state)}${location.hash}`;
      if (url === `${location.pathname}${location.search}${location.hash}`) return;
      if (action === 'edit') history.pushState(history.state, '', url);
      else history.replaceState(history.state, '', url);
    };
    if (action !== 'type') { write(); return; }
    const timeout = window.setTimeout(write, 180);
    return () => window.clearTimeout(timeout);
  }, [state, ready]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (sheetOpen && !dialog.open) dialog.showModal();
    if (!sheetOpen && dialog.open) dialog.close();
  }, [sheetOpen]);

  useEffect(() => {
    if (result || dataError) listRef.current?.removeAttribute('data-pending');
  }, [result, dataError]);

  const marksCount = useMemo(() => {
    let saved = 0;
    let studied = 0;
    for (const m of Object.values(marks)) {
      if (m.saved) saved++;
      if (m.studied) studied++;
    }
    return { saved, studied };
  }, [marks]);

  const update = useCallback((change: (s: ExplorerState) => ExplorerState, typing = false) => {
    urlAction.current = typing ? 'type' : 'edit';
    setLimit(PAGE);
    setState(change);
  }, []);
  const toggle = (key: FacetKey, slug: string) => update(s => toggleFacet(s, key, slug));
  const setQuery = (value: string) => update(s => ({
    ...s, q: value, sort: s.sort === defaultSort(s.q) || s.sort === 'relevance' ? defaultSort(value) : s.sort,
  }), true);
  const clearAll = () => update(emptyState);
  const onMark = useCallback((id: string, key: 'saved' | 'studied') => setMarks(toggleMark(id, key)), []);
  const optionLabel = (key: FacetKey, slug: string) => labels[`${key}:${slug}`] ?? slug;
  const q = state.q.trim();
  const interactive = ready && !dataError;
  const pending = waiting || Boolean(q && result?.bodies === 'loading');
  const rows = result?.rows ?? initial;
  const shown = result?.total ?? total;
  const repeats = result?.repeats ?? causal.repeats;
  const displayed = rows.reduce((n, r) => n + 1 + r.siblings.length, 0);
  const filtersActive = activeCount(state);
  const removal = result?.removal;
  const recovery = removal && (
    <button type="button" className="btn xp-recover" onClick={() => {
      if (removal.kind === 'q') setQuery('');
      else if (removal.kind === 'show') update(s => ({ ...s, show: 'all' }));
      else toggle(removal.kind, removal.value);
    }}>
      Remove {removal.kind === 'q' ? `“${removal.value.trim()}”` : removal.kind === 'show'
        ? (removal.value === 'saved' ? 'Saved' : 'Studied') : optionLabel(removal.kind, removal.value)}
      {' · '}{storyCount(removal.count)}
    </button>
  );
  const missing = result?.unanalyzed ?? 0;
  const notice = missing > 0 && (
    <p data-xp-notice className="explorer-note">
      {storyCount(missing)} that {missing === 1 ? 'matches' : 'match'} your other filters {missing === 1 ? 'has' : 'have'} no causal analysis,
      so these filters leave {missing === 1 ? 'it' : 'them'} out.{' '}
      <button type="button" className="btn-text" onClick={() => update(onlyUnanalyzed)}>
        {missing === 1 ? 'Show that story' : `Show those ${missing.toLocaleString('en-US')}`}
      </button>
    </p>
  );
  const facets: Omit<FacetsProps, 'idp'> = {
    state, options: all, software, counts: result?.counts ?? null, marksCount,
    onToggle: toggle, onShow: show => update(s => ({ ...s, show })),
  };
  const toggleGrouping = () => update(s => ({ ...s, cluster: s.cluster === 'all' ? 'grouped' : 'all' }));
  const divider = state.sort === 'fixes' || state.sort === 'severity'
    ? rows.findIndex(r => !analysis(r.story)) : -1;
  return (
    <div className="explorer" data-xp-ready={!!result && !dataError} data-xp-engine={engine}>
      <div className="explorer-grid">
        {interactive && (
          <aside className="explorer-rail" aria-label="Filters">
            <ExplorerFacets {...facets} idp={`${idp}r`} />
          </aside>
        )}
        <div className="xp-results">
          {interactive && <>
            <div className="xp-lenses" role="group" aria-label="Explore by focus">
              {LENSES.map(lens => (
                <button type="button" className="btn" key={lens.id} data-xp-lens={lens.id}
                  aria-pressed={pressed(state, lens)} onClick={() => update(s => toggleLens(s, lens))}>{lens.label}</button>
              ))}
            </div>
            <div className="explorer-toolbar">
              <div className="search-wrap" role="search">
                <Search aria-hidden="true" />
                <label className="sr-only" htmlFor={`${idp}-q`}>Search stories</label>
                <input id={`${idp}-q`} ref={searchRef} data-explorer-search type="search" className="input"
                  placeholder="Search topic, tool or company" autoComplete="off" enterKeyHint="search" maxLength={200}
                  value={state.q} onFocus={() => client.current?.bodies()} onChange={e => setQuery(e.target.value)}
                  onKeyDown={e => {
                    if (e.key !== 'Escape') return;
                    if (state.q) { e.preventDefault(); setQuery(''); }
                    else e.currentTarget.blur();
                  }} />
              </div>
              <button type="button" className="btn filters-btn" onClick={() => setSheetOpen(true)} aria-haspopup="dialog">
                <SlidersHorizontal aria-hidden="true" /> Filters ({filtersActive})
              </button>
              <div>
                <label className="sr-only" htmlFor={`${idp}-sort`}>Sort by</label>
                <select id={`${idp}-sort`} className="select" value={state.sort}
                  onChange={e => update(s => ({ ...s, sort: e.target.value as Sort }))}>
                  {SORTS.map(sort => <option key={sort} value={sort} disabled={sort === 'relevance' && !q}>{SORT_LABELS[sort]}</option>)}
                </select>
              </div>
            </div>
          </>}
          <div className="explorer-status">
            <p data-xp-count className="explorer-count" aria-live="polite" aria-atomic="true">
              {waiting && !result ? 'Loading stories…' : <>
                {storyCount(shown)}
                {repeats > 0 && !interactive && ` · ${repeats.toLocaleString('en-US')} repeat ${repeats === 1 ? 'report' : 'reports'} grouped`}
                {repeats > 0 && interactive && <> · <button className="btn-text xp-grouped" type="button"
                  title="Show each report separately" aria-label="Show each report separately" onClick={toggleGrouping}>
                  {repeats.toLocaleString('en-US')} repeat {repeats === 1 ? 'report' : 'reports'} grouped
                </button></>}
              </>}
            </p>
            {interactive && <>
              {filtersActive > 0 && (
                <div className="xp-chips" role="group" aria-label="Active filters">
                  {FACETS.flatMap(key => state[key].map(slug => (
                    <button key={`${key}:${slug}`} type="button" className="chip" onClick={() => toggle(key, slug)}>
                      <span><span className="sr-only">Remove filter: </span>
                        {key === 'signal' ? '' : `${key === 'cause' ? 'Cause' : TITLES[key]}: `}{optionLabel(key, slug)}</span><X aria-hidden="true" />
                    </button>
                  )))}
                  {state.show !== 'all' && (
                    <button type="button" className="chip" onClick={() => update(s => ({ ...s, show: 'all' }))}>
                      <span><span className="sr-only">Remove filter: </span>{state.show === 'saved' ? 'Saved' : 'Studied'}</span>
                      <X aria-hidden="true" />
                    </button>
                  )}
                </div>
              )}
              <div className="explorer-actions">
                {state.cluster === 'all' && <button type="button" className="btn-text" onClick={toggleGrouping}>Group repeats</button>}
                <ExplorerExport key={result?.seq} client={client.current} state={state} count={shown}
                  platforms={software.platforms} pending={pending || !result} />
                <button type="button" className="btn-text" data-copy-href={`/${serialize(state)}#explorer`}>
                  <span data-copy-label>Copy link</span>
                </button>
                {(filtersActive > 0 || q) && <button type="button" className="btn-text" onClick={clearAll}>Clear all</button>}
              </div>
            </>}
          </div>
          {dataError && (
            <p className="explorer-note" role="status">
              Filters could not load. Refresh to try again, or <a className="link" href="#browse">browse by topic below</a>.
            </p>
          )}
          {result?.bodies === 'failed' && q && !dataError && (
            <p className="explorer-note" role="status">Searching titles and summaries only.</p>
          )}
          {notice}
          <ul className="story-list" ref={listRef} data-story-list aria-busy={pending}>
            {rows.map((row, i) => (
              <Fragment key={row.story.id}>
                {i === divider && result && <li className="xp-divider">{storyCount(result.withoutAnalysis)} without causal analysis</li>}
                <StoryRow story={row.story} labels={labels} reports={interactive ? row : undefined}
                  marks={marks[row.story.id]} onToggle={canMark ? onMark : undefined} />
              </Fragment>
            ))}
          </ul>
          {result && !shown && !pending && (
            <div className="explorer-empty">
              <p className="h3">No stories match these filters.</p>
              <div className="explorer-more">
                {recovery}
                <button type="button" className="btn" onClick={clearAll}>Clear all</button>
              </div>
            </div>
          )}
          {interactive && displayed < shown && (
            <div className="explorer-more">
              <button type="button" className="btn" onClick={() => setLimit(n => n + PAGE)}>Load more</button>
              <p className="muted">Showing {displayed.toLocaleString('en-US')} of {storyCount(shown)}</p>
            </div>
          )}
        </div>
      </div>
      <dialog ref={dialogRef} className="sheet" aria-labelledby={`${idp}-sheet-title`}
        onClose={() => setSheetOpen(false)} onClick={e => { if (e.target === e.currentTarget) setSheetOpen(false); }}>
        <div className="sheet-head">
          <h2 id={`${idp}-sheet-title`} className="h3">Filters</h2>
          <button type="button" className="icon-btn" aria-label="Close filters" onClick={() => setSheetOpen(false)}>
            <X aria-hidden="true" />
          </button>
        </div>
        <div className="sheet-body">
          {sheetOpen && <>
            {!shown && recovery}
            {notice}
            <ExplorerFacets {...facets} idp={`${idp}s`} sheet />
          </>}
        </div>
        <div className="sheet-foot">
          <button type="button" className="btn-text" onClick={clearAll}>Clear all</button>
          <button type="button" className="btn btn-solid" aria-live="polite" disabled={!shown} onClick={() => setSheetOpen(false)}>
            {shown ? `Show ${storyCount(shown)}` : 'No stories match'}
          </button>
        </div>
      </dialog>
    </div>
  );
}
