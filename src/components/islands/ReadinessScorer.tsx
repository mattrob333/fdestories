import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  READINESS_CHECKS,
  READINESS_INDUSTRIES,
  READINESS_PATTERNS,
  buildPremortemMarkdown,
  scoreReadiness,
  type SafeguardState,
  type VerticalEvalItem,
} from '../../data/readiness';
import type { ExplorerData, ExplorerStory } from '../../lib/filter';
import { trackEvent } from '../../lib/analytics';
import { PASTE_EXAMPLES, parsePastedContext } from '../../lib/paste-matcher';

interface Props {
  fallbackStories: Record<string, { title: string; org: string; tier: number }>;
  patternCounts: Record<string, number>;
  vertical?: 'customer-support-automation';
  defaultPattern?: string;
  verticalEvals?: VerticalEvalItem[];
  verticalEvalStoryCount?: number;
}

const DEFAULT_STATES = (): Record<string, SafeguardState> => {
  const out: Record<string, SafeguardState> = {};
  for (const c of READINESS_CHECKS) out[c.id] = 'unverified';
  return out;
};

const STATE_GLYPH: Record<SafeguardState, string> = {
  confirmed: '[x]',
  unverified: '[?]',
  gap: '[!]',
};

const optionLabel = (list: { value: string; label: string }[], value: string) =>
  list.find((item) => item.value === value)?.label ?? value;

function csvCell(value: string): string {
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return `"${safe.replace(/"/g, '""')}"`;
}

