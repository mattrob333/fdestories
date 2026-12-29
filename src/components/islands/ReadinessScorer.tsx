import { useEffect, useMemo, useState } from 'react';
import {
  READINESS_CHECKS,
  READINESS_INDUSTRIES,
  READINESS_PATTERNS,
  buildPremortemMarkdown,
  scoreReadiness,
} from '../../data/readiness';
import type { ExplorerData, ExplorerStory } from '../../lib/filter';

interface Props {
  fallbackStories: Record<string, { title: string; org: string; tier: number }>;
  patternCounts: Record<string, number>;
}

const optionLabel = (list: { value: string; label: string }[], value: string) =>
  list.find((item) => item.value === value)?.label ?? value;

export default function ReadinessScorer({ fallbackStories, patternCounts }: Props) {
  const [pattern, setPattern] = useState('agentic-workflow');
  const [industry, setIndustry] = useState('horizontal-enterprise');
  const [project, setProject] = useState('');
  const [checked, setChecked] = useState<Set<string>>(() => new Set());
  const [stories, setStories] = useState<ExplorerStory[]>([]);
  const [copied, setCopied] = useState<'none' | 'md' | 'link'>('none');
  const [hydrated, setHydrated] = useState(false);

  // Hydrate initial state from shareable URL query string.
  useEffect(() => {
    try {
      const p = new URLSearchParams(window.location.search);
      const pat = p.get('pattern');
      const ind = p.get('industry');
      const proj = p.get('project');
      const ok = p.get('ok');
      if (pat && READINESS_PATTERNS.some((x) => x.value === pat)) setPattern(pat);
      if (ind && READINESS_INDUSTRIES.some((x) => x.value === ind)) setIndustry(ind);
      if (proj) setProject(proj.slice(0, 120));
      if (ok !== null) {
        const valid = new Set(READINESS_CHECKS.map((c) => c.id));
        setChecked(new Set(ok.split(',').filter((id) => valid.has(id))));
      }
    } catch { /* ignore invalid URLs */ }
    setHydrated(true);
  }, []);

  // Load full explorer index so matched war stories always reflect the live corpus.
  useEffect(() => {
    let active = true;
    fetch('/data/explorer.json')
      .then((res) => (res.ok ? (res.json() as Promise<ExplorerData>) : null))
      .then((data) => {
        if (active && data?.stories) setStories(data.stories);
      })
      .catch(() => {});
    return () => { active = false; };
  }, []);

  // Keep shareable query string in sync.
  useEffect(() => {
    if (!hydrated) return;
    try {
      const p = new URLSearchParams();
      if (pattern !== 'agentic-workflow') p.set('pattern', pattern);
      if (industry !== 'horizontal-enterprise') p.set('industry', industry);
      if (project.trim()) p.set('project', project.trim());
      if (checked.size > 0) p.set('ok', [...checked].sort().join(','));
      const qs = p.toString();
      const url = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
      window.history.replaceState(null, '', url);
    } catch { /* ignore */ }
  }, [hydrated, pattern, industry, project, checked]);

  const result = useMemo(
    () => scoreReadiness(pattern, industry, checked, stories, fallbackStories),
    [pattern, industry, checked, stories, fallbackStories],
  );

  const toggle = (id: string) => {
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const reset = () => {
    setPattern('agentic-workflow');
    setIndustry('horizontal-enterprise');
    setProject('');
    setChecked(new Set());
  };

  const shareUrl = () => (typeof window !== 'undefined' ? window.location.href : 'https://fdestories.com/readiness');

  const markdown = useMemo(
    () =>
      buildPremortemMarkdown({
        project,
        patternLabel: optionLabel(READINESS_PATTERNS, pattern),
        industryLabel: optionLabel(READINESS_INDUSTRIES, industry),
        result,
        shareUrl: shareUrl(),
      }),
    [project, pattern, industry, result],
  );

  const copyText = async (text: string, kind: 'md' | 'link') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(kind);
      window.setTimeout(() => setCopied('none'), 2000);
    } catch {
      setCopied('none');
    }
  };

  const downloadMd = () => {
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'pilot-pre-mortem.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  const matchCount = stories.length > 0 ? result.totalLibraryMatches : (patternCounts[pattern] ?? 0);
  const bandClass = result.score >= 80 ? 'is-good' : result.score >= 50 ? 'is-warn' : 'is-risk';

  return (
    <div className="readiness-grid">
      <div className="readiness-inputs stack-24">
        <div className="panel stack-16">
          <div className="readiness-field">
            <label htmlFor="rd-project" className="small strong">Project name <span className="muted">(optional)</span></label>
            <input
              id="rd-project"
              type="text"
              className="input"
              value={project}
              onChange={(e) => setProject(e.target.value)}
              placeholder="e.g., AP invoice triage agent or internal policy RAG"
              maxLength={120}
            />
          </div>
          <div className="readiness-selects">
            <div className="readiness-field">
              <label htmlFor="rd-pattern" className="small strong">Deployment pattern</label>
              <select id="rd-pattern" className="select" value={pattern} onChange={(e) => setPattern(e.target.value)}>
                {READINESS_PATTERNS.map((item) => (
                  <option key={item.value} value={item.value}>{item.label}</option>
                ))}
              </select>
            </div>
            <div className="readiness-field">
              <label htmlFor="rd-industry" className="small strong">Industry</label>
              <select id="rd-industry" className="select" value={industry} onChange={(e) => setIndustry(e.target.value)}>
                {READINESS_INDUSTRIES.map((item) => (
                  <option key={item.value} value={item.value}>{item.label}</option>
                ))}
              </select>
            </div>
          </div>
          <p className="small muted nums">
            {`${matchCount} matching ${matchCount === 1 ? 'story' : 'stories'} in the library for this pattern${industry !== 'horizontal-enterprise' ? ' and industry' : ''}.`}
          </p>
        </div>

        <fieldset className="readiness-fieldset">
          <legend className="h3">Check every safeguard already in place</legend>
          <p className="small muted">Leave a box unchecked if it is missing, informal, or still “we will do that next sprint.”</p>
          <ul className="readiness-checks">
            {READINESS_CHECKS.map((item) => {
              const isChecked = checked.has(item.id);
              return (
                <li key={item.id} className={isChecked ? 'readiness-check-item is-checked' : 'readiness-check-item'}>
                  <label className="readiness-check-label">
                    <input
                      type="checkbox"
                      className="check"
                      checked={isChecked}
                      onChange={() => toggle(item.id)}
                    />
                    <span className="readiness-check-body">
                      <span className="readiness-check-top">
                        <span className="strong">{item.short}</span>
                        <span className="small muted nums">{item.weight} pts</span>
                      </span>
                      <span className="small">{item.question}</span>
                      <span className="small muted">{item.why}</span>
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        </fieldset>
      </div>

      <aside className="readiness-score-wrap" aria-live="polite">
        <div className={`readiness-score-card stack-16 ${bandClass}`}>
          <div className="readiness-score-head">
            <div>
              <p className="small muted">Readiness score</p>
              <p className="readiness-score-value nums">
                {result.score}<span>/100</span>
              </p>
            </div>
            <span className="tag">{result.passed.length} / {READINESS_CHECKS.length} checks</span>
          </div>

          <div className="readiness-meter" aria-hidden="true">
            <span className={`readiness-meter-fill ${bandClass}`} style={{ width: `${result.score}%` }} />
          </div>

          <div className="stack-8">
            <p className={`h3 readiness-band ${bandClass}`}>{result.band}</p>
            <p className="small muted">{result.bandHint}</p>
          </div>

          <div className="readiness-actions">
            <button type="button" className="btn btn-solid btn-sm" onClick={() => copyText(markdown, 'md')}>
              {copied === 'md' ? 'Copied Markdown' : 'Copy pre-mortem (.md)'}
            </button>
            <button type="button" className="btn btn-sm" onClick={downloadMd}>Download .md</button>
            <button type="button" className="btn btn-sm" onClick={() => copyText(shareUrl(), 'link')}>
              {copied === 'link' ? 'Link copied' : 'Share link'}
            </button>
            <button type="button" className="btn-text small" onClick={reset}>Reset</button>
          </div>

          {result.missing.length > 0 && (
            <div className="readiness-section">
              <h3 className="rail-title">Top gaps to fix first</h3>
              <ul className="stack-12" style={{ marginTop: 10 }}>
                {result.missing.slice(0, 4).map((c) => (
                  <li key={c.id} className="readiness-gap">
                    <div className="readiness-check-top">
                      <span className="strong small">{c.short}</span>
                      <span className="small muted nums">−{c.weight}</span>
                    </div>
                    <p className="small muted">{c.mondayAction}</p>
                    <a className="link small" href={`/templates/${c.templateSlug}`}>Use: {c.templateTitle}</a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {result.matchedStories.length > 0 && (
            <div className="readiness-section">
              <h3 className="rail-title">Closest real war stories</h3>
              <ul className="stack-12" style={{ marginTop: 10 }}>
                {result.matchedStories.map((s) => (
                  <li key={s.id}>
                    <a className="link small strong" href={`/stories/${s.id}`}>{s.title}</a>
                    <span className="small muted" style={{ display: 'block' }}>
                      {s.org}{s.tier ? ` · T${s.tier}` : ''}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {result.recommendedTemplates.length > 0 && (
            <div className="readiness-section">
              <h3 className="rail-title">Templates to pull now</h3>
              <div className="tag-list" style={{ marginTop: 10 }}>
                {result.recommendedTemplates.slice(0, 4).map((t) => (
                  <a key={t.slug} className="tag" href={`/templates/${t.slug}`}>{t.title}</a>
                ))}
              </div>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
