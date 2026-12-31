import { useEffect, useState } from 'react';
import { FAILURE_DRILLS } from '../../data/drills';
import { trackEvent } from '../../lib/analytics';

const STORAGE_KEY = 'fde:drills:v1';

export default function FailureDrills() {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Record<string, number>;
        if (parsed && typeof parsed === 'object') setAnswers(parsed);
      }
    } catch { /* ignore */ }
  }, []);

  const choose = (drillId: string, optionIndex: number) => {
    const drill = FAILURE_DRILLS.find((d) => d.id === drillId);
    setAnswers((prev) => {
      if (prev[drillId] !== undefined) return prev;
      const next = { ...prev, [drillId]: optionIndex };
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch { /* ignore */ }
      if (drill) {
        trackEvent('drill_answered', { drill_id: drillId, correct: optionIndex === drill.correctIndex });
      }
      const nextAnswered = FAILURE_DRILLS.filter((d) => next[d.id] !== undefined).length;
      if (nextAnswered === FAILURE_DRILLS.length) {
        const nextCorrect = FAILURE_DRILLS.filter((d) => next[d.id] === d.correctIndex).length;
        trackEvent('drills_completed', { score: nextCorrect, total: FAILURE_DRILLS.length });
      }
      return next;
    });
  };

  const reset = () => {
    setAnswers({});
    try { localStorage.removeItem(STORAGE_KEY); } catch { /* ignore */ }
  };

  const answeredCount = FAILURE_DRILLS.filter((d) => answers[d.id] !== undefined).length;
  const correctCount = FAILURE_DRILLS.filter((d) => answers[d.id] === d.correctIndex).length;
  const progressPct = Math.round((answeredCount / FAILURE_DRILLS.length) * 100);

  const shareText = `I scored ${correctCount}/${FAILURE_DRILLS.length} on the FDE Stories "Spot the Production Failure" drills—10 real enterprise AI postmortems. Try it free: https://fdestories.com/training#drills`;

  const copyScore = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="stack-24">
      <div className="drill-summary-bar">
        <div className="drill-progress-meta">
          <span className="strong nums">{answeredCount} / {FAILURE_DRILLS.length} answered</span>
          <span className="muted nums">{correctCount} correct</span>
        </div>
        <div className="readiness-meter" aria-hidden="true">
          <span className="readiness-meter-fill" style={{ width: `${progressPct}%` }} />
        </div>
        <div className="drill-summary-actions">
          {answeredCount === FAILURE_DRILLS.length && (
            <button type="button" className="btn btn-solid btn-sm" onClick={copyScore}>
              {copied ? 'Score copied' : 'Copy shareable score'}
            </button>
          )}
          {answeredCount > 0 && (
            <button type="button" className="btn-text small" onClick={reset}>Reset drills</button>
          )}
        </div>
      </div>

      <ol className="drill-list">
        {FAILURE_DRILLS.map((drill) => {
          const picked = answers[drill.id];
          const isAnswered = picked !== undefined;
          const isCorrect = picked === drill.correctIndex;
          return (
            <li key={drill.id} className="drill-card">
              <div className="drill-card-head">
                <span className="tag nums">Drill {String(drill.number).padStart(2, '0')} · {drill.category}</span>
                {isAnswered && (
                  <span className={isCorrect ? 'drill-badge is-correct' : 'drill-badge is-wrong'}>
                    {isCorrect ? 'Correct' : 'Missed — see fix'}
                  </span>
                )}
              </div>
              <h3 className="h3">{drill.title}</h3>
              <p className="body-lg">{drill.scenario}</p>

              <div className="drill-options" role="group" aria-label={`Answer choices for ${drill.title}`}>
                {drill.options.map((opt, idx) => {
                  const chosen = picked === idx;
                  const right = idx === drill.correctIndex;
                  const classes = ['drill-option'];
                  if (isAnswered && right) classes.push('is-right');
                  else if (isAnswered && chosen && !right) classes.push('is-picked-wrong');
                  return (
                    <button
                      key={idx}
                      type="button"
                      className={classes.join(' ')}
                      onClick={() => choose(drill.id, idx)}
                      disabled={isAnswered}
                      aria-pressed={chosen}
                    >
                      <span className="drill-letter mono">{String.fromCharCode(65 + idx)}</span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div className="drill-explain stack-8">
                  <p>{drill.explanation}</p>
                  <p className="small"><span className="strong">Field rule:</span> {drill.takeaway}</p>
                  <div className="drill-links small">
                    <a className="link" href={`/stories/${drill.storyId}`}>
                      Read case: {drill.storyTitle} ({drill.storyTier})
                    </a>
                    <span className="muted">·</span>
                    <a className="link" href={`/templates/${drill.templateSlug}`}>
                      Template: {drill.templateTitle}
                    </a>
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ol>

      {answeredCount === FAILURE_DRILLS.length && (
        <div className="panel stack-12">
          <p className="h2 nums">Final score: {correctCount} / {FAILURE_DRILLS.length}</p>
          <p className="muted">
            {correctCount >= 8
              ? 'Strong instincts—you caught the exact failure patterns behind most enterprise AI rollbacks.'
              : 'Good reps. Skim the linked cases above and keep the 7-Day Field Crash Course below handy on your next pilot.'}
          </p>
          <div className="template-hero-actions">
            <button type="button" className="btn btn-solid" onClick={copyScore}>
              {copied ? 'Score copied' : 'Copy score to share'}
            </button>
            <a className="btn" href="#course">Start the 7-day course</a>
            <button type="button" className="btn" onClick={reset}>Retake drills</button>
          </div>
        </div>
      )}
    </div>
  );
}
