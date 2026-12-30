import { Check, Copy, Link2, Search, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import type {
  GraphData,
  GraphRootCauseDef,
  GraphSolutionDef,
  GraphStoryNode,
} from '../../lib/graph';

interface Props {
  dataUrl: string;
  initialCounts: GraphData['counts'];
}

type TabKey = 'graph' | 'causes' | 'solutions';
type SelectedNode = { kind: 'cause' | 'solution' | 'driver'; id: string } | null;

const LEVEL_LABELS: Record<string, string> = {
  process: 'Process',
  deterministic: 'Deterministic',
  'bounded-ai': 'Bounded AI',
  architecture: 'Architecture',
};

const PHASE_LABELS: Record<string, string> = {
  'discovery-scoping': 'Discovery & scoping',
  'data-integration': 'Data integration',
  'prototype-poc': 'Prototype / POC',
  'evaluation-hardening': 'Evaluation hardening',
  'security-governance': 'Security & governance',
  'production-rollout': 'Production rollout',
  'adoption-training': 'Adoption & training',
  'handoff-maintenance': 'Handoff & maintenance',
};

function prettySlug(slug: string): string {
  return slug
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (ch) => ch.toUpperCase())
    .replace(/\bRbac\b/g, 'RBAC')
    .replace(/\bRag\b/g, 'RAG')
    .replace(/\bSql\b/g, 'SQL')
    .replace(/\bMcp\b/g, 'MCP')
    .replace(/\bAws\b/g, 'AWS')
    .replace(/\bApi\b/g, 'API')
    .replace(/\bLlm\b/g, 'LLM')
    .replace(/\bSap\b/g, 'SAP')
    .replace(/\bIdp\b/g, 'IDP');
}

