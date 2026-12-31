import { ArrowRight, Check, ChevronDown, ChevronUp, ExternalLink, Link2, Search, SlidersHorizontal, X } from 'lucide-react';
import { Fragment, useEffect, useMemo, useState, type FormEvent } from 'react';
import type { FdeJob, FeaturedFdeJob, JobsFeed } from '../../lib/jobs';
import { trackEvent } from '../../lib/analytics';
import { formatDate } from '../../lib/text';

export interface JobsBoardProps {
  feed: JobsFeed;
  featuredJobs?: FeaturedFdeJob[];
  softwareSlugs?: string[];
  sectorLabels?: Record<string, string>;
  platformLabels?: Record<string, string>;
}

type SortKey = 'newest' | 'pay' | 'company';
const PAGE_SIZE = 30;
const FACET_THRESHOLD = 0.2;

const ATS_LABELS: Record<string, string> = {
  ashby: 'Ashby',
  greenhouse: 'Greenhouse',
  lever: 'Lever',
  workday: 'Workday',
  smartrecruiters: 'SmartRecruiters',
  workable: 'Workable',
  rippling: 'Rippling',
  bamboohr: 'BambooHR',
  gem: 'Gem',
  icims: 'iCIMS',
  teamtailor: 'Teamtailor',
  pinpoint: 'Pinpoint',
  breezy: 'Breezy',
  direct: 'Career site',
  linkedin: 'LinkedIn',
  indeed: 'Indeed',
  glassdoor: 'Glassdoor',
  wellfound: 'Wellfound',
  remoteok: 'Remote OK',
};

const COUNTRY_NAMES: Record<string, string> = {
  US: 'United States',
  GB: 'United Kingdom',
  CA: 'Canada',
  DE: 'Germany',
  FR: 'France',
  NL: 'Netherlands',
  ES: 'Spain',
  IT: 'Italy',
  IE: 'Ireland',
  CH: 'Switzerland',
  SE: 'Sweden',
  NO: 'Norway',
  DK: 'Denmark',
  PL: 'Poland',
  AU: 'Australia',
  SG: 'Singapore',
  IN: 'India',
  JP: 'Japan',
  IL: 'Israel',
  BR: 'Brazil',
  MX: 'Mexico',
  AT: 'Austria',
  BE: 'Belgium',
  PT: 'Portugal',
  FI: 'Finland',
  AE: 'UAE',
};

const SENIORITY_ORDER = ['Junior', 'Mid', 'Senior', 'Staff/Principal', 'Lead/Manager'] as const;

function atsLabel(ats: string): string {
  return ATS_LABELS[ats] ?? (ats ? ats[0]!.toUpperCase() + ats.slice(1) : 'Career site');
}

function sourceBadge(job: FdeJob): string {
  const label = atsLabel(job.ats);
  return job.direct_ats ? `Direct · ${label}` : label;
}

function companyInitials(company: string): string {
  const clean = company.replace(/^[^a-zA-Z0-9]+/, '').trim();
  if (!clean) return '?';
  const words = clean.split(/[\s\-_/]+/).filter(Boolean);
  if (words.length >= 2) {
    return (words[0]![0]! + words[1]![0]!).toUpperCase();
  }
  const letters = words[0]!.replace(/[^a-zA-Z0-9]/g, '');
  return letters.slice(0, 2).toUpperCase() || '?';
}

function compactSalary(display: string): string {
  return display
    .replace(/\s+(?:a|per)\s+year\b/gi, '/yr')
    .replace(/\s+(?:an|per)\s+hour\b/gi, '/hr')
    .replace(/\s+(?:a|per)\s+month\b/gi, '/mo');
}

function daysAgo(isoDate: string): string {
  if (!isoDate) return '';
  const posted = new Date(`${isoDate}T00:00:00Z`).getTime();
  if (Number.isNaN(posted)) return '';
  const now = new Date();
  const todayUtc = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const diff = Math.floor((todayUtc - posted) / 86_400_000);
  if (diff <= 0) return 'Today';
  if (diff === 1) return '1d ago';
  if (diff < 31) return `${diff}d ago`;
  return formatDate(isoDate);
}

