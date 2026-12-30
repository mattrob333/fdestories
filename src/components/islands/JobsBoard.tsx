import { Check, ExternalLink, Link2, Search, SlidersHorizontal, X } from 'lucide-react';
import { Fragment, useEffect, useMemo, useState, type FormEvent } from 'react';
import type { FdeJob, JobsFeed } from '../../lib/jobs';
import { trackEvent } from '../../lib/analytics';
import { formatDate } from '../../lib/text';

export interface JobsBoardProps {
  feed: JobsFeed;
}

type SortKey = 'newest' | 'pay' | 'company';
const PAGE_SIZE = 30;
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

function sourceBadge(job: FdeJob): string {
  const label = ATS_LABELS[job.ats] ?? (job.ats ? job.ats[0]!.toUpperCase() + job.ats.slice(1) : 'Web');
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

export default function JobsBoard({ feed }: JobsBoardProps) {
  const [query, setQuery] = useState('');
  const [mode, setMode] = useState('');
  const [country, setCountry] = useState('');
  const [days, setDays] = useState(30);
  const [payOnly, setPayOnly] = useState(false);
  const [directOnly, setDirectOnly] = useState(false);
  const [sort, setSort] = useState<SortKey>('newest');
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [copied, setCopied] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [alertEmail, setAlertEmail] = useState('');
  const [alertWebsite, setAlertWebsite] = useState('');
  const [alertStatus, setAlertStatus] = useState<'idle' | 'submitting' | 'done' | 'error'>('idle');
  const [alertMessage, setAlertMessage] = useState('');

  // Hydrate filters from URL once on client mount.
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const q = p.get('q') ?? '';
    const m = p.get('mode') ?? '';
    const c = (p.get('country') ?? '').toUpperCase();
    const d = Number(p.get('days') ?? '30');
    const pay = p.get('pay') === '1';
    const dir = p.get('direct') === '1';
    const s = p.get('sort');
    if (q) setQuery(q);
    if (['Remote', 'Hybrid', 'On-site'].includes(m)) setMode(m);
    if (/^[A-Z]{2}$/.test(c)) setCountry(c);
    if ([7, 14, 30].includes(d)) setDays(d);
    if (pay) setPayOnly(true);
    if (dir) setDirectOnly(true);
    if (s === 'pay' || s === 'company' || s === 'newest') setSort(s);
  }, []);

  // Keep shareable URL query parameters aligned with active filters.
  useEffect(() => {
    const p = new URLSearchParams();
    if (query.trim()) p.set('q', query.trim());
    if (mode) p.set('mode', mode);
    if (country) p.set('country', country);
    if (days !== 30) p.set('days', String(days));
    if (payOnly) p.set('pay', '1');
    if (directOnly) p.set('direct', '1');
    if (sort !== 'newest') p.set('sort', sort);
    const qs = p.toString();
    const next = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
    if (next !== `${window.location.pathname}${window.location.search}`) {
      window.history.replaceState(null, '', next);
    }
  }, [query, mode, country, days, payOnly, directOnly, sort]);

  const countries = useMemo(() => {
    const counts = new Map<string, number>();
    for (const j of feed.jobs) {
      if (j.country) counts.set(j.country, (counts.get(j.country) ?? 0) + 1);
    }
    return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }, [feed.jobs]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const cutoffMs = (() => {
      const now = new Date();
      return Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()) - days * 86_400_000;
    })();
    const out = feed.jobs.filter((j) => {
      if (mode && j.work_mode !== mode) return false;
      if (country && j.country !== country) return false;
      if (payOnly && !j.salary_display) return false;
      if (directOnly && !j.direct_ats) return false;
      if (days < 30 && j.posted_at) {
        const ms = new Date(`${j.posted_at}T00:00:00Z`).getTime();
        if (!Number.isNaN(ms) && ms < cutoffMs) return false;
      }
      if (q) {
        const hay = `${j.title} ${j.company} ${j.location} ${j.sector} ${j.skills.join(' ')} ${j.ats}`.toLowerCase();
        if (!q.split(/\s+/).every((tok) => hay.includes(tok))) return false;
      }
      return true;
    });
    if (sort === 'pay') {
      out.sort((a, b) => (b.salary_max ?? b.salary_min ?? -1) - (a.salary_max ?? a.salary_min ?? -1) || b.posted_at.localeCompare(a.posted_at));
    } else if (sort === 'company') {
      out.sort((a, b) => a.company.localeCompare(b.company) || a.title.localeCompare(b.title));
    } else {
      out.sort(
        (a, b) =>
          (b.posted_at || '').localeCompare(a.posted_at || '') ||
          (a.direct_ats === b.direct_ats ? 0 : a.direct_ats ? -1 : 1) ||
          ((b.salary_max ?? -1) > 0 ? 1 : 0) - ((a.salary_max ?? -1) > 0 ? 1 : 0) ||
          a.company.localeCompare(b.company),
      );
    }
    return out;
  }, [feed.jobs, query, mode, country, days, payOnly, directOnly, sort]);

  const hasFilters = Boolean(query.trim() || mode || country || days !== 30 || payOnly || directOnly || sort !== 'newest');
  const activeDropdownCount =
    (mode && mode !== 'Remote' ? 1 : 0) +
    (country ? 1 : 0) +
    (days !== 30 ? 1 : 0) +
    (sort !== 'newest' ? 1 : 0);
  const shown = filtered.slice(0, visible);
  const remaining = Math.max(0, filtered.length - shown.length);

  function resetAll() {
    setQuery('');
    setMode('');
    setCountry('');
    setDays(30);
    setPayOnly(false);
    setDirectOnly(false);
    setSort('newest');
    setVisible(PAGE_SIZE);
  }

  const activeFilterParts = [
    mode,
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
      setAlertMessage(data?.message || 'Alert active! Check your inbox for confirmation.');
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
        <div className="jobs-search-wrap">
          <Search aria-hidden="true" className="jobs-search-icon" />
          <input
            type="search"
            className="input jobs-search-input"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setVisible(PAGE_SIZE); }}
            placeholder="Search company, role, or city"
            aria-label="Search FDE job postings"
          />
          {query && (
            <button type="button" className="jobs-search-clear" onClick={() => setQuery('')} aria-label="Clear search">
              <X aria-hidden="true" />
            </button>
          )}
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

          <select className="select" value={sort} onChange={(e) => setSort(e.target.value as SortKey)} aria-label="Sort roles">
            <option value="newest">Newest first</option>
            <option value="pay">Highest listed pay</option>
            <option value="company">Company A–Z</option>
          </select>
        </div>
      </div>

      <div className="jobs-summary-bar">
        <p className="small muted nums">
          <strong>{filtered.length.toLocaleString('en-US')}</strong> {filtered.length === 1 ? 'role' : 'roles'}
          {hasFilters && feed.total_count !== filtered.length && ` of ${feed.total_count.toLocaleString('en-US')}`}
        </p>
        <button type="button" className="btn-text small jobs-copy-btn" onClick={copyLink}>
          {copied ? <Check aria-hidden="true" /> : <Link2 aria-hidden="true" />}
          <span>{copied ? 'Link copied' : 'Copy link to this view'}</span>
        </button>
      </div>

      {shown.length === 0 ? (
        <div className="jobs-empty panel stack-12">
          <p className="h3">No matching roles right now.</p>
          <p className="small muted">Try widening the date window, clearing your search term, or showing aggregator listings too.</p>
          {hasFilters && (
            <div>
              <button type="button" className="btn btn-sm" onClick={resetAll}>Reset filters</button>
            </div>
          )}
        </div>
      ) : (
        <ul className="job-list">
          {shown.map((job, idx) => (
            <Fragment key={job.id}>
              <li className="job-row">
                <div className="job-row-top">
                  <span className="job-avatar" aria-hidden="true">{companyInitials(job.company)}</span>
                  <span className="job-company">{job.company}</span>
                  {job.posted_at && <span className="job-age small muted nums">{daysAgo(job.posted_at)}</span>}
                </div>

                <div className="job-row-body">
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

                  {(job.location || job.work_mode !== 'Unspecified' || job.salary_display || (job.employment_type && job.employment_type !== 'Unspecified')) && (
                    <div className="job-meta-pills">
                      {job.location && <span className="job-location small muted">{job.location}</span>}
                      {job.work_mode !== 'Unspecified' && (
                        <span className="tag job-mode-tag">
                          {job.work_mode === 'Remote' && <span className="job-mode-dot" aria-hidden="true" />}
                          {job.work_mode}
                        </span>
                      )}
                      {job.salary_display && (
                        <span className="job-pay-pill nums">{compactSalary(job.salary_display)}</span>
                      )}
                      {job.employment_type && job.employment_type !== 'Unspecified' && (
                        <span className="small muted">{job.employment_type}</span>
                      )}
                    </div>
                  )}
                </div>

                <div className="job-row-foot">
                  <div className="job-foot-tags">
                    <span className={job.direct_ats ? 'tag job-source-direct' : 'tag job-source-tag'}>
                      {job.direct_ats && <span className="job-mode-dot" aria-hidden="true" />}
                      {sourceBadge(job)}
                    </span>
                    {job.skills.slice(0, 3).map((skill) => (
                      <span key={skill} className="tag job-skill-tag">{skill}</span>
                    ))}
                  </div>

                  <a
                    className="btn btn-sm job-apply-btn"
                    href={job.apply_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Apply for ${job.title} at ${job.company}`}
                    onClick={() => trackEvent('job_apply_click', { company: job.company.slice(0, 60), direct_ats: job.direct_ats })}
                  >
                    Apply <ExternalLink aria-hidden="true" />
                  </a>
                </div>
              </li>

              {idx === 2 && shown.length >= 3 && (
                <li key="job-alert-inline" className="job-alert-card">
                  <div className="job-alert-copy">
                    <p className="small strong">
                      {jobFilterLabel ? `Get fresh ${jobFilterLabel} FDE roles weekly` : 'Get fresh FDE roles weekly'}
                    </p>
                    <p className="small muted">Direct employer career links only—zero recruiting agencies.</p>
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
            </Fragment>
          ))}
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