export default function ReadinessScorer({
  fallbackStories,
  patternCounts,
  vertical,
  defaultPattern = 'agentic-workflow',
  verticalEvals = [],
}: Props) {
  const [pastedText, setPastedText] = useState('');
  const [pattern, setPattern] = useState(defaultPattern);
  const [industry, setIndustry] = useState('horizontal-enterprise');
  const [project, setProject] = useState('');
  const [states, setStates] = useState<Record<string, SafeguardState>>(() => DEFAULT_STATES());
  const [stories, setStories] = useState<ExplorerStory[]>([]);
  const [copied, setCopied] = useState<string>('none');
  const [hydrated, setHydrated] = useState(false);
  const [manualOverride, setManualOverride] = useState(false);
  const [showAllEvals, setShowAllEvals] = useState(false);

  // Optional free email copy state
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [gateStatus, setGateStatus] = useState<'idle' | 'submitting' | 'done' | 'error'>('idle');
  const [gateMessage, setGateMessage] = useState('');

  // Optional DutyGraph advisor pilot inquiry state (zero Stripe)
  const [pilotOpen, setPilotOpen] = useState(false);
  const [pilotEmail, setPilotEmail] = useState('');
  const [pilotCompany, setPilotCompany] = useState('');
  const [pilotNote, setPilotNote] = useState('');
  const [pilotWebsite, setPilotWebsite] = useState('');
  const [pilotStatus, setPilotStatus] = useState<'idle' | 'submitting' | 'done' | 'error'>('idle');
  const [pilotMessage, setPilotMessage] = useState('');

  // Hydrate initial state from shareable URL query string.
  useEffect(() => {
    try {
      const p = new URLSearchParams(window.location.search);
      const pat = p.get('pattern');
      const ind = p.get('industry');
      const proj = p.get('project');
      const ok = p.get('ok');
      const gap = p.get('gap');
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
      if (ok !== null || gap !== null) {
        const valid = new Set(READINESS_CHECKS.map((c) => c.id));
        const next = DEFAULT_STATES();
        for (const id of (ok ?? '').split(',')) {
          if (valid.has(id)) next[id] = 'confirmed';
        }
        for (const id of (gap ?? '').split(',')) {
          if (valid.has(id)) next[id] = 'gap';
        }
        setStates(next);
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

  // Parse pasted text for live detection and story ranking.
  const parsed = useMemo(
    () => parsePastedContext(pastedText, stories),
    [pastedText, stories],
  );

  // Sync detected fields when user pastes new text (unless they manually adjusted controls).
  useEffect(() => {
    if (!pastedText.trim() || manualOverride) return;
    if (!vertical) setPattern(parsed.pattern);
    setIndustry(parsed.industry);
    setProject(parsed.projectLabel);
    const next = DEFAULT_STATES();
    for (const id of parsed.confirmedCheckIds) next[id] = 'confirmed';
    for (const id of parsed.gapCheckIds) next[id] = 'gap';
    setStates(next);
  }, [pastedText, parsed, manualOverride, vertical]);

  // Keep shareable query string in sync.
  useEffect(() => {
    if (!hydrated) return;
    try {
      const p = new URLSearchParams();
      if (pattern !== defaultPattern) p.set('pattern', pattern);
      if (industry !== 'horizontal-enterprise') p.set('industry', industry);
      if (project.trim()) p.set('project', project.trim());
      const okIds = READINESS_CHECKS.filter((c) => states[c.id] === 'confirmed').map((c) => c.id);
      const gapIds = READINESS_CHECKS.filter((c) => states[c.id] === 'gap').map((c) => c.id);
      if (okIds.length > 0) p.set('ok', okIds.sort().join(','));
      if (gapIds.length > 0) p.set('gap', gapIds.sort().join(','));
      const qs = p.toString();
      const url = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
      window.history.replaceState(null, '', url);
    } catch { /* ignore */ }
  }, [hydrated, pattern, defaultPattern, industry, project, states]);

  const baseResult = useMemo(
    () => scoreReadiness(pattern, industry, states, stories, fallbackStories),
    [pattern, industry, states, stories, fallbackStories],
  );

  const relatedGapIds = useMemo(() => {
    const risk = new Set(pastedText.trim() ? parsed.riskProblems : []);
    return new Set(
      baseResult.missing.filter((c) => c.problems.some((p) => risk.has(p))).map((c) => c.id),
    );
  }, [baseResult.missing, pastedText, parsed.riskProblems]);

  const result = useMemo(() => {
    if (!pastedText.trim() || parsed.matchedStories.length === 0) return baseResult;
    const seen = new Set<string>();
    const merged = [...parsed.matchedStories, ...baseResult.matchedStories].filter((s) => {
      if (seen.has(s.id)) return false;
      seen.add(s.id);
      return true;
    });
    return {
      ...baseResult,
      matchedStories: merged.slice(0, 6),
      totalLibraryMatches: Math.max(baseResult.totalLibraryMatches, parsed.totalMatches),
    };
  }, [baseResult, pastedText, parsed.matchedStories, parsed.totalMatches]);

  // Filter suggested vertical evals toward flagged/unverified categories when present.
  const filteredEvals = useMemo(() => {
    if (verticalEvals.length === 0) return [];
    const activeProblems = new Set(result.missing.flatMap((c) => c.problems));
    if (activeProblems.size === 0) return verticalEvals;
    const prioritized = verticalEvals.filter((ev) => activeProblems.has(ev.category));
    const rest = verticalEvals.filter((ev) => !activeProblems.has(ev.category));
    return [...prioritized, ...rest];
  }, [verticalEvals, result.missing]);

  const visibleEvals = showAllEvals ? filteredEvals : filteredEvals.slice(0, 8);

  const setCheckState = (id: string, nextState: SafeguardState) => {
    setManualOverride(true);
    setStates((prev) => ({ ...prev, [id]: nextState }));
  };

  const resetProfile = () => {
    setPattern(defaultPattern);
    setIndustry('horizontal-enterprise');
    setProject('');
    setStates(DEFAULT_STATES());
  };

  const handlePasteChange = (value: string) => {
    setPastedText(value);
    if (!value.trim() && !manualOverride) resetProfile();
    if (gateStatus === 'error') setGateStatus('idle');
  };

  const redetectFrom = (value: string) => {
    setPastedText(value);
    setManualOverride(false);
    if (gateStatus === 'error') setGateStatus('idle');
  };

  const reset = () => {
    setPastedText('');
    resetProfile();
    setManualOverride(false);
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
        evalTests: filteredEvals.slice(0, 15),
      }),
    [project, pattern, industry, result, filteredEvals],
  );

  const discoveryMarkdown = useMemo(() => {
    const lines = ['# Discovery Questions', ''];
    for (const c of result.unverified) {
      lines.push(`- [?] **${c.short}** (Ask: ${c.askWho}): ${c.discoveryQuestion}`);
    }
    return lines.join('\n');
  }, [result.unverified]);

  const evalsMarkdown = useMemo(() => {
    const lines = ['# Suggested Eval Tests (Customer Support AI)', '', 'Extracted from public postmortems. Starting points only—not a validated production suite.', ''];
    for (const ev of filteredEvals) {
      lines.push(`- [ ] **${ev.id}** (${ev.rootCauseLabel}): ${ev.test} — [source](https://fdestories.com/stories/${ev.storyId}.md)`);
    }
    return lines.join('\n');
  }, [filteredEvals]);

  const copyText = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      if (key === 'md') {
        trackEvent('readiness_scored', {
          industry,
          pattern,
          risk_band: result.band,
          checked_count: result.confirmed.length,
        });
      }
      window.setTimeout(() => setCopied('none'), 2000);
    } catch {
      setCopied('none');
    }
  };

  const downloadBlob = (content: string, filename: string, mime: string) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const downloadEvalsCsv = () => {
    const header = ['id', 'root_cause', 'test', 'story_id', 'story_title', 'tier'].join(',');
    const rows = filteredEvals.map((ev) => [
      csvCell(ev.id),
      csvCell(ev.rootCauseLabel),
      csvCell(ev.test),
      csvCell(ev.storyId),
      csvCell(ev.storyTitle),
      csvCell(ev.tier ? `T${ev.tier}` : ''),
    ].join(','));
    downloadBlob([header, ...rows].join('\n'), 'customer-support-eval-starter.csv', 'text/csv;charset=utf-8');
  };

  const downloadEvalsJson = () => {
    const payload = {
      vertical: 'customer-support-automation',
      note: 'Suggested tests extracted from public postmortems. Starting points only—not a validated production suite.',
      count: filteredEvals.length,
      tests: filteredEvals,
    };
    downloadBlob(JSON.stringify(payload, null, 2), 'customer-support-eval-starter.json', 'application/json;charset=utf-8');
  };

  async function onEmailSubmit(e: FormEvent) {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || gateStatus === 'submitting') return;
    setGateStatus('submitting');
    setGateMessage('Sending your review copy…');
    try {
      const offerKey = vertical === 'customer-support-automation' ? 'cs-review' : 'premortem-report';
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          email: cleaned,
          website,
          offer: offerKey,
          lists: ['weekly-brief', 'starter-kit'],
          source: vertical ? `fdestories:reviews-${vertical}` : 'fdestories:readiness',
          payload: {
            pastedSummary: pastedText.trim().slice(0, 1200) || project.trim().slice(0, 200),
            detectedIndustry: optionLabel(READINESS_INDUSTRIES, industry),
            detectedPattern: optionLabel(READINESS_PATTERNS, pattern),
            detectedPlatforms: parsed.platforms.map((p) => p.label),
            score: result.score !== null ? result.score : undefined,
            band: result.band,
            missingChecks: result.missing.map((c) => ({
              short: c.short,
              weight: c.weight,
              mondayAction: states[c.id] === 'gap' ? c.mondayAction : c.discoveryQuestion,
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
        setGateMessage(data?.message || 'Could not email your review right now. Please try again.');
        return;
      }
      setGateStatus('done');
      trackEvent('email_signup', { offer: offerKey, context: vertical ?? 'readiness' });
      setGateMessage(data?.message || 'Sent! Check your inbox for your forwardable review copy.');
    } catch {
      setGateStatus('error');
      setGateMessage('Network error. Please try again shortly.');
    }
  }

  async function onPilotSubmit(e: FormEvent) {
    e.preventDefault();
    const cleaned = pilotEmail.trim();
    if (!cleaned || pilotStatus === 'submitting') return;
    setPilotStatus('submitting');
    setPilotMessage('Sending inquiry…');
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          email: cleaned,
          website: pilotWebsite,
          offer: 'dutygraph-pilot',
          lists: ['weekly-brief'],
          source: vertical ? `fdestories:pilot-${vertical}` : 'fdestories:pilot-readiness',
          payload: {
            company: pilotCompany.trim().slice(0, 100),
            inquiryNote: pilotNote.trim().slice(0, 1000),
            unverifiedChecks: result.unverified.map((c) => c.short),
            detectedPattern: optionLabel(READINESS_PATTERNS, pattern),
            detectedIndustry: optionLabel(READINESS_INDUSTRIES, industry),
          },
        }),
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean; message?: string } | null;
      if (!res.ok) {
        setPilotStatus('error');
        setPilotMessage(data?.message || 'Could not send your note right now. Please try again.');
        return;
      }
      setPilotStatus('done');
      trackEvent('email_signup', { offer: 'dutygraph-pilot', context: vertical ?? 'readiness' });
      setPilotMessage(data?.message || 'Received. A founder will follow up to confirm fit before any pilot starts.');
    } catch {
      setPilotStatus('error');
      setPilotMessage('Network error. Please try again shortly.');
    }
  }

  const hasPaste = pastedText.trim().length > 0;
  const matchCount = stories.length > 0 ? result.totalLibraryMatches : (patternCounts[pattern] ?? 0);
  const started = hasPaste || result.resolvedCount > 0;
  const bandClass = result.score === null
    ? ''
    : result.score >= 80 && result.gaps.length === 0
      ? 'is-good'
      : result.score >= 50
        ? 'is-warn'
        : 'is-risk';

  const pasteExamples = vertical === 'customer-support-automation'
    ? [
        {
          label: 'Refund bot',
          text: 'E-commerce support bot in Zendesk and Shopify issuing refunds. We have no golden eval set yet and no API return verification; Day-2 owner is TBD.',
        },
        {
          label: 'Voice claims',
          text: 'Insurance claims intake voice AI agent answering inbound calls and creating Zendesk tickets. Have a basic sandbox but no latency alarms, rollback drill, or kill switch.',
        },
      ]
    : PASTE_EXAMPLES;

  return (
    <div className="readiness-layout stack-32">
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
              placeholder={
                vertical === 'customer-support-automation'
                  ? 'e.g., Zendesk + Stripe refund bot. Policy limits refunds to $50 and 30 days. No golden eval set yet; webhooks occasionally time out...'
                  : "e.g., Hospital internal RAG over 2,000 policy PDFs in SharePoint. Need RBAC and no stale rules leaking; we don't have a golden eval set or SME hours yet..."
              }
            />
          </div>

          <div className="paste-examples">
            <span className="small muted">Try:</span>
            {pasteExamples.map((ex) => (
              <button key={ex.label} type="button" className="jobs-pill" onClick={() => redetectFrom(ex.text)}>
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

        <aside id="readiness-result" className="readiness-score-wrap" aria-label="Evidence coverage result">
          <div className={`readiness-score-card stack-16${started ? ` ${bandClass}` : ''}`}>
            <div className="stack-12" aria-live="polite">
              <div className="readiness-score-head">
                <div>
                  <p className="eyebrow" style={{ marginBottom: 4 }}>Evidence coverage</p>
                  <p className={result.score !== null ? 'readiness-score-value nums' : 'readiness-score-value is-empty nums'}>
                    {result.score !== null ? (
                      <>
                        {result.score}<span>/100</span>
                      </>
                    ) : (
                      '—'
                    )}
                  </p>
                </div>
                <span className="tag nums">
                  {result.resolvedCount} / {READINESS_CHECKS.length} resolved
                </span>
              </div>

              <div className="readiness-glyph-strip" aria-label="Safeguard state strip">
                {READINESS_CHECKS.map((c) => {
                  const st = states[c.id] ?? 'unverified';
                  return (
                    <span key={c.id} className={`readiness-glyph is-${st}`} title={`${c.short}: ${st}`}>
                      {STATE_GLYPH[st]}
                    </span>
                  );
                })}
              </div>

              <p className="small mono readiness-counts-line">
                {result.confirmed.length} confirmed · {result.unverified.length} unverified · {result.gaps.length} gap{result.gaps.length === 1 ? '' : 's'} flagged
              </p>

              <div className="stack-8">
                <p className={`h3 readiness-band ${bandClass}`}>{result.band}</p>
                <p className="small muted">{result.bandHint}</p>
                {result.score !== null && (
                  <p className="small muted">Based on {result.resolvedCount} of {READINESS_CHECKS.length} safeguards resolved.</p>
                )}
              </div>
            </div>

            <div className="readiness-actions">
              <button type="button" className="btn btn-solid btn-sm" onClick={() => copyText(markdown, 'md')}>
                {copied === 'md' ? 'Copied Markdown' : 'Copy review (.md)'}
              </button>
              <button type="button" className="btn btn-sm" onClick={() => downloadBlob(markdown, 'deployment-review.md', 'text/markdown;charset=utf-8')}>
                Download .md
              </button>
            </div>

            <div className="readiness-section readiness-rail-foot">
              <button type="button" className="btn-text small" onClick={() => copyText(shareUrl(), 'link')}>
                {copied === 'link' ? 'Link copied' : 'Copy share link'}
              </button>
              <button type="button" className="btn-text small" onClick={reset}>Reset</button>
            </div>
          </div>
        </aside>

        <div className="readiness-checks-panel" role="group" aria-labelledby="rd-checks-title">
          <div className="readiness-checks-head">
            <div className="readiness-check-top">
              <h2 id="rd-checks-title" className="h3">Set evidence state for each safeguard</h2>
              <span className="small muted nums nowrap">{result.confirmed.length}x · {result.unverified.length}? · {result.gaps.length}!</span>
            </div>
            <p className="small muted">
              Unmentioned items stay <strong>[?] Unverified</strong> instead of dragging your score to 0/100.
            </p>
          </div>
          <ul className="readiness-checks">
            {READINESS_CHECKS.map((item) => {
              const st = states[item.id] ?? 'unverified';
              return (
                <li key={item.id} className={`readiness-check-item is-state-${st}`}>
                  <div className="readiness-tri-row">
                    <div className="readiness-check-body">
                      <div className="readiness-check-top">
                        <span className="strong">{item.short}</span>
                        <span className="small muted nums nowrap">{item.weight} pts</span>
                      </div>
                      <p className="small muted readiness-check-question">{item.question}</p>
                      {relatedGapIds.has(item.id) && hasPaste && (
                        <p className="small muted">Related to risks mentioned in your notes.</p>
                      )}
                    </div>
                    <div className="tri-toggle" role="group" aria-label={`State for ${item.short}`}>
                      {(['confirmed', 'unverified', 'gap'] as SafeguardState[]).map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          className={`tri-btn is-${opt}`}
                          aria-pressed={st === opt}
                          onClick={() => setCheckState(item.id, opt)}
                        >
                          <span className="tri-btn-glyph" aria-hidden="true">{STATE_GLYPH[opt]}</span>
                          <span>{opt === 'confirmed' ? 'Confirmed' : opt === 'unverified' ? 'Unverified' : 'Gap'}</span>
                        </button>
                      ))}
                    </div>
                  </div>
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
                placeholder="e.g., Zendesk refund copilot or internal policy RAG"
                maxLength={120}
              />
            </div>
            <a className="link small readiness-back" href="#readiness-result">
              {result.confirmed.length} · {result.unverified.length} · {result.gaps.length} — View result
            </a>
          </div>
        </div>
      </div>

      {/* UNGATED OUTPUT 1: Evidence ledger (Gaps, Unverified, Confirmed) */}
      <section className="review-output-section stack-16" aria-labelledby="ledger-title">
        <div className="readiness-section-head">
          <h2 id="ledger-title" className="h2">1. Evidence ledger</h2>
          <span className="small muted mono">Ungated · full output</span>
        </div>

        {result.gaps.length > 0 && (
          <div className="stack-12">
            <h3 className="rail-title">Gaps flagged ([!]) — {result.gaps.length}</h3>
            <ul className="review-ledger-list">
              {result.gaps.map((c) => (
                <li key={c.id} className="review-ledger-item is-gap">
                  <div className="readiness-check-top">
                    <span className="strong">[!] {c.short}</span>
                    <a className="link small" href={`/templates/${c.templateSlug}`}>Template: {c.templateTitle}</a>
                  </div>
                  <p className="small muted">{c.mondayAction}</p>
                </li>
              ))}
            </ul>
          </div>
        )}

        {result.recommendedTemplates.length > 0 && (
          <div className="stack-8">
            <h3 className="rail-title">Recommended templates</h3>
            <div className="tag-list">
              {result.recommendedTemplates.map((t) => (
                <a key={t.slug} className="tag" href={`/templates/${t.slug}`}>{t.title}</a>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* UNGATED OUTPUT 2: Discovery questions */}
      {result.unverified.length > 0 && (
        <section className="review-output-section stack-16" aria-labelledby="discovery-title">
          <div className="review-section-bar">
            <h2 id="discovery-title" className="h2">2. Discovery questions ({result.unverified.length} unverified)</h2>
            <button type="button" className="btn btn-sm" onClick={() => copyText(discoveryMarkdown, 'disc-all')}>
              {copied === 'disc-all' ? 'Copied all questions' : `Copy all ${result.unverified.length} questions (.md)`}
            </button>
          </div>
          <ul className="review-ledger-list">
            {result.unverified.map((c) => (
              <li key={c.id} className="review-ledger-item is-unverified">
                <div className="readiness-check-top">
                  <span className="strong">[?] {c.short}</span>
                  <span className="small mono muted">Ask: {c.askWho}</span>
                </div>
                <p className="small">{c.discoveryQuestion}</p>
                <button
                  type="button"
                  className="btn-text small"
                  onClick={() => copyText(`${c.short} (Ask: ${c.askWho}): ${c.discoveryQuestion}`, `q-${c.id}`)}
                >
                  {copied === `q-${c.id}` ? 'Copied question' : 'Copy question'}
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* UNGATED OUTPUT 3: Matched real war stories */}
      {result.matchedStories.length > 0 && (
        <section className="review-output-section stack-16" aria-labelledby="matched-stories-title">
          <h2 id="matched-stories-title" className="h2">3. Matched field stories ({result.matchedStories.length})</h2>
          <ul className="review-stories-grid">
            {result.matchedStories.map((s) => (
              <li key={s.id} className="review-story-card">
                <a className="link strong" href={`/stories/${s.id}`}>{s.title}</a>
                <p className="small muted mono">
                  {s.org}{s.tier ? ` · T${s.tier}` : ''}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* UNGATED OUTPUT 4: Vertical Eval Suite (Customer Support AI) */}
      {filteredEvals.length > 0 && (
        <section className="review-output-section stack-16" aria-labelledby="eval-suite-title">
          <div className="review-section-bar">
            <div className="stack-8">
              <h2 id="eval-suite-title" className="h2">4. Suggested eval tests ({filteredEvals.length})</h2>
              <p className="small muted">
                Suggested tests extracted from public postmortems. Starting points only—not a validated production test suite.
              </p>
            </div>
            <div className="readiness-actions">
              <button type="button" className="btn btn-sm" onClick={() => copyText(evalsMarkdown, 'evals-md')}>
                {copied === 'evals-md' ? 'Copied .md' : 'Markdown'}
              </button>
              <button type="button" className="btn btn-sm" onClick={downloadEvalsCsv}>CSV</button>
              <button type="button" className="btn btn-sm" onClick={downloadEvalsJson}>JSON</button>
            </div>
          </div>

          <div className="table-scroll" role="region" tabIndex={0} aria-label="Suggested customer support eval tests">
            <table className="table eval-table">
              <thead>
                <tr>
                  <th scope="col">ID</th>
                  <th scope="col">Root cause</th>
                  <th scope="col">Suggested test</th>
                  <th scope="col">Source</th>
                </tr>
              </thead>
              <tbody>
                {visibleEvals.map((ev) => (
                  <tr key={ev.id}>
                    <td className="mono small" data-label="ID" style={{ whiteSpace: 'nowrap' }}>{ev.id}</td>
                    <td className="small" data-label="Root cause">{ev.rootCauseLabel}</td>
                    <td className="small" data-label="Suggested test">{ev.test}</td>
                    <td className="small" data-label="Source">
                      <a className="link" href={`/stories/${ev.storyId}`}>{ev.storyTitle}</a>
                      {ev.tier > 0 && <span className="muted"> (T{ev.tier})</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredEvals.length > 8 && (
            <div>
              <button type="button" className="btn btn-sm" onClick={() => setShowAllEvals((v) => !v)}>
                {showAllEvals ? 'Show first 8' : `Show all ${filteredEvals.length} suggested tests`}
              </button>
            </div>
          )}
        </section>
      )}

      {/* Next Steps — Zero paywalls, zero Stripe */}
      <section className="review-output-section stack-16" aria-labelledby="next-steps-title">
        <h2 id="next-steps-title" className="h2">Next steps (all free exports above)</h2>

        <form className="panel stack-12" onSubmit={onEmailSubmit}>
          <p className="strong">Email this Deployment Review to yourself (free)</p>
          <p className="small muted">Sends your evidence ledger, discovery questions, matched stories, and the 10-template Starter Kit in one forwardable email.</p>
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
            <input type="text" name="website" tabIndex={-1} autoComplete="off" className="sr-only" aria-hidden="true" value={website} onChange={(e) => setWebsite(e.target.value)} />
            <button type="submit" className="btn btn-solid btn-sm" disabled={gateStatus === 'submitting'}>
              {gateStatus === 'submitting' ? 'Sending…' : 'Email copy'}
            </button>
          </div>
          {gateMessage && <p className="small muted" role="status" aria-live="polite">{gateMessage}</p>}
        </form>

        {result.unverified.length >= 1 && (
          <div className="pilot-inquiry-card stack-12">
            <p className="strong">Want help working through these {result.unverified.length} unverified discovery questions?</p>
            <p className="small muted">
              DutyGraph is a hosted advisor pilot (v0.3.0). A founder works your open questions with you through its Discovery and Fill loop, maps who does what, and records your decisions. Current limits: no live identity, ticketing, or ERP connectors, no automated agent runtime or enforcement, and opportunities are sized in hours in scope only (never dollars or ROI). Commercial outcomes are unproven.
            </p>
            <div className="readiness-actions">
              <button type="button" className="btn btn-sm" onClick={() => copyText(discoveryMarkdown, 'dg-copy')}>
                {copied === 'dg-copy' ? 'Copied Markdown' : `Copy ${result.unverified.length} questions (.md)`}
              </button>
              <button type="button" className="btn btn-solid btn-sm" onClick={() => setPilotOpen((v) => !v)}>
                {pilotOpen ? 'Hide inquiry form' : 'Ask about a DutyGraph advisor pilot'}
              </button>
            </div>
            {pilotOpen && (
              <form className="stack-12" onSubmit={onPilotSubmit}>
                <div className="hire-fields-grid">
                  <div className="readiness-field">
                    <label htmlFor="dg-email" className="small strong">Work email</label>
                    <input id="dg-email" type="email" required className="input" value={pilotEmail} onChange={(e) => setPilotEmail(e.target.value)} placeholder="you@company.com" />
                  </div>
                  <div className="readiness-field">
                    <label htmlFor="dg-company" className="small strong">Company / team</label>
                    <input id="dg-company" type="text" required className="input" value={pilotCompany} onChange={(e) => setPilotCompany(e.target.value)} placeholder="Acme Corp" />
                  </div>
                </div>
                <div className="readiness-field">
                  <label htmlFor="dg-note" className="small strong">Project context <span className="muted">(optional)</span></label>
                  <textarea id="dg-note" rows={2} className="input paste-box-input" value={pilotNote} onChange={(e) => setPilotNote(e.target.value)} placeholder="Team size, timeline, and open systems." />
                </div>
                <input type="text" name="website" tabIndex={-1} autoComplete="off" className="sr-only" aria-hidden="true" value={pilotWebsite} onChange={(e) => setPilotWebsite(e.target.value)} />
                <div>
                  <button type="submit" className="btn btn-solid btn-sm" disabled={pilotStatus === 'submitting'}>
                    {pilotStatus === 'submitting' ? 'Sending…' : 'Send pilot inquiry'}
                  </button>
                </div>
                {pilotMessage && <p className="small muted" role="status" aria-live="polite">{pilotMessage}</p>}
              </form>
            )}
          </div>
        )}

        {result.gaps.length >= 3 && (
          <p className="small muted">
            Three or more gaps flagged. If you need hands-on scoping or diagnostics rather than a checklist, <a className="link" href="/about#working-with-us">see how Tier 4 Intelligence works →</a>
          </p>
        )}
      </section>
    </div>
  );
}
