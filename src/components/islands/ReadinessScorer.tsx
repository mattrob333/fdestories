import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  READINESS_CHECKS,
  READINESS_INDUSTRIES,
  READINESS_PATTERNS,
  buildPremortemMarkdown,
  scoreReadiness,
} from '../../data/readiness';
import type { ExplorerData, ExplorerStory } from '../../lib/filter';
import { trackEvent } from '../../lib/analytics';
import { PASTE_EXAMPLES, parsePastedContext } from '../../lib/paste-matcher';

interface Props {
  fallbackStories: Record<string, { title: string; org: string; tier: number }>;
  patternCounts: Record<string, number>;
}

const optionLabel = (list: { value: string; label: string }[], value: string) =>
  list.find((item) => item.value === value)?.label ?? value;

export default function ReadinessScorer({ fallbackStories, patternCounts }: Props) {
  const [pastedText, setPastedText] = useState('');
  const [pattern, setPattern] = useState('agentic-workflow');
  const [industry, setIndustry] = useState('horizontal-enterprise');
  const [project, setProject] = useState('');
  const [checked, setChecked] = useState<Set<string>>(() => new Set());
  const [stories, setStories] = useState<ExplorerStory[]>([]);
  const [copied, setCopied] = useState<'none' | 'md' | 'link'>('none');
  const [hydrated, setHydrated] = useState(false);
  const [manualOverride, setManualOverride] = useState(false);

  // Email gate state
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [gateStatus, setGateStatus] = useState<'idle' | 'submitting' | 'done' | 'error'>('idle');
  const [gateMessage, setGateMessage] = useState('');
  const [reportUnlocked, setReportUnlocked] = useState(false);

  // Hydrate initial state from shareable URL query string.
  useEffect(() => {
    try {
      const p = new URLSearchParams(window.location.search);
      const pat = p.get('pattern');
      const ind = p.get('industry');
      const proj = p.get('project');
      const ok = p.get('ok');
      let fromUrl = false;
      if (pat && READINESS_PATTERNS.some((x) => x.value === pat)) {
        setPattern(pat);
        fromUrl = true;
      }
      if (ind && READINESS_INDUSTRIES.some((x) => x.value === ind)) {
        setIndustry(ind);
        fromUrl = true;
      }
      if (proj) setProject(proj.slice(0, 120));
      if (ok !== null) {
        const valid = new Set(READINESS_CHECKS.map((c) => c.id));
        setChecked(new Set(ok.split(',').filter((id) => valid.has(id))));
        fromUrl = true;
      }
      if (fromUrl) setManualOverride(true);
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

  // Parse pasted text for live detection and hyper-relevant story ranking.
  const parsed = useMemo(
    () => parsePastedContext(pastedText, stories),
    [pastedText, stories],
  );

  // Sync detected fields when user pastes new text (unless they manually adjusted controls).
  useEffect(() => {
    if (!pastedText.trim() || manualOverride) return;
    setPattern(parsed.pattern);
    setIndustry(parsed.industry);
    setProject(parsed.projectLabel);
    setChecked(new Set(parsed.presentCheckIds));
  }, [pastedText, parsed.pattern, parsed.industry, parsed.projectLabel, parsed.presentCheckIds, manualOverride]);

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

  const baseResult = useMemo(
    () => scoreReadiness(pattern, industry, checked, stories, fallbackStories),
    [pattern, industry, checked, stories, fallbackStories],
  );

  // Open gaps whose failure topics also appear in the pasted notes.
  const relatedGapIds = useMemo(() => {
    const risk = new Set(pastedText.trim() ? parsed.riskProblems : []);
    return new Set(
      baseResult.missing.filter((c) => c.problems.some((p) => risk.has(p))).map((c) => c.id),
    );
  }, [baseResult.missing, pastedText, parsed.riskProblems]);

  // Order open gaps by what the notes talk about, then by weight, and blend in paste-matched
  // stories. The reorder runs before the early return so it holds while explorer.json loads,
  // and so the rail, the Markdown export and the email payload all agree.
  const result = useMemo(() => {
    let ordered = baseResult;
    if (relatedGapIds.size > 0) {
      const hit = (id: string) => (relatedGapIds.has(id) ? 1 : 0);
      const missing = [...baseResult.missing].sort(
        (a, b) => hit(b.id) - hit(a.id) || b.weight - a.weight,
      );
      const seenTemplates = new Set<string>();
      const recommendedTemplates: typeof baseResult.recommendedTemplates = [];
      for (const check of missing) {
        if (seenTemplates.has(check.templateSlug)) continue;
        seenTemplates.add(check.templateSlug);
        recommendedTemplates.push({ slug: check.templateSlug, title: check.templateTitle, reason: check.short });
      }
      ordered = { ...baseResult, missing, recommendedTemplates };
    }
    if (!pastedText.trim() || parsed.matchedStories.length === 0) return ordered;
    const seen = new Set<string>();
    const merged = [...parsed.matchedStories, ...ordered.matchedStories].filter((s) => {
      if (seen.has(s.id)) return false;
      seen.add(s.id);
      return true;
    });
    return {
      ...ordered,
      matchedStories: merged.slice(0, 6),
      totalLibraryMatches: Math.max(ordered.totalLibraryMatches, parsed.totalMatches),
    };
  }, [baseResult, relatedGapIds, pastedText, parsed.matchedStories, parsed.totalMatches]);

  const resetProfile = () => {
    setPattern('agentic-workflow');
    setIndustry('horizontal-enterprise');
    setProject('');
    setChecked(new Set());
  };

  // Typing edits the notes only. Hand-made ticks and profile edits survive it; while nothing
  // has been edited by hand, detection keeps following the text and emptying the box clears
  // what detection filled in.
  const handlePasteChange = (value: string) => {
    setPastedText(value);
    if (!value.trim() && !manualOverride) resetProfile();
    if (gateStatus === 'error') setGateStatus('idle');
  };

  // A real paste or a preset click is a fresh start: detect again from the new text.
  const redetectFrom = (value: string) => {
    setPastedText(value);
    setManualOverride(false);
    if (gateStatus === 'error') setGateStatus('idle');
  };

  const toggle = (id: string) => {
    setManualOverride(true);
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const reset = () => {
    setPastedText('');
    resetProfile();
    setManualOverride(false);
    setReportUnlocked(false);
    setGateStatus('idle');
    setGateMessage('');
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
      if (kind === 'md') {
        trackEvent('readiness_scored', {
          industry,
          pattern,
          risk_band: result.band,
          checked_count: checked.size,
        });
      }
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

  async function onEmailSubmit(e: FormEvent) {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || gateStatus === 'submitting') return;
    setGateStatus('submitting');
    setGateMessage('Sending your full report…');
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          email: cleaned,
          website,
          offer: 'premortem-report',
          lists: ['weekly-brief', 'starter-kit'],
          source: 'fdestories:readiness',
          payload: {
            pastedSummary: pastedText.trim().slice(0, 1200) || project.trim().slice(0, 200),
            detectedIndustry: optionLabel(READINESS_INDUSTRIES, industry),
            detectedPattern: optionLabel(READINESS_PATTERNS, pattern),
            detectedPlatforms: parsed.platforms.map((p) => p.label),
            score: result.score,
            band: result.band,
            missingChecks: result.missing.map((c) => ({
              short: c.short,
              weight: c.weight,
              mondayAction: c.mondayAction,
              templateSlug: c.templateSlug,
              templateTitle: c.templateTitle,
            })),
            matchedStories: result.matchedStories.slice(0, 6).map((s) => ({
              id: s.id,
              title: s.title,
              org: s.org,
              tier: s.tier || undefined,
            })),
          },
        }),
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean; message?: string } | null;
      if (!res.ok) {
        setGateStatus('error');
        setGateMessage(data?.message || 'Could not email your report right now. Please try again.');
        return;
      }
      setGateStatus('done');
      setReportUnlocked(true);
      trackEvent('email_signup', { offer: 'premortem-report', context: 'readiness', score: result.score });
      trackEvent('readiness_scored', {
        industry,
        pattern,
        risk_band: result.band,
        checked_count: checked.size,
      });
      setGateMessage(data?.message || 'Sent! Check your inbox—and your full Markdown report is unlocked below.');
    } catch {
      setGateStatus('error');
      setGateMessage('Network error. Please try again shortly.');
    }
  }

  const hasPaste = pastedText.trim().length > 0;
  const matchCount = stories.length > 0 ? result.totalLibraryMatches : (patternCounts[pattern] ?? 0);

  useEffect(() => {
    if (!hydrated || (!hasPaste && checked.size === 0 && !manualOverride)) return;
    const timer = window.setTimeout(() => {
      trackEvent('readiness_scored', {
        industry,
        pattern,
        risk_band: result.band,
        checked_count: checked.size,
      });
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [hydrated, hasPaste, manualOverride, industry, pattern, result.band, checked.size]);
  const started = hasPaste || checked.size > 0;
  const bandClass = result.score >= 80 ? 'is-good' : result.score >= 50 ? 'is-warn' : 'is-risk';
  const shownGaps = reportUnlocked ? result.missing : result.missing.slice(0, 3);
  const shownStories = reportUnlocked ? result.matchedStories : result.matchedStories.slice(0, 2);
  const notesHint = !hasPaste || manualOverride
    ? ''
    : result.passed.length === 0
      ? 'Your notes did not confirm any of the eight safeguards. Tick any that are already live.'
      : 'Scored from your notes. Tick anything they did not mention.';

  return (
    <div className="readiness-grid">
      <div className="panel paste-box readiness-paste stack-12">
        <div className="stack-8">
          <label htmlFor="rd-paste" className="h3">
            Paste scoping notes, a call transcript, an SOW, or a one-line pitch
          </label>
          <textarea
            id="rd-paste"
            rows={4}
            className="input paste-box-input"
            value={pastedText}
            onChange={(e) => handlePasteChange(e.target.value)}
            onPaste={() => setManualOverride(false)}
            placeholder="e.g., Hospital internal RAG over 2,000 policy PDFs in SharePoint. Need RBAC and no stale rules leaking; we don't have a golden eval set or SME hours yet..."
          />
        </div>

        <div className="paste-examples">
          <span className="small muted">Try:</span>
          {PASTE_EXAMPLES.map((ex) => (
            <button
              key={ex.label}
              type="button"
              className="jobs-pill"
              onClick={() => redetectFrom(ex.text)}
            >
              {ex.label}
            </button>
          ))}
          {hasPaste && (
            <button type="button" className="btn-text small" onClick={() => handlePasteChange('')}>
              Clear
            </button>
          )}
        </div>

        <div className="readiness-profile stack-12">
          <div className="readiness-selects">
            <div className="readiness-field">
              <label htmlFor="rd-pattern" className="small strong">Deployment pattern</label>
              <select
                id="rd-pattern"
                className="select"
                value={pattern}
                onChange={(e) => { setManualOverride(true); setPattern(e.target.value); }}
              >
                {READINESS_PATTERNS.map((item) => (
                  <option key={item.value} value={item.value}>{item.label}</option>
                ))}
              </select>
            </div>
            <div className="readiness-field">
              <label htmlFor="rd-industry" className="small strong">Industry</label>
              <select
                id="rd-industry"
                className="select"
                value={industry}
                onChange={(e) => { setManualOverride(true); setIndustry(e.target.value); }}
              >
                {READINESS_INDUSTRIES.map((item) => (
                  <option key={item.value} value={item.value}>{item.label}</option>
                ))}
              </select>
            </div>
          </div>
          {hasPaste && parsed.platforms.length > 0 && (
            <div className="tag-list" aria-label="Tools found in your notes">
              {parsed.platforms.map((p) => (
                <span key={p.slug} className="tag">{p.label}</span>
              ))}
            </div>
          )}
          <p className="small muted">
            {`${matchCount} matching ${matchCount === 1 ? 'story' : 'stories'} in the library for this profile.`}
          </p>
        </div>
      </div>

      <aside id="readiness-result" className="readiness-score-wrap" aria-label="Readiness result">
        <div className={`readiness-score-card stack-16${started ? ` ${bandClass}` : ''}`}>
          <div className="stack-16" aria-live="polite">
            <div className="readiness-score-head">
              <div>
                <p className="small muted">Readiness score</p>
                <p className={started ? 'readiness-score-value nums' : 'readiness-score-value is-empty nums'}>
                  {started ? result.score : '—'}<span>/100</span>
                </p>
              </div>
              <span className="tag nums">
                {started ? `${result.passed.length} / ${READINESS_CHECKS.length} in place` : 'Not scored yet'}
              </span>
            </div>

            <div className="readiness-meter" aria-hidden="true">
              {started && (
                <span className={`readiness-meter-fill ${bandClass}`} style={{ width: `${result.score}%` }} />
              )}
            </div>

            {started ? (
              <div className="stack-8">
                <p className={`h3 readiness-band ${bandClass}`}>{result.band}</p>
                <p className="small muted">{result.bandHint}</p>
                {notesHint && <p className="small muted">{notesHint}</p>}
              </div>
            ) : (
              <div className="stack-8">
                <p className="h3">Paste notes or tick a safeguard to score</p>
                <p className="small muted">Eight weighted safeguards, 100 points in total.</p>
              </div>
            )}
          </div>

          {!started && (
            <div className="readiness-section">
              <h3 className="rail-title">What you get</h3>
              <ol className="readiness-gets small muted">
                <li>A score and a rollout verdict</li>
                <li>The gaps to close first, each with the template that closes it</li>
                <li>The closest real deployments from the library</li>
              </ol>
            </div>
          )}

          {started && shownGaps.length > 0 && (
            <div className="readiness-section">
              <div className="readiness-section-head">
                <h3 className="rail-title">
                  {reportUnlocked ? 'All open gaps to fix first' : 'Top gaps to fix first'}
                </h3>
                {!reportUnlocked && (
                  <span className="small muted">{shownGaps.length} of {result.missing.length}</span>
                )}
              </div>
              <ul className="stack-12" style={{ marginTop: 10 }}>
                {shownGaps.map((c) => (
                  <li key={c.id} className="readiness-gap">
                    <div className="readiness-check-top">
                      <span className="strong small">{c.short}</span>
                      <span className="small muted nums">−{c.weight}</span>
                    </div>
                    {relatedGapIds.has(c.id) && <p className="small muted">Related to your notes</p>}
                    <p className="small muted">{c.mondayAction}</p>
                    <a className="link small" href={`/templates/${c.templateSlug}`}>Use: {c.templateTitle}</a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {started && shownStories.length > 0 && (
            <div className="readiness-section">
              <div className="readiness-section-head">
                <h3 className="rail-title">
                  {reportUnlocked ? 'Matched real war stories' : 'Closest real war stories'}
                </h3>
                {!reportUnlocked && (
                  <span className="small muted">{shownStories.length} of {result.matchedStories.length}</span>
                )}
              </div>
              <ul className="stack-12" style={{ marginTop: 10 }}>
                {shownStories.map((s) => (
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

          {started && !reportUnlocked && (
          <form className="inline-gate-box stack-8" onSubmit={onEmailSubmit}>
            <p className="small strong">Email me the full Executive Pre-Mortem Report</p>
            <p className="small muted">
              Get all {result.missing.length} open gap{result.missing.length === 1 ? '' : 's'}, top {Math.max(result.matchedStories.length, 5)} matched war stories, and the 10-template FDE Starter Kit in one forwardable email.
            </p>
            <div className="subscribe-row">
              <label className="sr-only" htmlFor="rd-email">Email address</label>
              <input
                id="rd-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                className="input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
              />
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                className="sr-only"
                aria-hidden="true"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
              <button type="submit" className="btn btn-solid btn-sm" disabled={gateStatus === 'submitting'}>
                {gateStatus === 'submitting' ? 'Sending…' : 'Email full report'}
              </button>
            </div>
            {gateMessage && (
              <p className="small muted" role="status" aria-live="polite">{gateMessage}</p>
            )}
          </form>
          )}

          {started && reportUnlocked && (
            <div className="stack-12">
              {gateMessage && (
                <p className="small" role="status" aria-live="polite">{gateMessage}</p>
              )}
              <div className="readiness-actions">
                <button type="button" className="btn btn-solid btn-sm" onClick={() => copyText(markdown, 'md')}>
                  {copied === 'md' ? 'Copied Markdown' : 'Copy pre-mortem (.md)'}
                </button>
                <button type="button" className="btn btn-sm" onClick={downloadMd}>Download .md</button>
              </div>
            </div>
          )}

          {started && reportUnlocked && result.recommendedTemplates.length > 0 && (
            <div className="readiness-section">
              <h3 className="rail-title">Templates to pull now</h3>
              <div className="tag-list" style={{ marginTop: 10 }}>
                {result.recommendedTemplates.slice(0, 5).map((t) => (
                  <a key={t.slug} className="tag" href={`/templates/${t.slug}`}>{t.title}</a>
                ))}
              </div>
            </div>
          )}

          {started && (
            <div className="readiness-section readiness-rail-foot">
              <button type="button" className="btn-text small" onClick={() => copyText(shareUrl(), 'link')}>
                {copied === 'link' ? 'Link copied' : 'Share link'}
              </button>
              <button type="button" className="btn-text small" onClick={reset}>Reset</button>
            </div>
          )}
        </div>
      </aside>

      <div className="readiness-checks-panel" role="group" aria-labelledby="rd-checks-title">
        <div className="readiness-checks-head">
          <div className="readiness-check-top">
            <h2 id="rd-checks-title" className="h3">Or tick the safeguards already in place</h2>
            <span className="small muted nums nowrap">{result.passed.length} / {READINESS_CHECKS.length} in place</span>
          </div>
          <p className="small muted">Leave a box empty if it is missing, informal, or still “next sprint.”</p>
        </div>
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
                      <span className="small muted nums nowrap">{item.weight} pts</span>
                    </span>
                    <span className="small muted readiness-check-question">{item.question}</span>
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
        <div className="readiness-checks-foot stack-12">
          <div className="readiness-field">
            <label htmlFor="rd-project" className="small strong">Project name <span className="muted">(optional)</span></label>
            <input
              id="rd-project"
              type="text"
              className="input"
              value={project}
              onChange={(e) => { setManualOverride(true); setProject(e.target.value); }}
              placeholder="e.g., AP invoice triage agent or internal policy RAG"
              maxLength={120}
            />
          </div>
          {started && (
            <a className="link small readiness-back" href="#readiness-result">
              {result.score}/100 · Back to result
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
