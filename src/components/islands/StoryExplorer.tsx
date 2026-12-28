import { Search, SlidersHorizontal, X } from 'lucide-react';
import MiniSearch from 'minisearch';
import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { tierSlugLabel } from '../../data/tiers';
import {
  FACETS,
  activeCount,
  bestRemoval,
  defaultSort,
  emptyState,
  facetCounts,
  filterStories,
  isDefault,
  type ExplorerData,
  type ExplorerState,
  type ExplorerStory,
  type FacetKey,
  type FacetOption,
  type Sort,
} from '../../lib/filter';
import { onMarksChange, readMarks, storageAvailable, toggleMark, type Marks } from '../../lib/marks';
import { parse, serialize, type KnownSlugs } from '../../lib/url-state';
import StoryRow from '../StoryRow';

export interface StoryExplorerProps {
  initial: ExplorerStory[];           // first 24, default order
  total: number;
  options: Record<'industry' | 'problem' | 'phase' | 'source' | 'tier', FacetOption[]>;
  software: { platforms: FacetOption[]; types: FacetOption[] };
  dataUrl: '/data/explorer.json';
  searchUrl: '/data/search.json';
}

const PAGE = 24;
const SORT_LABELS: Record<Sort, string> = {
  evidence: 'Strongest evidence',
  newest: 'Newest',
  oldest: 'Oldest',
  relevance: 'Relevance',
};
const FACET_TITLES: Record<FacetKey, string> = {
  industry: 'Industry',
  problem: 'Problem',
  software: 'Software and platforms',
  phase: 'Phase',
  source: 'Source type',
  tier: 'Evidence',
};

const storyCount = (n: number) => `${n.toLocaleString('en-US')} ${n === 1 ? 'story' : 'stories'}`;

interface SearchDoc { id: string; title: string; org: string; author: string; tags: string; summary: string; body: string }

function buildIndex(stories: ExplorerStory[], bodies: Record<string, string> | null, labels: Record<string, string>) {
  const index = new MiniSearch<SearchDoc>({
    fields: ['title', 'org', 'author', 'tags', 'summary', 'body'],
    idField: 'id',
    searchOptions: {
      boost: { title: 4, org: 2, author: 2, tags: 2, summary: 1.5, body: 1 },
      prefix: true,
      fuzzy: (term) => (term.length > 4 ? 0.15 : false),
      combineWith: 'AND',
    },
  });
  index.addAll(
    stories.map((s) => {
      const slugs = [...s.industries, ...s.problems, ...s.software, ...s.phases, s.source];
      return {
        id: s.id,
        title: s.title,
        org: s.org,
        author: s.author,
        tags: slugs.map((slug) => `${labels[slug] ?? ''} ${slug}`).join(' '),
        summary: s.summary,
        body: bodies?.[s.id] ?? '',
      };
    }),
  );
  return index;
}

interface FacetsProps {
  idp: string;
  state: ExplorerState;
  options: StoryExplorerProps['options'];
  software: StoryExplorerProps['software'];
  counts: Record<FacetKey, Record<string, number>> | null;
  marksCount: { saved: number; studied: number };
  expanded: Record<string, boolean>;
  softwareQuery: string;
  onExpand: (key: string) => void;
  onSoftwareQuery: (value: string) => void;
  onToggle: (key: FacetKey, slug: string) => void;
  onShow: (show: ExplorerState['show']) => void;
}

function OptionList(props: {
  idp: string; facet: FacetKey; group: string; options: FacetOption[]; limit: number;
  selected: string[]; counts: Record<string, number> | null; expanded: boolean; forceAll?: boolean;
  onExpand: () => void; onToggle: (key: FacetKey, slug: string) => void;
}) {
  const { idp, facet, group, options, limit, selected, counts, expanded, forceAll, onExpand, onToggle } = props;
  const showAll = expanded || forceAll || options.length <= limit;
  const visible = showAll ? options : options.filter((o, i) => i < limit || selected.includes(o.slug));
  const hidden = options.length - visible.length;
  return (
    <>
      <ul className="facet-options">
        {visible.map((o) => {
          const checked = selected.includes(o.slug);
          const count = counts ? counts[o.slug] ?? 0 : o.count;
          const disabled = count === 0 && !checked;
          const id = `${idp}-${group}-${o.slug}`;
          return (
            <li key={o.slug}>
              <label htmlFor={id} className={`option${disabled ? ' is-disabled' : ''}`}>
                <input
                  id={id}
                  type="checkbox"
                  className="check"
                  checked={checked}
                  disabled={disabled}
                  onChange={() => onToggle(facet, o.slug)}
                />
                <span>{o.label}</span>
                <span className="option-count" aria-hidden="true">{count.toLocaleString('en-US')}</span>
                <span className="sr-only">, {storyCount(count)}</span>
              </label>
            </li>
          );
        })}
      </ul>
      {!forceAll && options.length > limit && (
        <button type="button" className="btn-text small" aria-expanded={expanded} onClick={onExpand}>
          {expanded ? 'Show fewer' : `Show all ${options.length}`}
          {!expanded && hidden > 0 && <span className="sr-only"> options</span>}
        </button>
      )}
    </>
  );
}