function humanizeSlug(slug: string, lookup: Record<string, string>): string {
  return lookup[slug] ?? slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

export default function JobsBoard({
  feed,
  featuredJobs = [],
  softwareSlugs = [],
  sectorLabels = {},
  platformLabels = {},
}: JobsBoardProps) {
  const [query, setQuery] = useState('');
  const [mode, setMode] = useState('');
  const [level, setLevel] = useState('');
  const [stack, setStack] = useState('');
  const [sector, setSector] = useState('');
  const [country, setCountry] = useState('');
  const [days, setDays] = useState(30);
  const [payOnly, setPayOnly] = useState(false);
  const [directOnly, setDirectOnly] = useState(false);
  const [sort, setSort] = useState<SortKey>('newest');
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [openJobId, setOpenJobId] = useState('');
  const [copied, setCopied] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [alertEmail, setAlertEmail] = useState('');
  const [alertWebsite, setAlertWebsite] = useState('');
  const [alertStatus, setAlertStatus] = useState<'idle' | 'submitting' | 'done' | 'error'>('idle');
  const [alertMessage, setAlertMessage] = useState('');

  const softwareSlugSet = useMemo(() => new Set(softwareSlugs), [softwareSlugs]);

  // Separate sponsored placements so they never enter sorting, filtering, or result counts.
  const editorialJobs = useMemo(() => feed.jobs, [feed.jobs]);

  // Compute facet visibility strictly from >=20% coverage thresholds.
  const facetCoverage = useMemo(() => {
    const total = Math.max(1, editorialJobs.length);
    const seniorityWithVal = editorialJobs.filter((j) => j.seniority && j.seniority !== 'Unspecified').length;
    const stackWithVal = editorialJobs.filter((j) => (j.platforms?.length ?? 0) > 0 || (j.skills?.length ?? 0) > 0).length;
    const sectorWithVal = editorialJobs.filter((j) => Boolean(j.sector)).length;
    return {
      showSeniority: seniorityWithVal / total >= FACET_THRESHOLD,
      showStack: stackWithVal / total >= FACET_THRESHOLD,
      showSector: sectorWithVal / total >= FACET_THRESHOLD,
    };
  }, [editorialJobs]);

  const seniorities = useMemo(() => {
    const counts = new Map<string, number>();
    for (const j of editorialJobs) {
      if (j.seniority && j.seniority !== 'Unspecified') {
        counts.set(j.seniority, (counts.get(j.seniority) ?? 0) + 1);
      }
    }
    return SENIORITY_ORDER
      .filter((lvl) => (counts.get(lvl) ?? 0) > 0)
      .map((lvl) => [lvl, counts.get(lvl) ?? 0] as const);
  }, [editorialJobs]);

  const stackOptions = useMemo(() => {
    const counts = new Map<string, { label: string; count: number }>();
    for (const j of editorialJobs) {
      for (const p of j.platforms ?? []) {
        const prev = counts.get(p);
        counts.set(p, { label: humanizeSlug(p, platformLabels), count: (prev?.count ?? 0) + 1 });
      }
      for (const sk of j.skills ?? []) {
        const key = sk.toLowerCase();
        if (counts.has(key)) continue;
        const prev = counts.get(key);
        counts.set(key, { label: sk, count: (prev?.count ?? 0) + 1 });
      }
    }
    return [...counts.entries()]
      .sort((a, b) => b[1].count - a[1].count || a[1].label.localeCompare(b[1].label))
      .slice(0, 24);
  }, [editorialJobs, platformLabels]);

  const sectors = useMemo(() => {
    const counts = new Map<string, number>();
    for (const j of editorialJobs) {
      if (j.sector) counts.set(j.sector, (counts.get(j.sector) ?? 0) + 1);
    }
    return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }, [editorialJobs]);

  const countries = useMemo(() => {
    const counts = new Map<string, number>();
    for (const j of editorialJobs) {
      if (j.country) counts.set(j.country, (counts.get(j.country) ?? 0) + 1);
    }
    return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }, [editorialJobs]);

  // Hydrate filters from URL once on client mount.
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const q = p.get('q') ?? '';
    const m = p.get('mode') ?? '';
    const lv = p.get('level') ?? '';
    const st = p.get('stack') ?? '';
    const sec = p.get('sector') ?? '';
    const c = (p.get('country') ?? '').toUpperCase();
    const d = Number(p.get('days') ?? '30');
    const pay = p.get('pay') === '1';
    const dir = p.get('direct') === '1';
    const s = p.get('sort');
    const jid = p.get('job') ?? '';
    if (q) setQuery(q);
    if (['Remote', 'Hybrid', 'On-site'].includes(m)) setMode(m);
    if ((SENIORITY_ORDER as readonly string[]).includes(lv)) setLevel(lv);
    if (st) setStack(st.toLowerCase());
    if (sec) setSector(sec);
    if (/^[A-Z]{2}$/.test(c)) setCountry(c);
    if ([7, 14, 30].includes(d)) setDays(d);
    if (pay) setPayOnly(true);
    if (dir) setDirectOnly(true);
    if (s === 'pay' || s === 'company' || s === 'newest') setSort(s);
    if (jid) setOpenJobId(jid);
  }, []);

  // Keep shareable URL query parameters aligned with active filters.
  useEffect(() => {
    const p = new URLSearchParams();
    if (query.trim()) p.set('q', query.trim());
    if (mode) p.set('mode', mode);
    if (level) p.set('level', level);
    if (stack) p.set('stack', stack);
    if (sector) p.set('sector', sector);
    if (country) p.set('country', country);
    if (days !== 30) p.set('days', String(days));
    if (payOnly) p.set('pay', '1');
    if (directOnly) p.set('direct', '1');
    if (sort !== 'newest') p.set('sort', sort);
    if (openJobId) p.set('job', openJobId);
    const qs = p.toString();
    const next = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
    if (next !== `${window.location.pathname}${window.location.search}`) {
      window.history.replaceState(null, '', next);
    }
  }, [query, mode, level, stack, sector, country, days, payOnly, directOnly, sort, openJobId]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const stackLow = stack.trim().toLowerCase();
    const cutoffMs = (() => {
      const now = new Date();
      return Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()) - days * 86_400_000;
    })();
    const out = editorialJobs.filter((j) => {
      if (mode && j.work_mode !== mode) return false;
      if (level && j.seniority !== level) return false;
      if (sector && j.sector !== sector) return false;
      if (country && j.country !== country) return false;
      if (payOnly && !j.salary_display) return false;
      if (directOnly && !j.direct_ats) return false;
      if (stackLow) {
        const hasPlat = (j.platforms ?? []).some((pl) => pl.toLowerCase() === stackLow);
        const hasSkill = (j.skills ?? []).some((sk) => sk.toLowerCase() === stackLow);
        if (!hasPlat && !hasSkill) return false;
      }
      if (days < 30 && j.posted_at) {
        const ms = new Date(`${j.posted_at}T00:00:00Z`).getTime();
        if (!Number.isNaN(ms) && ms < cutoffMs) return false;
      }
      if (q) {
        const hay = [
          j.title,
          j.company,
          j.location,
          j.sector ? humanizeSlug(j.sector, sectorLabels) : '',
          j.summary ?? '',
          j.ats,
          ...(j.skills ?? []),
          ...(j.platforms ?? []).map((p) => humanizeSlug(p, platformLabels)),
        ].join(' ').toLowerCase();
        if (!q.split(/\s+/).every((tok) => hay.includes(tok))) return false;
      }
      return true;
    });
    if (sort === 'pay') {
      out.sort((a, b) => (b.salary_max ?? b.salary_min ?? -1) - (a.salary_max ?? a.salary_min ?? -1) || (b.posted_at || '').localeCompare(a.posted_at || ''));
    } else if (sort === 'company') {
      out.sort((a, b) => a.company.localeCompare(b.company) || a.title.localeCompare(b.title));
    } else {
      out.sort(
        (a, b) =>
          (a.direct_ats === b.direct_ats ? 0 : a.direct_ats ? -1 : 1) ||
          (b.posted_at || '').localeCompare(a.posted_at || '') ||
          ((b.salary_max ?? -1) > 0 ? 1 : 0) - ((a.salary_max ?? -1) > 0 ? 1 : 0) ||
          a.company.localeCompare(b.company),
      );
    }
    return out;
  }, [editorialJobs, query, mode, level, stack, sector, country, days, payOnly, directOnly, sort, sectorLabels, platformLabels]);

  const hasFilters = Boolean(
    query.trim() || mode || level || stack || sector || country || days !== 30 || payOnly || directOnly || sort !== 'newest',
  );
  const activeDropdownCount =
    (mode && mode !== 'Remote' ? 1 : 0) +
    (level ? 1 : 0) +
    (stack ? 1 : 0) +
    (sector ? 1 : 0) +
    (country ? 1 : 0) +
    (days !== 30 ? 1 : 0) +
    (sort !== 'newest' ? 1 : 0);
  const shown = filtered.slice(0, visible);
  const remaining = Math.max(0, filtered.length - shown.length);

  function resetAll() {
    setQuery('');
    setMode('');
    setLevel('');
    setStack('');
    setSector('');
    setCountry('');
    setDays(30);
    setPayOnly(false);
    setDirectOnly(false);
    setSort('newest');
    setVisible(PAGE_SIZE);
  }

  function filterByTerm(term: string) {
    const low = term.toLowerCase();
    setStack((prev) => (prev === low ? '' : low));
    setVisible(PAGE_SIZE);
  }

  const activeFilterParts = [
    mode,
    level,
    stack ? humanizeSlug(stack, platformLabels) : '',
    sector ? humanizeSlug(sector, sectorLabels) : '',
    country ? (COUNTRY_NAMES[country] ?? country) : '',
    payOnly ? 'Pay listed' : '',
    directOnly ? 'Direct ATS' : '',
    query.trim() ? `"${query.trim()}"` : '',
  ].filter(Boolean);
  const jobFilterLabel = activeFilterParts.join(' · ');

  async function onAlertSubmit(e: FormEvent) {
    e.preventDefault();
    const cleaned = alertEmail.trim();
    if (!cleaned || alertStatus === 'submitting') return;
    setAlertStatus('submitting');
    setAlertMessage('Saving alert…');
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          email: cleaned,
          website: alertWebsite,
          offer: 'job-alerts',
          lists: ['fde-jobs', 'starter-kit'],
          source: 'fdestories:jobs-inline',
          payload: jobFilterLabel ? { jobFilterLabel } : undefined,
        }),
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean; message?: string } | null;
      if (!res.ok) {
        setAlertStatus('error');
        setAlertMessage(data?.message || 'Could not save alert right now. Please try again.');
        return;
      }
      setAlertStatus('done');
      setAlertEmail('');
      trackEvent('email_signup', { offer: 'job-alerts', context: 'jobs-inline' });
      setAlertMessage(data?.message || 'Alert active. Check your inbox for confirmation.');
    } catch {
      setAlertStatus('error');
      setAlertMessage('Network error. Please try again shortly.');
    }
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section className="jobs-board" aria-label="Open forward-deployed engineer roles">
      <div className="jobs-controls">
        <div className="jobs-search-row">
          <div className="jobs-search-wrap">
            <Search aria-hidden="true" className="jobs-search-icon" />
            <input
              type="search"
              className="input jobs-search-input"
              value={query}
              onChange={(e) => { setQuery(e.target.value); setVisible(PAGE_SIZE); }}
              placeholder="Search role, company, stack, or city"
              aria-label="Search FDE job postings"
            />
            {query && (
              <button type="button" className="jobs-search-clear" onClick={() => setQuery('')} aria-label="Clear search">
                <X aria-hidden="true" />
              </button>
            )}
          </div>

          <select
            className="select jobs-sort-desktop"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            aria-label="Sort roles"
          >
            <option value="newest">Newest first</option>
            <option value="pay">Highest listed pay</option>
            <option value="company">Company A–Z</option>
          </select>
        </div>

        <div className="jobs-quick-bar">
          <button
            type="button"
            className="jobs-pill"
            aria-pressed={mode === 'Remote'}
            onClick={() => { setMode((m) => (m === 'Remote' ? '' : 'Remote')); setVisible(PAGE_SIZE); }}
          >
            Remote
          </button>
          <button
            type="button"
            className="jobs-pill"
            aria-pressed={payOnly}
            onClick={() => { setPayOnly((v) => !v); setVisible(PAGE_SIZE); }}
          >
            Pay listed
          </button>
          <button
            type="button"
            className="jobs-pill"
            aria-pressed={directOnly}
            onClick={() => { setDirectOnly((v) => !v); setVisible(PAGE_SIZE); }}
          >
            Direct ATS
          </button>
          {facetCoverage.showSeniority && seniorities.map(([lvl]) => (
            <button
              key={lvl}
              type="button"
              className="jobs-pill jobs-level-pill"
              aria-pressed={level === lvl}
              onClick={() => { setLevel((prev) => (prev === lvl ? '' : lvl)); setVisible(PAGE_SIZE); }}
            >
              {lvl}
            </button>
          ))}
          <button
            type="button"
            className="jobs-pill jobs-filters-toggle"
            aria-expanded={filtersOpen}
            aria-controls="jobs-filter-panel"
            onClick={() => setFiltersOpen((v) => !v)}
          >
            <SlidersHorizontal aria-hidden="true" />
            <span>Filters{activeDropdownCount > 0 ? ` (${activeDropdownCount})` : ''}</span>
          </button>
          {hasFilters && (
            <button type="button" className="btn-text small jobs-reset-btn" onClick={resetAll}>Reset</button>
          )}
        </div>

        <div id="jobs-filter-panel" className="jobs-filter-panel" data-open={filtersOpen ? 'true' : 'false'}>
          <select className="select" value={mode} onChange={(e) => { setMode(e.target.value); setVisible(PAGE_SIZE); }} aria-label="Work mode">
            <option value="">All work modes</option>
            <option value="Remote">Remote</option>
            <option value="Hybrid">Hybrid</option>
            <option value="On-site">On-site</option>
          </select>

          {facetCoverage.showSeniority && (
            <select className="select" value={level} onChange={(e) => { setLevel(e.target.value); setVisible(PAGE_SIZE); }} aria-label="Seniority">
              <option value="">All levels</option>
              {seniorities.map(([lvl, count]) => (
                <option key={lvl} value={lvl}>{lvl} ({count})</option>
              ))}
            </select>
          )}

          {facetCoverage.showStack && (
            <select className="select" value={stack} onChange={(e) => { setStack(e.target.value); setVisible(PAGE_SIZE); }} aria-label="Stack or platform">
              <option value="">All stacks</option>
              {stackOptions.map(([key, info]) => (
                <option key={key} value={key}>{info.label} ({info.count})</option>
              ))}
            </select>
          )}

          {facetCoverage.showSector && (
            <select className="select" value={sector} onChange={(e) => { setSector(e.target.value); setVisible(PAGE_SIZE); }} aria-label="Industry sector">
              <option value="">All sectors</option>
              {sectors.map(([slug, count]) => (
                <option key={slug} value={slug}>{humanizeSlug(slug, sectorLabels)} ({count})</option>
              ))}
            </select>
          )}

          <select className="select" value={country} onChange={(e) => { setCountry(e.target.value); setVisible(PAGE_SIZE); }} aria-label="Country">
            <option value="">All countries</option>
            {countries.map(([code, count]) => (
              <option key={code} value={code}>
                {COUNTRY_NAMES[code] ?? code} ({count})
              </option>
            ))}
          </select>

          <select className="select" value={String(days)} onChange={(e) => { setDays(Number(e.target.value)); setVisible(PAGE_SIZE); }} aria-label="Posted window">
            <option value="30">Last 30 days</option>
            <option value="14">Last 14 days</option>
            <option value="7">Last 7 days</option>
          </select>

          <select className="select jobs-sort-mobile" value={sort} onChange={(e) => setSort(e.target.value as SortKey)} aria-label="Sort roles mobile">
            <option value="newest">Newest first</option>
            <option value="pay">Highest listed pay</option>
            <option value="company">Company A–Z</option>
          </select>
        </div>
      </div>

      {featuredJobs.length > 0 && (
        <section className="jobs-sponsored-section" aria-label="Sponsored roles">
          <ul className="job-list">
            {featuredJobs.map((sjob) => (
              <li key={sjob.id} className="job-row job-row-sponsored">
                <div className="job-tile" aria-hidden="true">{companyInitials(sjob.company)}</div>
                <div className="job-main">
                  <div className="job-title-line">
                    <span className="job-sponsored-tag">SPONSORED</span>
                    <h3 className="job-row-title">
                      <a href={sjob.apply_url} target="_blank" rel="sponsored noopener">
                        {sjob.title}
                      </a>
                    </h3>
                  </div>
                  <p className="job-meta-line">
                    <span className="strong">{sjob.company}</span>
                    {sjob.location && <span> · {sjob.location}</span>}
                    {sjob.work_mode && sjob.work_mode !== 'Unspecified' && <span> · {sjob.work_mode}</span>}
                    {sjob.salary_display && <span className="job-pay-inline"> · {compactSalary(sjob.salary_display)}</span>}
                  </p>
                  {sjob.summary && <p className="job-summary">{sjob.summary}</p>}
                </div>
                <div className="job-actions-col">
                  <a
                    className="btn btn-sm job-apply-btn"
                    href={sjob.apply_url}
                    target="_blank"
                    rel="sponsored noopener"
                  >
                    Apply <ExternalLink aria-hidden="true" />
                  </a>
                </div>
              </li>
            ))}
          </ul>
          <p className="jobs-sponsored-note small muted">
            Paid placement. Sponsorship never changes ranking, verification checks, or editorial story matches below.
          </p>
        </section>
      )}

      <div className="jobs-summary-bar">
        <p className="small muted">
          <strong>{filtered.length.toLocaleString('en-US')}</strong> {filtered.length === 1 ? 'role' : 'roles'}
          {hasFilters && editorialJobs.length !== filtered.length && ` of ${editorialJobs.length.toLocaleString('en-US')}`}
          {activeFilterParts.length > 0 && ` · ${activeFilterParts.join(' · ')}`}
        </p>
        <button type="button" className="btn-text small jobs-copy-btn" onClick={copyLink}>
          {copied ? <Check aria-hidden="true" /> : <Link2 aria-hidden="true" />}
          <span>{copied ? 'Link copied' : 'Copy link to this view'}</span>
        </button>
      </div>

      {shown.length === 0 ? (
        <div className="jobs-empty panel stack-12">
          <p className="h3">No matching roles right now.</p>
          <p className="small muted">Try widening the date window or clearing one of your active filters.</p>
          {hasFilters && (
            <div>
              <button type="button" className="btn btn-sm" onClick={resetAll}>Reset filters</button>
            </div>
          )}
        </div>
      ) : (
        <ul className="job-list">
          {shown.map((job, idx) => {
            const isOpen = openJobId === job.id;
            const plats = job.platforms ?? [];
            const skills = job.skills ?? [];
            const allPills = [
              ...plats.map((p) => ({ key: p, label: humanizeSlug(p, platformLabels), isPlatform: true })),
              ...skills
                .filter((sk) => !plats.includes(sk.toLowerCase()))
                .map((sk) => ({ key: sk.toLowerCase(), label: sk, isPlatform: false })),
            ];
            const visiblePills = allPills.slice(0, 5);
            const overflowPills = Math.max(0, allPills.length - visiblePills.length);
            const topStory = job.matched_stories?.[0];
            const verifiedLive = Boolean(job.direct_ats && job.verified_ats_at);

            return (
              <Fragment key={job.id}>
                <li className={isOpen ? 'job-row is-expanded' : 'job-row'}>
                  <div className="job-tile" aria-hidden="true">{companyInitials(job.company)}</div>

                  <div className="job-main">
                    <div className="job-mobile-status">
                      {verifiedLive && <span className="job-verified-badge">VERIFIED OPEN</span>}
                      {job.posted_at && <span className="job-age muted nums">{daysAgo(job.posted_at)}</span>}
                    </div>

                    <div className="job-title-line">
                      <h3 className="job-row-title">
                        <a
                          href={job.apply_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => trackEvent('job_apply_click', { company: job.company.slice(0, 60), direct_ats: job.direct_ats })}
                        >
                          {job.title}
                        </a>
                      </h3>
                      {job.seniority && job.seniority !== 'Unspecified' && (
                        <span className="job-level-badge">{job.seniority}</span>
                      )}
                    </div>

                    <p className="job-meta-line">
                      <span className="strong">{job.company}</span>
                      {job.location && <span> · {job.location}</span>}
                      {job.work_mode !== 'Unspecified' && <span> · {job.work_mode}</span>}
                      {job.sector && <span> · {humanizeSlug(job.sector, sectorLabels)}</span>}
                      {job.salary_display && (
                        <span className="job-pay-inline"> · {compactSalary(job.salary_display)}</span>
                      )}
                    </p>

                    {job.summary && <p className="job-summary">{job.summary}</p>}

                    {visiblePills.length > 0 && (
                      <div className="job-pills-row">
                        {visiblePills.map((pill) => (
                          <button
                            key={pill.key}
                            type="button"
                            className="job-stack-pill"
                            aria-pressed={stack === pill.key}
                            onClick={() => filterByTerm(pill.key)}
                          >
                            {pill.label}
                          </button>
                        ))}
                        {overflowPills > 0 && (
                          <span className="job-stack-overflow">+{overflowPills}</span>
                        )}
                      </div>
                    )}

                    <div className="job-prep-line">
                      <span className="job-prep-label">PREP</span>
                      {topStory ? (
                        <a className="job-prep-story link" href={`/stories/${topStory.id}`}>
                          <span className="job-prep-title">{topStory.title}</span>
                          {topStory.tier > 0 && <span className="job-prep-tier">T{topStory.tier}</span>}
                          <ArrowRight aria-hidden="true" />
                        </a>
                      ) : (
                        <a className="job-prep-story link" href="/training#drills">
                          <span>Practice 10 FDE failure drills</span>
                          <ArrowRight aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="job-actions-col">
                    <div className="job-desktop-status">
                      {verifiedLive ? (
                        <span className="job-verified-badge">VERIFIED OPEN</span>
                      ) : (
                        <span className={job.direct_ats ? 'tag job-source-direct' : 'tag job-source-tag'}>
                          {sourceBadge(job)}
                        </span>
                      )}
                      {job.posted_at && <span className="job-age muted nums">{daysAgo(job.posted_at)}</span>}
                    </div>

                    <a
                      className="btn btn-solid btn-sm job-apply-btn"
                      href={job.apply_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Apply for ${job.title} at ${job.company}`}
                      onClick={() => trackEvent('job_apply_click', { company: job.company.slice(0, 60), direct_ats: job.direct_ats })}
                    >
                      Apply on {atsLabel(job.ats)} <ExternalLink aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      className="btn-text job-details-toggle"
                      aria-expanded={isOpen}
                      aria-controls={`job-drawer-${job.id}`}
                      onClick={() => setOpenJobId((prev) => (prev === job.id ? '' : job.id))}
                    >
                      <span>{isOpen ? 'Hide details' : 'Details'}</span>
                      {isOpen ? <ChevronUp aria-hidden="true" /> : <ChevronDown aria-hidden="true" />}
                    </button>
                  </div>

                  {isOpen && (
                    <div id={`job-drawer-${job.id}`} className="job-drawer" role="region" aria-label={`Details for ${job.title} at ${job.company}`}>
                      {job.summary && <p className="job-drawer-summary">{job.summary}</p>}

                      {allPills.length > 0 && (
                        <div className="job-drawer-block">
                          <p className="rail-title">Stack &amp; skills</p>
                          <div className="job-pills-row">
                            {allPills.map((pill) =>
                              pill.isPlatform && softwareSlugSet.has(pill.key) ? (
                                <a key={pill.key} className="job-stack-pill job-stack-link" href={`/software/${pill.key}`}>
                                  {pill.label}
                                </a>
                              ) : (
                                <button
                                  key={pill.key}
                                  type="button"
                                  className="job-stack-pill"
                                  onClick={() => filterByTerm(pill.key)}
                                >
                                  {pill.label}
                                </button>
                              ),
                            )}
                          </div>
                        </div>
                      )}

                      <div className="job-drawer-block">
                        <p className="rail-title">Relevant field postmortems</p>
                        {(job.matched_stories?.length ?? 0) > 0 ? (
                          <ul className="job-drawer-stories">
                            {job.matched_stories!.map((ms) => (
                              <li key={ms.id}>
                                <a className="link strong" href={`/stories/${ms.id}`}>{ms.title}</a>
                                <span className="small muted">
                                  {ms.tier > 0 ? ` · T${ms.tier}` : ''} · {ms.reason}
                                </span>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="small muted">No stack-specific postmortem matched yet. Start with the 10 failure drills below.</p>
                        )}
                        <a className="link small job-drawer-drill" href="/training#drills">
                          Practice failure drills before your interview <ArrowRight aria-hidden="true" />
                        </a>
                      </div>

                      <div className="job-drawer-foot">
                        <p className="small muted">
                          Source: {sourceBadge(job)}
                          {job.verified_ats_at && ` · Confirmed live ${job.verified_ats_at}`}
                          {job.employment_type && job.employment_type !== 'Unspecified' && ` · ${job.employment_type}`}
                        </p>
                        <a
                          className="btn btn-sm job-apply-secondary"
                          href={job.apply_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => trackEvent('job_apply_click', { company: job.company.slice(0, 60), direct_ats: job.direct_ats })}
                        >
                          Open posting <ExternalLink aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  )}
                </li>

                {idx === 2 && shown.length >= 3 && (
                  <li key="job-alert-inline" className="job-alert-card">
                    <div className="job-alert-copy">
                      <p className="small strong">
                        {jobFilterLabel ? `Get fresh ${jobFilterLabel} FDE roles weekly` : 'Get fresh FDE roles weekly'}
                      </p>
                      <p className="small muted">Pulled from employer ATS boards and direct career pages—recruiting agencies filtered out.</p>
                    </div>
                    {alertStatus === 'done' ? (
                      <p className="small" role="status" aria-live="polite">{alertMessage}</p>
                    ) : (
                      <form className="job-alert-form" onSubmit={onAlertSubmit}>
                        <label className="sr-only" htmlFor="jobs-inline-email">Email address for weekly FDE job alerts</label>
                        <input
                          id="jobs-inline-email"
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          className="input"
                          value={alertEmail}
                          onChange={(e) => setAlertEmail(e.target.value)}
                          placeholder="you@company.com"
                        />
                        <input
                          type="text"
                          name="website"
                          tabIndex={-1}
                          autoComplete="off"
                          className="sr-only"
                          aria-hidden="true"
                          value={alertWebsite}
                          onChange={(e) => setAlertWebsite(e.target.value)}
                        />
                        <button type="submit" className="btn btn-solid btn-sm" disabled={alertStatus === 'submitting'}>
                          {alertStatus === 'submitting' ? 'Saving…' : 'Alert me'}
                        </button>
                        {alertStatus === 'error' && alertMessage && (
                          <p className="small muted job-alert-msg" role="status" aria-live="polite">{alertMessage}</p>
                        )}
                      </form>
                    )}
                  </li>
                )}

                {idx === 11 && shown.length >= 12 && (
                  <li key="employer-inline-cta" className="job-employer-row">
                    <span className="job-employer-badge">FOR EMPLOYERS</span>
                    <span className="job-employer-text">
                      Hiring FDEs? Feature a 30-day sponsored slot or request a stack-matched scenario assessment.
                    </span>
                    <a className="btn btn-sm" href="/hire">
                      Employer options <ArrowRight aria-hidden="true" />
                    </a>
                  </li>
                )}
              </Fragment>
            );
          })}
        </ul>
      )}

      {remaining > 0 && (
        <div className="jobs-more">
          <button type="button" className="btn" onClick={() => setVisible((v) => v + PAGE_SIZE)}>
            Show more ({remaining} remaining)
          </button>
        </div>
      )}
    </section>
  );
}
