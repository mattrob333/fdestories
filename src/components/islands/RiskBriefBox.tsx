import { useEffect, useMemo, useState, type FormEvent } from 'react';
import type { ExplorerStory } from '../../lib/filter';
import { loadExplorerStories } from '../../lib/load-explorer-stories';
import { trackEvent } from '../../lib/analytics';
import { PASTE_EXAMPLES, buildEvalsHref, parsePastedContext } from '../../lib/paste-matcher';

export default function RiskBriefBox() {
  const [text, setText] = useState('');
  const [stories, setStories] = useState<ExplorerStory[]>([]);
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'done' | 'error'>('idle');
  const [message, setMessage] = useState('');

  useEffect(() => {
    let active = true;
    loadExplorerStories()
      .then((loaded) => {
        if (active && loaded.length > 0) setStories(loaded);
      })
      .catch(() => {});
    return () => { active = false; };
  }, []);

  const hasText = text.trim().length >= 6;
  const parsed = useMemo(() => parsePastedContext(text, stories), [text, stories]);

  useEffect(() => {
    if (text.trim().length < 25 || stories.length === 0) return;
    const timer = window.setTimeout(() => {
      trackEvent('risk_brief_match', {
        industry: parsed.industry,
        pattern: parsed.pattern,
        top_platform: parsed.platforms[0]?.slug ?? 'none',
        platform_count: parsed.platforms.length,
        match_count: parsed.totalMatches,
      });
    }, 900);
    return () => window.clearTimeout(timer);
  }, [text, stories.length, parsed.industry, parsed.pattern, parsed.platforms, parsed.totalMatches]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || status === 'submitting') return;
    setStatus('submitting');
    setMessage('Sending your brief copy…');
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          email: cleaned,
          website,
          offer: 'risk-brief',
          lists: ['weekly-brief', 'starter-kit'],
          source: 'fdestories:matrix',
          payload: {
            pastedSummary: text.trim().slice(0, 1200),
            detectedIndustry: parsed.industryLabel,
            detectedPattern: parsed.patternLabel,
            detectedPlatforms: parsed.platforms.map((p) => p.label),
            matchedStories: parsed.matchedStories.slice(0, 6).map((s) => ({
              id: s.id,
              title: s.title,
              org: s.org,
              tier: s.tier || undefined,
            })),
            recommendedTemplates: parsed.recommendedTemplates.slice(0, 3),
          },
        }),
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean; message?: string } | null;
      if (!res.ok) {
        setStatus('error');
        setMessage(data?.message || 'Could not send your brief right now. Please try again.');
        return;
      }
      setStatus('done');
      trackEvent('email_signup', { offer: 'risk-brief', context: 'matrix' });
      setMessage(data?.message || 'Brief sent! Check your inbox for your forwardable copy.');
    } catch {
      setStatus('error');
      setMessage('Network error. Please try again shortly.');
    }
  }

  const visibleStories = parsed.matchedStories.slice(0, 6);
  const visibleCauses = parsed.detectedCauses.slice(0, 3);
  const evalsHref = useMemo(() => buildEvalsHref(parsed, stories, '/evals'), [parsed, stories]);

  return (
    <section className="risk-brief-panel" aria-labelledby="risk-brief-title">
      <div className="stack-8">
        <p className="eyebrow eyebrow-accent">Custom Call #1 Risk Brief</p>
        <h2 id="risk-brief-title" className="h2">Paste your client’s stack—get the closest war stories</h2>
        <p className="small muted measure">
          Drop in a Slack thread, scoping notes, SOW snippet, or a one-sentence pitch. All matched cases and templates show immediately below.
        </p>
      </div>

      <div className="paste-box stack-12">
        <label htmlFor="rb-paste" className="sr-only">Paste client stack, scoping notes, or SOW</label>
        <textarea
          id="rb-paste"
          rows={3}
          className="input paste-box-input"
          value={text}
          onChange={(e) => { setText(e.target.value); if (status === 'error') setStatus('idle'); }}
          placeholder="Paste your client's stack, scoping notes, SOW, or a 1-line description…"
        />
        <div className="paste-examples">
          <span className="small muted">Try:</span>
          {PASTE_EXAMPLES.map((ex) => (
            <button
              key={ex.label}
              type="button"
              className="jobs-pill"
              onClick={() => { setText(ex.text); setStatus('idle'); setMessage(''); }}
            >
              {ex.label}
            </button>
          ))}
          {text && (
            <button
              type="button"
              className="btn-text small"
              onClick={() => { setText(''); setStatus('idle'); setMessage(''); }}
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {hasText && (
        <div className="risk-brief-results stack-16" aria-live="polite">
          <div className="paste-detected">
            <span className="small muted strong">Detected:</span>
            <span className="tag">{parsed.industryLabel}</span>
            <span className="tag">{parsed.patternLabel}</span>
            {parsed.platforms.map((p) => (
              <span key={p.slug} className="tag">{p.label}</span>
            ))}
            <span className="small muted">
              {parsed.totalMatches} matching {parsed.totalMatches === 1 ? 'postmortem' : 'postmortems'}
            </span>
          </div>

          {visibleCauses.length > 0 && (
            <div className="paste-detected">
              <span className="small muted strong">Likely causes:</span>
              {visibleCauses.map((c) => (
                <span key={c.id} className="tag">{c.label}</span>
              ))}
            </div>
          )}

          {visibleStories.length > 0 && (
            <div className="stack-8">
              <div className="risk-brief-head">
                <p className="rail-title">Top matched war stories</p>
                <a className="link small" href={evalsHref}>Open matching test plan in /evals →</a>
              </div>
              <ul className="risk-brief-list">
                {visibleStories.map((s) => (
                  <li key={s.id} className="risk-brief-item">
                    <a className="link small strong" href={`/stories/${s.id}`}>{s.title}</a>
                    <span className="small muted">
                      {s.org}{s.tier ? ` · T${s.tier}` : ''}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {parsed.recommendedTemplates.length > 0 && (
            <div className="stack-8">
              <p className="rail-title">Templates to pull before Call #1</p>
              <div className="tag-list">
                {parsed.recommendedTemplates.map((t) => (
                  <a key={t.slug} className="tag" href={`/templates/${t.slug}`}>{t.title}</a>
                ))}
              </div>
            </div>
          )}

          <form className="inline-gate-box stack-8" onSubmit={onSubmit}>
            <p className="small strong">Email me a copy of this brief (free)</p>
            <div className="subscribe-row">
              <label className="sr-only" htmlFor="rb-email">Email address</label>
              <input
                id="rb-email"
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
              <button type="submit" className="btn btn-solid btn-sm" disabled={status === 'submitting'}>
                {status === 'submitting' ? 'Sending…' : 'Email copy'}
              </button>
            </div>
            {message && (
              <p className="small muted" role="status" aria-live="polite">{message}</p>
            )}
          </form>
        </div>
      )}
    </section>
  );
}
