import { ChevronDown, Search } from 'lucide-react';
import { useEffect, useMemo, useState, type ReactNode } from 'react';
import type { ExplorerState, FacetCounts, FacetKey, FacetOption, Show } from '../../lib/filter';
import { stackGroups } from '../../lib/stack-groups';

export const TITLES: Record<FacetKey, string> = {
  industry: 'Industry', problem: 'Problem', software: 'Stack', phase: 'Engagement phase',
  source: 'Source type', tier: 'Evidence', cause: 'Root cause', signal: 'Signals',
  severity: 'Severity', fix: 'Fix', level: 'Fix level', detect: 'First detected in',
};
export const storyCount = (n: number) => `${n.toLocaleString('en-US')} ${n === 1 ? 'story' : 'stories'}`;

export interface FacetsProps {
  idp: string;
  sheet?: boolean;
  state: ExplorerState;
  options: Record<FacetKey, FacetOption[]>;
  software: { platforms: FacetOption[]; types: FacetOption[] };
  counts: FacetCounts | null;
  marksCount: { saved: number; studied: number };
  onToggle: (key: FacetKey, slug: string) => void;
  onShow: (show: Show) => void;
}

function Section({ title, active, startOpen, group, children }: {
  title: string; active: string[]; startOpen?: boolean; group?: string; children: ReactNode;
}) {
  const [open, setOpen] = useState(Boolean(startOpen || active.length));
  const selection = active.join(', ');
  // Also reveal a selection made by a lens, history navigation or a stack search.
  useEffect(() => { if (selection) setOpen(true); }, [selection]);
  return (
    <details className={group ? 'xp-stack-group' : 'xp-facet'} open={open}
      data-xp-group={group === 'types' || group === 'ungrouped' ? undefined : group}
      onToggle={e => setOpen(e.currentTarget.open)}>
      <summary>
        <span>{title}{selection && <span className="xp-selection"> · {active.length > 1 ? `${active.length} selected` : selection}</span>}</span>
        <ChevronDown aria-hidden="true" />
      </summary>
      <fieldset>
        <legend className="sr-only">{title}</legend>
        {children}
      </fieldset>
    </details>
  );
}

type Choice = FacetOption & { group?: string };
function Choices({ p, facet, items, limit = 6, hits = false }: {
  p: FacetsProps; facet: FacetKey; items: Choice[]; limit?: number; hits?: boolean;
}) {
  const [expanded, setExpanded] = useState(false);
  const selected = p.state[facet];
  const compact = items.filter((item, i) => i < limit || selected.includes(item.slug));
  const visible = expanded ? items : compact;
  return (
    <>
      <ul className="facet-options">
        {visible.map(item => {
          const checked = selected.includes(item.slug);
          const count = p.counts ? p.counts[facet][item.slug] ?? 0 : item.count;
          const noCause = facet === 'signal' && item.slug === 'lead' && !p.state.cause.length;
          const disabled = noCause || (!checked && count === 0);
          return (
            <li key={item.slug}>
              <label className={`option${disabled ? ' is-disabled' : ''}`} data-xp-stack-hit={hits || undefined}>
                <input className="check" type="checkbox" checked={checked} disabled={disabled}
                  onChange={() => p.onToggle(facet, item.slug)} />
                <span>{item.label}{item.group && <span className="xp-hit-group">{item.group}</span>}</span>
                {!noCause && <>
                  <span className="option-count" aria-hidden="true">{count.toLocaleString('en-US')}</span>
                  <span className="sr-only">, {storyCount(count)}</span>
                </>}
              </label>
            </li>
          );
        })}
      </ul>
      {items.length > compact.length && (
        <button className="btn-text xp-more" type="button" aria-expanded={expanded} onClick={() => setExpanded(v => !v)}>
          {expanded ? 'Show fewer' : `Show all ${items.length}`}
        </button>
      )}
    </>
  );
}