function edgePath(x1: number, y1: number, x2: number, y2: number): string {
  const dx = (x2 - x1) * 0.5;
  return `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
}

export default function GraphExplorer({ dataUrl, initialCounts }: Props) {
  const [graph, setGraph] = useState<GraphData | null>(null);
  const [loadError, setLoadError] = useState('');
  const [tab, setTab] = useState<TabKey>('graph');
  const [driverMode, setDriverMode] = useState<'industry' | 'platform'>('industry');
  const [query, setQuery] = useState('');
  const [industry, setIndustry] = useState('');
  const [platform, setPlatform] = useState('');
  const [strongOnly, setStrongOnly] = useState(false);
  const [implementedOnly, setImplementedOnly] = useState(false);
  const [reportedOnly, setReportedOnly] = useState(false);
  const [crossOnly, setCrossOnly] = useState(false);
  const [phaseFilter, setPhaseFilter] = useState('');
  const [sevFilter, setSevFilter] = useState('');
  const [levelFilter, setLevelFilter] = useState('');
  const [selected, setSelected] = useState<SelectedNode>(null);
  const [copiedId, setCopiedId] = useState('');
  const [linkCopied, setLinkCopied] = useState(false);

  // Hydrate initial URL query state
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const t = p.get('tab');
    if (t === 'graph' || t === 'causes' || t === 'solutions') setTab(t);
    if (p.get('industry')) setIndustry(p.get('industry') ?? '');
    if (p.get('platform')) setPlatform(p.get('platform') ?? '');
    if (p.get('q')) setQuery(p.get('q') ?? '');
    if (p.get('strong') === '1') setStrongOnly(true);
    if (p.get('implemented') === '1') setImplementedOnly(true);
    if (p.get('reported') === '1') setReportedOnly(true);
    if (p.get('cross') === '1') setCrossOnly(true);
    if (p.get('phase')) setPhaseFilter(p.get('phase') ?? '');
    if (p.get('sev')) setSevFilter(p.get('sev') ?? '');
    if (p.get('level')) setLevelFilter(p.get('level') ?? '');
    if (p.get('cause')) setSelected({ kind: 'cause', id: p.get('cause')! });
    else if (p.get('solution')) setSelected({ kind: 'solution', id: p.get('solution')! });
  }, []);

  // Load graph.json
  useEffect(() => {
    let active = true;
    fetch(dataUrl)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<GraphData>;
      })
      .then((data) => {
        if (!active) return;
        setGraph(data);
        setSelected((prev) => {
          if (prev) return prev;
          const topCause = [...data.ontology.root_causes].sort(
            (a, b) => b.deployment_count - a.deployment_count,
          )[0];
          return topCause ? { kind: 'cause', id: topCause.id } : null;
        });
      })
      .catch(() => {
        if (active) setLoadError('Could not load graph data right now. Try refreshing or fetching /api/graph.json directly.');
      });
    return () => { active = false; };
  }, [dataUrl]);

  // Sync URL state
  useEffect(() => {
    const p = new URLSearchParams();
    if (tab !== 'graph') p.set('tab', tab);
    if (industry) p.set('industry', industry);
    if (platform) p.set('platform', platform);
    if (query.trim()) p.set('q', query.trim());
    if (strongOnly) p.set('strong', '1');
    if (implementedOnly) p.set('implemented', '1');
    if (reportedOnly) p.set('reported', '1');
    if (crossOnly) p.set('cross', '1');
    if (phaseFilter) p.set('phase', phaseFilter);
    if (sevFilter) p.set('sev', sevFilter);
    if (levelFilter) p.set('level', levelFilter);
    if (selected?.kind === 'cause') p.set('cause', selected.id);
    if (selected?.kind === 'solution') p.set('solution', selected.id);
    const qs = p.toString();
    const next = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
    if (next !== `${window.location.pathname}${window.location.search}`) {
      window.history.replaceState(null, '', next);
    }
  }, [tab, industry, platform, query, strongOnly, implementedOnly, reportedOnly, crossOnly, phaseFilter, sevFilter, levelFilter, selected]);

  const rcMap = useMemo(() => {
    const m = new Map<string, GraphRootCauseDef>();
    for (const r of graph?.ontology.root_causes ?? []) m.set(r.id, r);
    return m;
  }, [graph]);

  const spMap = useMemo(() => {
    const m = new Map<string, GraphSolutionDef>();
    for (const s of graph?.ontology.solution_patterns ?? []) m.set(s.id, s);
    return m;
  }, [graph]);

  const availableIndustries = useMemo(() => {
    const counts = new Map<string, number>();
    for (const s of graph?.stories ?? []) {
      for (const i of s.industries) counts.set(i, (counts.get(i) ?? 0) + 1);
    }
    return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }, [graph]);

  const availablePlatforms = useMemo(() => {
    const counts = new Map<string, number>();
    for (const s of graph?.stories ?? []) {
      for (const p of s.platforms) counts.set(p, (counts.get(p) ?? 0) + 1);
    }
    return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }, [graph]);

  const filteredStories = useMemo(() => {
    if (!graph) return [] as GraphStoryNode[];
    const q = query.trim().toLowerCase();
    return graph.stories.filter((s) => {
      if (strongOnly && s.tier !== 'T1' && s.tier !== 'T2') return false;
      if (industry && !s.industries.includes(industry)) return false;
      if (platform && !s.platforms.includes(platform)) return false;
      if (phaseFilter && s.earliest_detection_phase !== phaseFilter) return false;
      if (sevFilter && s.severity !== sevFilter) return false;
      if (reportedOnly && !s.root_causes.some((rc) => rc.provenance === 'reported')) return false;
      if (implementedOnly && !s.solution_patterns.some((sp) => sp.fix_status === 'implemented')) return false;
      if (q) {
        const hay = `${s.title} ${s.org} ${s.workflow} ${s.failure_mode} ${s.eval_tests.join(' ')} ${s.platforms.join(' ')} ${s.root_causes.map((r) => r.id).join(' ')} ${s.solution_patterns.map((p) => p.id).join(' ')}`.toLowerCase();
        if (!q.split(/\s+/).every((tok) => hay.includes(tok))) return false;
      }
      return true;
    });
  }, [graph, query, strongOnly, industry, platform, phaseFilter, sevFilter, reportedOnly, implementedOnly]);

  const liveMetrics = useMemo(() => {
    const deployments = new Set<string>();
    const rcCounts = new Map<string, { stories: GraphStoryNode[]; deps: Set<string>; strong: number; reported: number; inferred: number; industries: Set<string>; evals: string[]; constraints: string[] }>();
    const spCounts = new Map<string, { stories: GraphStoryNode[]; deps: Set<string>; strong: number; implemented: number; suggested: number; industries: Set<string>; evals: string[]; constraints: string[] }>();
    const driverCounts = new Map<string, { deps: Set<string>; stories: GraphStoryNode[] }>();
    const d2c = new Map<string, Set<string>>();
    const c2s = new Map<string, Set<string>>();

    for (const s of filteredStories) {
      deployments.add(s.deployment_cluster);
      const rcs = reportedOnly ? s.root_causes.filter((r) => r.provenance === 'reported') : s.root_causes;
      const sps = implementedOnly ? s.solution_patterns.filter((p) => p.fix_status === 'implemented') : s.solution_patterns;
      const isStrong = s.tier === 'T1' || s.tier === 'T2';

      const drivers = driverMode === 'industry' ? s.industries : s.platforms;
      for (const drv of drivers) {
        let entry = driverCounts.get(drv);
        if (!entry) { entry = { deps: new Set(), stories: [] }; driverCounts.set(drv, entry); }
        entry.deps.add(s.deployment_cluster);
        entry.stories.push(s);
      }

      for (const r of rcs) {
        let entry = rcCounts.get(r.id);
        if (!entry) {
          entry = { stories: [], deps: new Set(), strong: 0, reported: 0, inferred: 0, industries: new Set(), evals: [], constraints: [] };
          rcCounts.set(r.id, entry);
        }
        entry.stories.push(s);
        entry.deps.add(s.deployment_cluster);
        if (isStrong) entry.strong += 1;
        if (r.provenance === 'reported') entry.reported += 1;
        else entry.inferred += 1;
        for (const i of s.industries) entry.industries.add(i);
        for (const ev of s.eval_tests) if (entry.evals.length < 8 && !entry.evals.includes(ev)) entry.evals.push(ev);
        for (const ct of s.constraints) if (entry.constraints.length < 6 && !entry.constraints.includes(ct)) entry.constraints.push(ct);

        for (const drv of drivers) {
          const k = `${drv}|${r.id}`;
          let edge = d2c.get(k);
          if (!edge) { edge = new Set(); d2c.set(k, edge); }
          edge.add(s.deployment_cluster);
        }
        for (const p of sps) {
          const k = `${r.id}|${p.id}`;
          let edge = c2s.get(k);
          if (!edge) { edge = new Set(); c2s.set(k, edge); }
          edge.add(s.deployment_cluster);
        }
      }

      for (const p of sps) {
        let entry = spCounts.get(p.id);
        if (!entry) {
          entry = { stories: [], deps: new Set(), strong: 0, implemented: 0, suggested: 0, industries: new Set(), evals: [], constraints: [] };
          spCounts.set(p.id, entry);
        }
        entry.stories.push(s);
        entry.deps.add(s.deployment_cluster);
        if (isStrong) entry.strong += 1;
        if (p.fix_status === 'implemented') entry.implemented += 1;
        else entry.suggested += 1;
        for (const i of s.industries) entry.industries.add(i);
        for (const ev of s.eval_tests) if (entry.evals.length < 8 && !entry.evals.includes(ev)) entry.evals.push(ev);
        for (const ct of s.constraints) if (entry.constraints.length < 6 && !entry.constraints.includes(ct)) entry.constraints.push(ct);
      }
    }

    return { deployments: deployments.size, rcCounts, spCounts, driverCounts, d2c, c2s };
  }, [filteredStories, driverMode, reportedOnly, implementedOnly]);

  const rankedCauses = useMemo(() => {
    if (!graph) return [];
    return graph.ontology.root_causes
      .map((r) => {
        const st = liveMetrics.rcCounts.get(r.id);
        return {
          def: r,
          storyCount: st?.stories.length ?? 0,
          depCount: st?.deps.size ?? 0,
          strong: st?.strong ?? 0,
          reported: st?.reported ?? 0,
          inferred: st?.inferred ?? 0,
          industries: st ? [...st.industries].sort() : [],
          evals: st?.evals ?? [],
          constraints: st?.constraints ?? [],
          stories: st?.stories ?? [],
        };
      })
      .filter((x) => {
        if (x.depCount === 0) return false;
        if (crossOnly && (x.depCount < 3 || x.industries.length < 2)) return false;
        return true;
      })
      .sort((a, b) => b.depCount - a.depCount || b.storyCount - a.storyCount || a.def.id.localeCompare(b.def.id));
  }, [graph, liveMetrics, crossOnly]);

  const rankedSolutions = useMemo(() => {
    if (!graph) return [];
    return graph.ontology.solution_patterns
      .map((p) => {
        const st = liveMetrics.spCounts.get(p.id);
        return {
          def: p,
          storyCount: st?.stories.length ?? 0,
          depCount: st?.deps.size ?? 0,
          strong: st?.strong ?? 0,
          implemented: st?.implemented ?? 0,
          suggested: st?.suggested ?? 0,
          industries: st ? [...st.industries].sort() : [],
          evals: st?.evals ?? [],
          constraints: st?.constraints ?? [],
          stories: st?.stories ?? [],
        };
      })
      .filter((x) => {
        if (x.depCount === 0) return false;
        if (levelFilter && x.def.level !== levelFilter) return false;
        return true;
      })
      .sort((a, b) => b.depCount - a.depCount || b.implemented - a.implemented || a.def.id.localeCompare(b.def.id));
  }, [graph, liveMetrics, levelFilter]);

  // SVG 3-column causal flow geometry (Top 8 drivers -> Top 10 causes -> Top 10 solutions)
  const flow = useMemo(() => {
    const drivers = [...liveMetrics.driverCounts.entries()]
      .filter(([, v]) => v.deps.size > 0)
      .sort((a, b) => b[1].deps.size - a[1].deps.size || a[0].localeCompare(b[0]))
      .slice(0, 8)
      .map(([id, v]) => ({ id, label: prettySlug(id), count: v.deps.size }));

    const causes = rankedCauses.slice(0, 10).map((c) => ({
      id: c.def.id,
      label: c.def.label,
      count: c.depCount,
    }));

    const solutions = rankedSolutions.slice(0, 10).map((s) => ({
      id: s.def.id,
      label: s.def.label,
      count: s.depCount,
    }));

    const W = 980;
    const H = 480;
    const colW = 240;
    const xDriver = 0;
    const xCause = 370;
    const xSol = 740;

    const place = <T extends { id: string; label: string; count: number }>(items: T[], x: number) => {
      const gap = 10;
      const top = 36;
      const avail = H - top - 14;
      const rowH = items.length ? Math.min(42, (avail - gap * Math.max(0, items.length - 1)) / items.length) : 36;
      const used = items.length * rowH + Math.max(0, items.length - 1) * gap;
      const startY = top + (avail - used) / 2;
      return items.map((item, i) => ({
        ...item,
        x,
        y: startY + i * (rowH + gap),
        h: rowH,
        w: colW,
        cy: startY + i * (rowH + gap) + rowH / 2,
      }));
    };

    const pDrivers = place(drivers, xDriver);
    const pCauses = place(causes, xCause);
    const pSolutions = place(solutions, xSol);

    const dMap = new Map(pDrivers.map((n) => [n.id, n]));
    const cMap = new Map(pCauses.map((n) => [n.id, n]));
    const sMap = new Map(pSolutions.map((n) => [n.id, n]));

    const linksDC: { key: string; from: string; to: string; weight: number; d: string; active: boolean }[] = [];
    let maxW = 1;
    for (const [k, deps] of liveMetrics.d2c) {
      const [drv, cause] = k.split('|');
      const a = dMap.get(drv!);
      const b = cMap.get(cause!);
      if (!a || !b) continue;
      if (deps.size > maxW) maxW = deps.size;
      const active =
        !selected ||
        (selected.kind === 'driver' && selected.id === drv) ||
        (selected.kind === 'cause' && selected.id === cause);
      linksDC.push({
        key: `dc:${k}`,
        from: drv!,
        to: cause!,
        weight: deps.size,
        d: edgePath(a.x + a.w, a.cy, b.x, b.cy),
        active,
      });
    }

    const linksCS: { key: string; from: string; to: string; weight: number; d: string; active: boolean }[] = [];
    for (const [k, deps] of liveMetrics.c2s) {
      const [cause, sol] = k.split('|');
      const a = cMap.get(cause!);
      const b = sMap.get(sol!);
      if (!a || !b) continue;
      if (deps.size > maxW) maxW = deps.size;
      const active =
        !selected ||
        (selected.kind === 'cause' && selected.id === cause) ||
        (selected.kind === 'solution' && selected.id === sol);
      linksCS.push({
        key: `cs:${k}`,
        from: cause!,
        to: sol!,
        weight: deps.size,
        d: edgePath(a.x + a.w, a.cy, b.x, b.cy),
        active,
      });
    }

    // Highlight indirect nodes too when one node is selected
    const litDrivers = new Set<string>();
    const litCauses = new Set<string>();
    const litSolutions = new Set<string>();
    if (selected?.kind === 'driver') {
      litDrivers.add(selected.id);
      for (const l of linksDC) if (l.from === selected.id) litCauses.add(l.to);
      for (const l of linksCS) if (litCauses.has(l.from)) litSolutions.add(l.to);
    } else if (selected?.kind === 'cause') {
      litCauses.add(selected.id);
      for (const l of linksDC) if (l.to === selected.id) litDrivers.add(l.from);
      for (const l of linksCS) if (l.from === selected.id) litSolutions.add(l.to);
    } else if (selected?.kind === 'solution') {
      litSolutions.add(selected.id);
      for (const l of linksCS) if (l.to === selected.id) litCauses.add(l.from);
      for (const l of linksDC) if (litCauses.has(l.to)) litDrivers.add(l.from);
    }

    return {
      W,
      H,
      maxW,
      pDrivers,
      pCauses,
      pSolutions,
      linksDC,
      linksCS,
      litDrivers,
      litCauses,
      litSolutions,
    };
  }, [liveMetrics, rankedCauses, rankedSolutions, selected]);

  // Inspector detail for currently selected node
  const inspector = useMemo(() => {
    if (!selected || !graph) return null;
    if (selected.kind === 'cause') {
      const def = rcMap.get(selected.id);
      const st = liveMetrics.rcCounts.get(selected.id);
      if (!def) return null;
      return {
        kindLabel: 'Root cause',
        title: def.label,
        subtitle: `${def.category} · ${st?.deps.size ?? 0} deployments · ${st?.stories.length ?? 0} stories`,
        description: def.description,
        stats: [
          ['Reported', st?.reported ?? 0],
          ['Inferred', st?.inferred ?? 0],
          ['T1–T2', st?.strong ?? 0],
          ['Industries', st?.industries.size ?? 0],
        ] as [string, number][],
        relatedLabel: 'Connected solutions',
        related: def.top_solutions.map((id) => ({
          id,
          label: spMap.get(id)?.label ?? id,
          kind: 'solution' as const,
        })),
        templateSlug: def.top_solutions[0] ? spMap.get(def.top_solutions[0])?.related_template_slug : undefined,
        evals: st?.evals ?? [],
        constraints: st?.constraints ?? [],
        stories: (st?.stories ?? []).slice(0, 8),
      };
    }
    if (selected.kind === 'solution') {
      const def = spMap.get(selected.id);
      const st = liveMetrics.spCounts.get(selected.id);
      if (!def) return null;
      return {
        kindLabel: `Solution · ${LEVEL_LABELS[def.level] ?? def.level}`,
        title: def.label,
        subtitle: `${st?.deps.size ?? 0} deployments · ${st?.stories.length ?? 0} stories`,
        description: def.description,
        stats: [
          ['Implemented', st?.implemented ?? 0],
          ['Suggested', st?.suggested ?? 0],
          ['T1–T2', st?.strong ?? 0],
          ['Industries', st?.industries.size ?? 0],
        ] as [string, number][],
        relatedLabel: 'Mitigates root causes',
        related: def.top_causes.map((id) => ({
          id,
          label: rcMap.get(id)?.label ?? id,
          kind: 'cause' as const,
        })),
        templateSlug: def.related_template_slug,
        evals: st?.evals ?? [],
        constraints: st?.constraints ?? [],
        stories: (st?.stories ?? []).slice(0, 8),
      };
    }
    const st = liveMetrics.driverCounts.get(selected.id);
    return {
      kindLabel: driverMode === 'industry' ? 'Industry' : 'Platform / tool',
      title: prettySlug(selected.id),
      subtitle: `${st?.deps.size ?? 0} deployments · ${st?.stories.length ?? 0} stories`,
      description: `Click any connected root cause or mitigation to trace failure mechanisms observed in ${prettySlug(selected.id)} deployments.`,
      stats: [
        ['Deployments', st?.deps.size ?? 0],
        ['Stories', st?.stories.length ?? 0],
      ] as [string, number][],
      relatedLabel: 'Filter explorer',
      related: [],
      templateSlug: undefined,
      evals: [],
      constraints: [],
      stories: (st?.stories ?? []).slice(0, 8),
    };
  }, [selected, graph, liveMetrics, rcMap, spMap, driverMode]);

  const hasFilters = Boolean(
    query.trim() || industry || platform || strongOnly || implementedOnly || reportedOnly || crossOnly || phaseFilter || sevFilter || levelFilter,
  );

  function resetAll() {
    setQuery('');
    setIndustry('');
    setPlatform('');
    setStrongOnly(false);
    setImplementedOnly(false);
    setReportedOnly(false);
    setCrossOnly(false);
    setPhaseFilter('');
    setSevFilter('');
    setLevelFilter('');
  }

  async function copyText(id: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(''), 1600);
    } catch { /* ignore */ }
  }

  async function copyViewLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 1600);
    } catch { /* ignore */ }
  }

  const counts = graph?.counts ?? initialCounts;

  return (
    <div className="graph-shell stack-24">
      <section className="matrix-kpis" aria-label="Causal graph summary">
        <div className="matrix-kpi">
          <span className="matrix-kpi-label">Stories mapped</span>
          <span className="matrix-kpi-value nums">{counts.stories_extracted.toLocaleString('en-US')}</span>
          <span className="matrix-kpi-note">{counts.independent_deployments.toLocaleString('en-US')} independent deployments</span>
        </div>
        <div className="matrix-kpi">
          <span className="matrix-kpi-label">Root causes</span>
          <span className="matrix-kpi-value nums">{counts.root_causes}</span>
          <span className="matrix-kpi-note">{counts.reported_cause_links.toLocaleString('en-US')} explicitly reported links</span>
        </div>
        <div className="matrix-kpi">
          <span className="matrix-kpi-label">Solution patterns</span>
          <span className="matrix-kpi-value nums">{counts.solution_patterns}</span>
          <span className="matrix-kpi-note">{counts.implemented_solution_links.toLocaleString('en-US')} implemented fixes</span>
        </div>
        <div className="matrix-kpi">
          <span className="matrix-kpi-label">Eval test cases</span>
          <span className="matrix-kpi-value nums">{counts.eval_tests_total.toLocaleString('en-US')}</span>
          <span className="matrix-kpi-note">Grounded binary pass/fail tests</span>
        </div>
      </section>

      <div className="graph-controls">
        <div className="jobs-search-wrap">
          <Search aria-hidden="true" className="jobs-search-icon" />
          <input
            type="search"
            className="input jobs-search-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by tool, cause, or eval"
            aria-label="Filter causal graph"
          />
          {query && (
            <button type="button" className="jobs-search-clear" onClick={() => setQuery('')} aria-label="Clear filter">
              <X aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="graph-filter-row">
          <select className="select" value={industry} onChange={(e) => setIndustry(e.target.value)} aria-label="Filter by industry">
            <option value="">All industries</option>
            {availableIndustries.map(([slug, n]) => (
              <option key={slug} value={slug}>{prettySlug(slug)} ({n})</option>
            ))}
          </select>

          <select className="select" value={platform} onChange={(e) => setPlatform(e.target.value)} aria-label="Filter by platform">
            <option value="">All platforms</option>
            {availablePlatforms.map(([slug, n]) => (
              <option key={slug} value={slug}>{prettySlug(slug)} ({n})</option>
            ))}
          </select>

          <select className="select" value={phaseFilter} onChange={(e) => setPhaseFilter(e.target.value)} aria-label="Earliest detection phase">
            <option value="">Any phase</option>
            {Object.entries(PHASE_LABELS).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </select>

          <select className="select" value={sevFilter} onChange={(e) => setSevFilter(e.target.value)} aria-label="Severity">
            <option value="">All severities</option>
            <option value="critical">Critical</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
          </select>
        </div>

        <div className="jobs-quick-bar">
          <button type="button" className="jobs-pill" aria-pressed={strongOnly} onClick={() => setStrongOnly((v) => !v)}>
            T1–T2 only
          </button>
          <button type="button" className="jobs-pill" aria-pressed={reportedOnly} onClick={() => setReportedOnly((v) => !v)}>
            Reported causes
          </button>
          <button type="button" className="jobs-pill" aria-pressed={implementedOnly} onClick={() => setImplementedOnly((v) => !v)}>
            Implemented fixes
          </button>
          <button type="button" className="jobs-pill" aria-pressed={crossOnly} onClick={() => setCrossOnly((v) => !v)}>
            Cross-industry ≥3
          </button>
          {hasFilters && (
            <button type="button" className="btn-text small" onClick={resetAll}>Reset</button>
          )}
          <button type="button" className="btn-text small jobs-copy-btn graph-copy-link" onClick={copyViewLink}>
            {linkCopied ? <Check aria-hidden="true" /> : <Link2 aria-hidden="true" />}
            <span>{linkCopied ? 'Copied' : 'Copy view link'}</span>
          </button>
        </div>
      </div>

      <div className="graph-tabs-bar" role="tablist" aria-label="Explorer views">
        <button type="button" role="tab" className="graph-tab" aria-selected={tab === 'graph'} onClick={() => setTab('graph')}>
          Causal Graph
        </button>
        <button type="button" role="tab" className="graph-tab" aria-selected={tab === 'causes'} onClick={() => setTab('causes')}>
          Root Causes ({rankedCauses.length})
        </button>
        <button type="button" role="tab" className="graph-tab" aria-selected={tab === 'solutions'} onClick={() => setTab('solutions')}>
          Solutions ({rankedSolutions.length})
        </button>
        <span className="small muted nums graph-match-note">
          {filteredStories.length} stories · {liveMetrics.deployments} deployments
        </span>
      </div>

      {loadError && (
        <div className="panel">
          <p className="small muted">{loadError}</p>
        </div>
      )}

      {!graph && !loadError && (
        <div className="panel">
          <p className="small muted">Loading causal graph…</p>
        </div>
      )}

      {graph && tab === 'graph' && (
        <div className="graph-stage">
          <div className="graph-canvas-card">
            <div className="graph-canvas-head">
              <div className="graph-driver-toggle" role="group" aria-label="Left column grouping">
                <button type="button" className="jobs-pill" aria-pressed={driverMode === 'industry'} onClick={() => { setDriverMode('industry'); if (selected?.kind === 'driver') setSelected(null); }}>
                  Industries
                </button>
                <button type="button" className="jobs-pill" aria-pressed={driverMode === 'platform'} onClick={() => { setDriverMode('platform'); if (selected?.kind === 'driver') setSelected(null); }}>
                  Platforms
                </button>
              </div>
              <p className="small muted">Click any node to trace connected causes, mitigations &amp; eval tests.</p>
            </div>

            <div className="graph-svg-wrap">
              <svg
                viewBox={`0 0 ${flow.W} ${flow.H}`}
                className="graph-svg"
                role="img"
                aria-label="Causal graph connecting industries or platforms to root causes and solution patterns"
              >
                <text x={12} y={20} className="graph-col-label">{driverMode === 'industry' ? 'INDUSTRY' : 'PLATFORM'}</text>
                <text x={382} y={20} className="graph-col-label">ROOT CAUSE</text>
                <text x={752} y={20} className="graph-col-label">SOLUTION PATTERN</text>

                {flow.linksDC.map((l) => (
                  <path
                    key={l.key}
                    d={l.d}
                    className={l.active ? 'graph-edge is-active' : 'graph-edge is-dim'}
                    strokeWidth={Math.max(1, (l.weight / flow.maxW) * 5)}
                  />
                ))}
                {flow.linksCS.map((l) => (
                  <path
                    key={l.key}
                    d={l.d}
                    className={l.active ? 'graph-edge is-sol is-active' : 'graph-edge is-sol is-dim'}
                    strokeWidth={Math.max(1, (l.weight / flow.maxW) * 5)}
                  />
                ))}

                {flow.pDrivers.map((n) => {
                  const isSel = selected?.kind === 'driver' && selected.id === n.id;
                  const isLit = !selected || flow.litDrivers.has(n.id);
                  return (
                    <g
                      key={n.id}
                      className={`graph-node ${isSel ? 'is-selected' : isLit ? '' : 'is-dim'}`}
                      onClick={() => setSelected({ kind: 'driver', id: n.id })}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelected({ kind: 'driver', id: n.id }); } }}
                    >
                      <rect x={n.x} y={n.y} width={n.w} height={n.h} rx={6} />
                      <text x={n.x + 10} y={n.cy + 4} className="graph-node-label">
                        {n.label.length > 24 ? `${n.label.slice(0, 23)}…` : n.label}
                      </text>
                      <text x={n.x + n.w - 10} y={n.cy + 4} textAnchor="end" className="graph-node-count">{n.count}</text>
                    </g>
                  );
                })}

                {flow.pCauses.map((n) => {
                  const isSel = selected?.kind === 'cause' && selected.id === n.id;
                  const isLit = !selected || flow.litCauses.has(n.id);
                  return (
                    <g
                      key={n.id}
                      className={`graph-node is-cause ${isSel ? 'is-selected' : isLit ? '' : 'is-dim'}`}
                      onClick={() => setSelected({ kind: 'cause', id: n.id })}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelected({ kind: 'cause', id: n.id }); } }}
                    >
                      <rect x={n.x} y={n.y} width={n.w} height={n.h} rx={6} />
                      <text x={n.x + 10} y={n.cy + 4} className="graph-node-label">
                        {n.label.length > 25 ? `${n.label.slice(0, 24)}…` : n.label}
                      </text>
                      <text x={n.x + n.w - 10} y={n.cy + 4} textAnchor="end" className="graph-node-count">{n.count}</text>
                    </g>
                  );
                })}

                {flow.pSolutions.map((n) => {
                  const isSel = selected?.kind === 'solution' && selected.id === n.id;
                  const isLit = !selected || flow.litSolutions.has(n.id);
                  return (
                    <g
                      key={n.id}
                      className={`graph-node is-sol ${isSel ? 'is-selected' : isLit ? '' : 'is-dim'}`}
                      onClick={() => setSelected({ kind: 'solution', id: n.id })}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelected({ kind: 'solution', id: n.id }); } }}
                    >
                      <rect x={n.x} y={n.y} width={n.w} height={n.h} rx={6} />
                      <text x={n.x + 10} y={n.cy + 4} className="graph-node-label">
                        {n.label.length > 25 ? `${n.label.slice(0, 24)}…` : n.label}
                      </text>
                      <text x={n.x + n.w - 10} y={n.cy + 4} textAnchor="end" className="graph-node-count">{n.count}</text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="graph-mobile-picker">
              <p className="rail-title">Select a root cause</p>
              <div className="graph-chip-grid">
                {rankedCauses.slice(0, 8).map((c) => (
                  <button
                    key={c.def.id}
                    type="button"
                    className="jobs-pill"
                    aria-pressed={selected?.kind === 'cause' && selected.id === c.def.id}
                    onClick={() => setSelected({ kind: 'cause', id: c.def.id })}
                  >
                    {c.def.label} ({c.depCount})
                  </button>
                ))}
              </div>
              <p className="rail-title" style={{ marginTop: 8 }}>Or a mitigation</p>
              <div className="graph-chip-grid">
                {rankedSolutions.slice(0, 6).map((s) => (
                  <button
                    key={s.def.id}
                    type="button"
                    className="jobs-pill"
                    aria-pressed={selected?.kind === 'solution' && selected.id === s.def.id}
                    onClick={() => setSelected({ kind: 'solution', id: s.def.id })}
                  >
                    {s.def.label} ({s.depCount})
                  </button>
                ))}
              </div>
            </div>
          </div>

          {inspector && (
            <aside className="graph-inspector stack-16" aria-live="polite">
              <div className="stack-8">
                <p className="eyebrow">{inspector.kindLabel}</p>
                <h2 className="h3">{inspector.title}</h2>
                <p className="small muted nums">{inspector.subtitle}</p>
                <p className="small">{inspector.description}</p>
              </div>

              <div className="graph-stat-strip">
                {inspector.stats.map(([k, v]) => (
                  <div key={k} className="graph-stat-cell">
                    <span className="small muted">{k}</span>
                    <strong className="nums">{v}</strong>
                  </div>
                ))}
              </div>

              {inspector.related.length > 0 && (
                <div className="stack-8">
                  <p className="rail-title">{inspector.relatedLabel}</p>
                  <div className="tag-list">
                    {inspector.related.map((rel) => (
                      <button
                        key={rel.id}
                        type="button"
                        className="tag"
                        onClick={() => setSelected({ kind: rel.kind, id: rel.id })}
                      >
                        {rel.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {inspector.templateSlug && (
                <div>
                  <a className="btn btn-sm" href={`/templates/${inspector.templateSlug}`}>
                    Open matching template
                  </a>
                </div>
              )}

              {inspector.evals.length > 0 && (
                <div className="stack-8">
                  <p className="rail-title">Extracted eval tests</p>
                  <ul className="graph-eval-list">
                    {inspector.evals.slice(0, 4).map((ev, i) => {
                      const key = `${selected?.id}:ev:${i}`;
                      return (
                        <li key={key} className="graph-eval-item">
                          <span className="small">{ev}</span>
                          <button
                            type="button"
                            className="icon-btn"
                            aria-label="Copy eval test"
                            onClick={() => copyText(key, ev)}
                          >
                            {copiedId === key ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              {inspector.stories.length > 0 && (
                <div className="stack-8">
                  <p className="rail-title">Supporting war stories</p>
                  <ul className="stack-8">
                    {inspector.stories.map((s) => (
                      <li key={s.id} className="graph-story-mini">
                        <a className="link small strong" href={`/stories/${s.id}`}>{s.title}</a>
                        <span className="small muted">{s.org} · {s.tier} · {s.workflow}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </aside>
          )}
        </div>
      )}

      {graph && tab === 'causes' && (
        <section className="stack-16" aria-label="Root cause explorer">
          <div className="jobs-quick-bar">
            <button type="button" className="jobs-pill" aria-pressed={crossOnly} onClick={() => setCrossOnly((v) => !v)}>
              Cross-industry (≥3 deployments, ≥2 industries)
            </button>
            <button type="button" className="jobs-pill" aria-pressed={phaseFilter === 'discovery-scoping'} onClick={() => setPhaseFilter((p) => (p === 'discovery-scoping' ? '' : 'discovery-scoping'))}>
              Catchable in Discovery
            </button>
            <button type="button" className="jobs-pill" aria-pressed={sevFilter === 'critical'} onClick={() => setSevFilter((s) => (s === 'critical' ? '' : 'critical'))}>
              Critical severity
            </button>
          </div>

          <ul className="graph-card-list">
            {rankedCauses.map((c, idx) => {
              const totalLinks = Math.max(1, c.reported + c.inferred);
              const repPct = Math.round((c.reported / totalLinks) * 100);
              return (
                <li key={c.def.id} className="graph-entity-card stack-12">
                  <div className="graph-entity-head">
                    <div className="stack-8">
                      <p className="small muted nums">#{idx + 1} · {c.def.category} · {c.depCount} deployments · {c.storyCount} stories</p>
                      <h3 className="h3">{c.def.label}</h3>
                      <p className="small muted">{c.def.description}</p>
                    </div>
                    <button type="button" className="btn btn-sm" onClick={() => { setSelected({ kind: 'cause', id: c.def.id }); setTab('graph'); }}>
                      Trace in graph
                    </button>
                  </div>

                  <div className="graph-prov-row small muted nums">
                    <span>Provenance: <strong>{c.reported}</strong> reported ({repPct}%) · <strong>{c.inferred}</strong> inferred</span>
                    <span>{c.strong} T1–T2 · {c.industries.length} industries</span>
                  </div>
                  <div className="graph-ratio-bar" aria-hidden="true">
                    <span className="graph-ratio-fill" style={{ width: `${repPct}%` }} />
                  </div>

                  <div className="tag-list">
                    {c.def.top_solutions.slice(0, 3).map((sid) => (
                      <button key={sid} type="button" className="tag" onClick={() => { setSelected({ kind: 'solution', id: sid }); setTab('solutions'); }}>
                        Fix: {spMap.get(sid)?.label ?? sid}
                      </button>
                    ))}
                  </div>

                  {c.stories.length > 0 && (
                    <details className="graph-expand">
                      <summary className="btn-text small">View {c.stories.length} stories &amp; eval tests</summary>
                      <div className="stack-12" style={{ marginTop: 10 }}>
                        {c.evals.length > 0 && (
                          <ul className="graph-eval-list">
                            {c.evals.slice(0, 3).map((ev, i) => (
                              <li key={i} className="graph-eval-item"><span className="small">{ev}</span></li>
                            ))}
                          </ul>
                        )}
                        <ul className="stack-8">
                          {c.stories.slice(0, 6).map((s) => (
                            <li key={s.id} className="small">
                              <a className="link strong" href={`/stories/${s.id}`}>{s.title}</a>
                              <span className="muted"> — {s.org} ({s.tier})</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </details>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {graph && tab === 'solutions' && (
        <section className="stack-16" aria-label="Solution pattern explorer">
          <div className="jobs-quick-bar">
            {(['', 'process', 'deterministic', 'bounded-ai', 'architecture'] as const).map((lv) => (
              <button key={lv || 'all'} type="button" className="jobs-pill" aria-pressed={levelFilter === lv} onClick={() => setLevelFilter(lv)}>
                {lv ? LEVEL_LABELS[lv] : 'All levels'}
              </button>
            ))}
          </div>

          <ul className="graph-card-list">
            {rankedSolutions.map((s, idx) => {
              const totalLinks = Math.max(1, s.implemented + s.suggested);
              const impPct = Math.round((s.implemented / totalLinks) * 100);
              return (
                <li key={s.def.id} className="graph-entity-card stack-12">
                  <div className="graph-entity-head">
                    <div className="stack-8">
                      <p className="small muted nums">#{idx + 1} · {LEVEL_LABELS[s.def.level] ?? s.def.level} · {s.depCount} deployments · {s.storyCount} stories</p>
                      <h3 className="h3">{s.def.label}</h3>
                      <p className="small muted">{s.def.description}</p>
                    </div>
                    <div className="template-row-actions">
                      {s.def.related_template_slug && (
                        <a className="btn btn-sm" href={`/templates/${s.def.related_template_slug}`}>Template</a>
                      )}
                      <button type="button" className="btn btn-sm" onClick={() => { setSelected({ kind: 'solution', id: s.def.id }); setTab('graph'); }}>
                        Trace in graph
                      </button>
                    </div>
                  </div>

                  <div className="graph-prov-row small muted nums">
                    <span>Status: <strong>{s.implemented}</strong> implemented ({impPct}%) · <strong>{s.suggested}</strong> suggested</span>
                    <span>{s.strong} T1–T2 · {s.industries.length} industries</span>
                  </div>
                  <div className="graph-ratio-bar" aria-hidden="true">
                    <span className="graph-ratio-fill" style={{ width: `${impPct}%` }} />
                  </div>

                  {s.stories.length > 0 && (
                    <details className="graph-expand">
                      <summary className="btn-text small">View {s.stories.length} stories &amp; eval tests</summary>
                      <div className="stack-12" style={{ marginTop: 10 }}>
                        {s.evals.length > 0 && (
                          <ul className="graph-eval-list">
                            {s.evals.slice(0, 3).map((ev, i) => (
                              <li key={i} className="graph-eval-item"><span className="small">{ev}</span></li>
                            ))}
                          </ul>
                        )}
                        <ul className="stack-8">
                          {s.stories.slice(0, 6).map((st) => (
                            <li key={st.id} className="small">
                              <a className="link strong" href={`/stories/${st.id}`}>{st.title}</a>
                              <span className="muted"> — {st.org} ({st.tier})</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </details>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </div>
  );
}