function Facets(p: FacetsProps) {
  const { idp, state, options, software, counts, expanded } = p;
  const query = p.softwareQuery.trim().toLowerCase();
  const match = (o: FacetOption) => o.label.toLowerCase().includes(query) || o.slug.includes(query);
  const platforms = query ? software.platforms.filter(match) : software.platforms;
  const types = query ? software.types.filter(match) : software.types;
  const simple: [FacetKey, FacetOption[], number][] = [
    ['industry', options.industry, 13],
    ['problem', options.problem, 10],
  ];
  const rest: [FacetKey, FacetOption[], number][] = [
    ['phase', options.phase, 8],
    ['source', options.source, 7],
    ['tier', options.tier, 6],
  ];
  const group = ([key, list, limit]: [FacetKey, FacetOption[], number]) => (
    <fieldset className="facet" key={key}>
      <legend className="facet-title">{FACET_TITLES[key]}</legend>
      <OptionList
        idp={idp} facet={key} group={key} options={list} limit={limit}
        selected={state[key]} counts={counts ? counts[key] : null}
        expanded={!!expanded[key]} onExpand={() => p.onExpand(key)} onToggle={p.onToggle}
      />
    </fieldset>
  );
  return (
    <div>
      {(p.marksCount.saved > 0 || p.marksCount.studied > 0 || state.show !== 'all') && (
        <fieldset className="facet">
          <legend className="facet-title">Your list</legend>
          <ul className="facet-options">
            {([
              ['all', 'All stories', null],
              ['saved', 'Saved', p.marksCount.saved],
              ['studied', 'Studied', p.marksCount.studied],
            ] as const).map(([value, label, n]) => (
              <li key={value}>
                <label className="option" htmlFor={`${idp}-show-${value}`}>
                  <input
                    id={`${idp}-show-${value}`}
                    type="radio"
                    name={`${idp}-show`}
                    className="check"
                    checked={state.show === value}
                    onChange={() => p.onShow(value)}
                  />
                  <span>{label}</span>
                  {n !== null && <span className="option-count">{n}</span>}
                </label>
              </li>
            ))}
          </ul>
        </fieldset>
      )}
      {simple.map(group)}
      <fieldset className="facet">
        <legend className="facet-title">{FACET_TITLES.software}</legend>
        <label className="sr-only" htmlFor={`${idp}-software-q`}>Filter the software list</label>
        <input
          id={`${idp}-software-q`}
          type="search"
          className="input"
          style={{ marginTop: 8, minHeight: 36, fontSize: '0.9375rem' }}
          placeholder="Filter this list"
          value={p.softwareQuery}
          onChange={(e) => p.onSoftwareQuery(e.target.value)}
        />
        {platforms.length > 0 && <p className="facet-group">Platforms</p>}
        <OptionList
          idp={idp} facet="software" group="platform" options={platforms} limit={8}
          selected={state.software} counts={counts ? counts.software : null}
          expanded={!!expanded.platforms} forceAll={!!query}
          onExpand={() => p.onExpand('platforms')} onToggle={p.onToggle}
        />
        {types.length > 0 && <p className="facet-group">Solution types</p>}
        <OptionList
          idp={idp} facet="software" group="type" options={types} limit={8}
          selected={state.software} counts={counts ? counts.software : null}
          expanded={!!expanded.types} forceAll={!!query}
          onExpand={() => p.onExpand('types')} onToggle={p.onToggle}
        />
        {query && platforms.length === 0 && types.length === 0 && (
          <p className="small muted" style={{ marginTop: 8 }}>Nothing in this list matches.</p>
        )}
      </fieldset>
      {rest.map(group)}
    </div>
  );
}