function Stack({ p }: { p: FacetsProps }) {
  const [term, setTerm] = useState('');
  const q = term.trim().toLowerCase();
  const groups = useMemo(() => stackGroups(p.software.platforms, p.software.types), [p.software]);
  const selected = p.state.software;
  const matches = (item: Choice) => item.slug.includes(q) || item.label.toLowerCase().includes(q);
  const prefix = (item: Choice) => Number(item.slug.startsWith(q) || item.label.toLowerCase().startsWith(q));
  const hits = q ? groups.flatMap(g => g.options.filter(matches).map(o => ({ ...o, group: g.label })))
    .sort((a, b) => prefix(b) - prefix(a) || b.count - a.count || a.label.localeCompare(b.label, 'en')) : [];
  return (
    <>
      <div className="search-wrap xp-stack-search">
        <Search aria-hidden="true" />
        <input className="input" type="search" data-xp-stack-q value={term} autoComplete="off"
          aria-label="Find a platform or solution type" placeholder="Find a tool or type"
          onChange={e => setTerm(e.target.value)} />
      </div>
      {q ? (
        <>
          <p className={hits.length ? 'sr-only' : 'xp-hint'} role="status">
            {hits.length ? `${hits.length} matching stack options` : 'No tools or solution types match.'}
          </p>
          <Choices key={q} p={p} facet="software" items={hits} limit={12} hits />
        </>
      ) : groups.map(g => {
        const frequent = g.options.filter(o => g.id === 'types' || g.id === 'ungrouped' || o.count >= 3 || selected.includes(o.slug));
        const rare = g.options.length - frequent.length;
        return (
          <Section key={g.id} title={g.label} group={g.id}
            active={g.options.filter(o => selected.includes(o.slug)).map(o => o.label)}>
            <Choices p={p} facet="software" items={frequent} />
            {rare > 0 && <p className="xp-hint">{rare} more used once or twice. Search to find them.</p>}
          </Section>
        );
      })}
    </>
  );
}

export default function ExplorerFacets(p: FacetsProps) {
  const { state, options, marksCount, sheet } = p;
  const active = (key: FacetKey) => options[key].filter(o => state[key].includes(o.slug)).map(o => o.label);
  const list = (facet: FacetKey, limit = 6, items = options[facet]) =>
    <Choices p={p} facet={facet} items={items} limit={limit} />;
  const signals = options.signal.filter(o => o.slug !== 'lead');
  const lead = options.signal.filter(o => o.slug === 'lead');
  return (
    <div className="xp-facets">
      {(marksCount.saved > 0 || marksCount.studied > 0 || state.show !== 'all') && (
        <Section title="Your list" startOpen={!sheet} active={state.show === 'all' ? [] : [state.show === 'saved' ? 'Saved' : 'Studied']}>
          {(['all', 'saved', 'studied'] as const).map(value => (
            <label className="option" key={value}>
              <input type="radio" className="check" name={`${p.idp}-show`} checked={state.show === value}
                onChange={() => p.onShow(value)} />
              <span>{value === 'all' ? 'All stories' : value === 'saved' ? 'Saved' : 'Studied'}</span>
              {value !== 'all' && <span className="option-count">{marksCount[value].toLocaleString('en-US')}</span>}
            </label>
          ))}
        </Section>
      )}
      <Section title={TITLES.signal} startOpen active={signals.filter(o => state.signal.includes(o.slug)).map(o => o.label)}>
        {list('signal', 3, signals)}
      </Section>
      <Section title={TITLES.severity} startOpen={!sheet} active={active('severity')}>{list('severity')}</Section>
      <Section title={TITLES.cause} startOpen={!sheet} active={active('cause')}>
        {list('cause')}
        {list('signal', 1, lead)}
        <p className="xp-hint">The first cause listed in our analysis.</p>
      </Section>
      <Section title={TITLES.software} startOpen={!sheet} active={active('software')}><Stack p={p} /></Section>
      <Section title={TITLES.tier} startOpen={!sheet} active={active('tier')}>{list('tier')}</Section>
      <Section title={TITLES.fix} active={[...active('level'), ...active('fix')]}>
        <p className="xp-subhead">Level</p>
        {list('level')}
        <p className="xp-subhead">Solution pattern</p>
        {list('fix')}
      </Section>
      {(['problem', 'industry', 'detect', 'phase', 'source'] as const).map(k => (
        <Section key={k} title={TITLES[k]} active={active(k)}>{list(k, k === 'problem' ? 10 : 13)}</Section>
      ))}
    </div>
  );
}