export default function StoryExplorer({ initial, total, options, software, dataUrl, searchUrl }: StoryExplorerProps) {
  const idp = useId().replace(/[^a-zA-Z0-9]/g, '');
  const [state, setState] = useState<ExplorerState>(emptyState);
  const [ready, setReady] = useState(false);
  const [data, setData] = useState<ExplorerStory[] | null>(null);
  const [dataError, setDataError] = useState(false);
  const [bodies, setBodies] = useState<Record<string, string> | null>(null);
  const [bodiesError, setBodiesError] = useState(false);
  const [limit, setLimit] = useState(PAGE);
  const [marks, setMarks] = useState<Marks>({});
  const [canMark, setCanMark] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [softwareQuery, setSoftwareQuery] = useState('');

  const listRef = useRef<HTMLUListElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const dataRequested = useRef(false);
  const bodiesRequested = useRef(false);
  const lastUrlQ = useRef('');

  const { labels, known } = useMemo(() => {
    const labels: Record<string, string> = {};
    const all = { ...options, software: [...software.platforms, ...software.types] };
    const known: KnownSlugs = {};
    for (const key of FACETS) {
      known[key] = new Set(all[key].map((o) => o.slug));
      for (const o of all[key]) labels[`${key}:${o.slug}`] = o.label;
    }
    // Rows look labels up by bare slug. Industry and software slugs do not collide.
    for (const o of [...all.industry, ...all.problem, ...all.phase, ...all.source, ...all.software]) labels[o.slug] = o.label;
    for (const o of all.industry) labels[o.slug] = o.label;
    for (const o of all.software) labels[o.slug] = o.label;
    return { labels, known };
  }, [options, software]);

  const loadData = useCallback(() => {
    if (dataRequested.current) return;
    dataRequested.current = true;
    fetch(dataUrl)
      .then((r) => (r.ok ? (r.json() as Promise<ExplorerData>) : Promise.reject(new Error(String(r.status)))))
      .then((json) => {
        if (!json || !Array.isArray(json.stories)) throw new Error('shape');
        setData(json.stories);
      })
      .catch(() => setDataError(true));
  }, [dataUrl]);

  const loadBodies = useCallback(() => {
    if (bodiesRequested.current) return;
    bodiesRequested.current = true;
    fetch(searchUrl)
      .then((r) => (r.ok ? (r.json() as Promise<Record<string, string>>) : Promise.reject(new Error(String(r.status)))))
      .then((json) => setBodies(json && typeof json === 'object' ? json : {}))
      .catch(() => setBodiesError(true));
  }, [searchUrl]);

  // Read the URL once, after hydration, so server and client markup agree.
  useEffect(() => {
    const read = () => {
      const next = parse(location.search, known);
      lastUrlQ.current = next.q;
      setState(next);
      setLimit(PAGE);
      return next;
    };
    const first = read();
    setReady(true);

    const params = new URLSearchParams(location.search);
    if (params.get('focus') === 'search') {
      params.delete('focus');
      const qs = params.toString();
      history.replaceState(history.state, '', `${location.pathname}${qs ? `?${qs}` : ''}${location.hash}`);
      searchRef.current?.focus();
    }

    if (storageAvailable()) {
      setCanMark(true);
      setMarks(readMarks());
    }
    const offMarks = onMarksChange(setMarks);

    let idle: number | undefined;
    if (!isDefault(first) || first.show !== 'all') loadData();
    else if ('requestIdleCallback' in window) idle = window.requestIdleCallback(loadData, { timeout: 2000 });
    else idle = setTimeout(loadData, 300) as unknown as number;
    if (first.q.trim()) loadBodies();

    const onPop = () => { read(); loadData(); };
    window.addEventListener('popstate', onPop);
    return () => {
      offMarks();
      window.removeEventListener('popstate', onPop);
      if (idle !== undefined) {
        if ('cancelIdleCallback' in window) window.cancelIdleCallback(idle);
        else clearTimeout(idle);
      }
    };
  }, [known, loadData, loadBodies]);

  // Keep the address in step with the state. Typing is debounced.
  useEffect(() => {
    if (!ready) return;
    const write = () => {
      const qs = serialize(state);
      const url = `${location.pathname}${qs}${location.hash}`;
      if (url !== `${location.pathname}${location.search}${location.hash}`) history.replaceState(history.state, '', url);
      lastUrlQ.current = state.q;
    };
    if (state.q !== lastUrlQ.current) {
      const t = window.setTimeout(write, 200);
      return () => window.clearTimeout(t);
    }
    write();
  }, [state, ready]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (sheetOpen && !dialog.open) dialog.showModal();
    if (!sheetOpen && dialog.open) dialog.close();
  }, [sheetOpen]);

  const q = state.q.trim();
  const usingDefault = isDefault(state) && state.show === 'all';
  const settled = ready && (usingDefault || data !== null || dataError);

  // The inline script may have hidden the server rows. Show the list once it is right.
  useEffect(() => {
    if (settled) listRef.current?.removeAttribute('data-pending');
  }, [settled]);

  const index = useMemo(
    () => (data && q ? buildIndex(data, bodies, labels) : null),
    // The index is rebuilt only when the data or body text arrives, not on each keystroke.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [data, bodies, labels, q === ''],
  );

  const scores = useMemo(() => {
    if (!index || !q) return null;
    const map = new Map<string, number>();
    for (const hit of index.search(q)) map.set(String(hit.id), hit.score);
    return map;
  }, [index, q]);

  const marked = useMemo(() => {
    if (state.show === 'all') return null;
    const key = state.show;
    return new Set(Object.entries(marks).filter(([, m]) => m[key]).map(([id]) => id));
  }, [marks, state.show]);

  const marksCount = useMemo(() => {
    let saved = 0;
    let studied = 0;
    for (const m of Object.values(marks)) {
      if (m.saved) saved += 1;
      if (m.studied) studied += 1;
    }
    return { saved, studied };
  }, [marks]);

  const ctx = useMemo(() => ({ scores, marked }), [scores, marked]);
  const results = useMemo(() => (data ? filterStories(data, state, ctx) : null), [data, state, ctx]);
  const counts = useMemo(() => (data ? facetCounts(data, state, ctx) : null), [data, state, ctx]);

  const waiting = !usingDefault && !data && !dataError;
  const rows = results ? results.slice(0, limit) : usingDefault || dataError ? initial : [];
  const shown = results ? results.length : total;
  const hasMore = results ? results.length > limit : !dataError && total > initial.length;
  const filtersActive = activeCount(state);

  const update = useCallback((change: (s: ExplorerState) => ExplorerState) => {
    loadData();
    setLimit(PAGE);
    setState(change);
  }, [loadData]);

  const toggle = useCallback((key: FacetKey, slug: string) => {
    update((s) => ({
      ...s,
      [key]: s[key].includes(slug) ? s[key].filter((v) => v !== slug) : [...s[key], slug].sort(),
    }));
  }, [update]);

  const setQuery = (value: string) => {
    if (value.trim()) loadBodies();
    update((s) => {
      // The sort follows the search until the reader picks one.
      const followsDefault = s.sort === defaultSort(s.q);
      return { ...s, q: value, sort: followsDefault ? defaultSort(value) : s.sort };
    });
  };

  const clearAll = () => update((s) => ({ ...emptyState(), sort: s.sort === 'relevance' ? 'evidence' : s.sort }));

  const onMark = useCallback((id: string, key: 'saved' | 'studied') => setMarks(toggleMark(id, key)), []);

  const optionLabel = (key: FacetKey, slug: string) =>
    key === 'tier' ? tierSlugLabel(slug) : labels[`${key}:${slug}`] ?? slug;

  const removal = results && results.length === 0 && data ? bestRemoval(data, state, ctx) : null;
  const applyRemoval = () => {
    if (!removal) return;
    if (removal.kind === 'q') setQuery('');
    else if (removal.kind === 'show') update((s) => ({ ...s, show: 'all' }));
    else toggle(removal.kind, removal.value);
  };
  const removalLabel = removal
    ? removal.kind === 'q'
      ? `the search "${removal.value.trim()}"`
      : removal.kind === 'show'
        ? removal.value === 'saved' ? 'Saved' : 'Studied'
        : optionLabel(removal.kind, removal.value)
    : '';

  const facetsProps: Omit<FacetsProps, 'idp'> = {
    state, options, software, counts, marksCount, expanded, softwareQuery,
    onExpand: (key) => setExpanded((e) => ({ ...e, [key]: !e[key] })),
    onSoftwareQuery: setSoftwareQuery,
    onToggle: toggle,
    onShow: (show) => update((s) => ({ ...s, show })),
  };

  return (
    <div className="explorer">
      <div className="explorer-grid">
        <aside className="explorer-rail" aria-label="Filters">
          <Facets idp={`${idp}r`} {...facetsProps} />
        </aside>

        <div>
          <div className="explorer-toolbar">
            <div className="search-wrap" role="search">
              <Search aria-hidden="true" />
              <label className="sr-only" htmlFor={`${idp}-q`}>Search stories</label>
              <input
                id={`${idp}-q`}
                ref={searchRef}
                data-explorer-search
                type="search"
                className="input"
                placeholder="Search by problem, tool, or company"
                autoComplete="off"
                enterKeyHint="search"
                value={state.q}
                onFocus={() => { loadData(); loadBodies(); }}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key !== 'Escape') return;
                  if (state.q) { e.preventDefault(); setQuery(''); }
                  else e.currentTarget.blur();
                }}
              />
            </div>
            <button type="button" className="btn filters-btn" onClick={() => { loadData(); setSheetOpen(true); }}>
              <SlidersHorizontal aria-hidden="true" />
              Filters ({filtersActive})
            </button>
            <div>
              <label className="sr-only" htmlFor={`${idp}-sort`}>Sort by</label>
              <select
                id={`${idp}-sort`}
                className="select"
                value={state.sort}
                onChange={(e) => update((s) => ({ ...s, sort: e.target.value as Sort }))}
              >
                {(Object.keys(SORT_LABELS) as Sort[]).map((sort) => (
                  <option key={sort} value={sort} disabled={sort === 'relevance' && !q}>{SORT_LABELS[sort]}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="explorer-status">
            <p className="explorer-count" aria-live="polite" aria-atomic="true">
              {waiting ? 'Loading stories…' : storyCount(shown)}
            </p>
            {FACETS.flatMap((key) =>
              state[key].map((slug) => (
                <button key={`${key}:${slug}`} type="button" className="chip" onClick={() => toggle(key, slug)}>
                  <span><span className="sr-only">Remove filter: </span>{optionLabel(key, slug)}</span>
                  <X aria-hidden="true" />
                </button>
              )),
            )}
            {state.show !== 'all' && (
              <button type="button" className="chip" onClick={() => update((s) => ({ ...s, show: 'all' }))}>
                <span><span className="sr-only">Remove filter: </span>{state.show === 'saved' ? 'Saved' : 'Studied'}</span>
                <X aria-hidden="true" />
              </button>
            )}
            <div className="explorer-actions">
              {(filtersActive > 0 || q) && (
                <button type="button" className="btn-text small" onClick={clearAll}>Clear all</button>
              )}
              <button type="button" className="btn-text small" data-copy-href="">
                <span data-copy-label>Copy link to this view</span>
              </button>
            </div>
          </div>

          {dataError && (
            <p className="explorer-note" role="status">
              Filters could not load. Refresh to try again, or <a className="link" href="#browse">browse by topic below</a>.
            </p>
          )}
          {bodiesError && q && !dataError && (
            <p className="explorer-note" role="status">Searching titles and summaries only.</p>
          )}

          <ul className="story-list" ref={listRef} data-story-list aria-busy={waiting}>
            {rows.map((story) => (
              <StoryRow
                key={story.id}
                story={story}
                labels={labels}
                marks={marks[story.id]}
                onToggle={canMark ? onMark : undefined}
              />
            ))}
          </ul>

          {results && results.length === 0 && (
            <div className="explorer-empty stack-16">
              <p className="h3">No stories match these filters.</p>
              <div className="explorer-more" style={{ marginTop: 16 }}>
                {removal && (
                  <button type="button" className="btn btn-solid" style={{ whiteSpace: 'normal' }} onClick={applyRemoval}>
                    Remove {removalLabel}: {storyCount(removal.count)}
                  </button>
                )}
                <button type="button" className="btn" onClick={clearAll}>Clear all</button>
              </div>
            </div>
          )}

          {hasMore && (
            <div className="explorer-more">
              <button
                type="button"
                className="btn"
                onClick={() => { loadData(); setLimit((n) => n + PAGE); }}
              >
                Load more
              </button>
              <p className="muted nums">
                Showing {Math.min(rows.length, shown).toLocaleString('en-US')} of {shown.toLocaleString('en-US')}
              </p>
            </div>
          )}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="sheet"
        aria-labelledby={`${idp}-sheet-title`}
        onClose={() => setSheetOpen(false)}
        onClick={(e) => { if (e.target === e.currentTarget) setSheetOpen(false); }}
      >
        <div className="sheet-head">
          <h2 id={`${idp}-sheet-title`} className="h3">Filters</h2>
          <button type="button" className="icon-btn" aria-label="Close filters" onClick={() => setSheetOpen(false)}>
            <X aria-hidden="true" />
          </button>
        </div>
        <div className="sheet-body">
          {sheetOpen && <Facets idp={`${idp}s`} {...facetsProps} />}
        </div>
        <div className="sheet-foot">
          <button type="button" className="btn-text" onClick={clearAll}>Clear all</button>
          <button type="button" className="btn btn-solid" onClick={() => setSheetOpen(false)}>
            Show {storyCount(shown)}
          </button>
        </div>
      </dialog>
    </div>
  );
}
