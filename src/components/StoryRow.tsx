import { Bookmark, CircleCheck } from 'lucide-react';
import { useState } from 'react';
import { analysis, type ExplorerStory } from '../lib/filter';
import type { Mark } from '../lib/marks';
import { formatDate } from '../lib/text';
import TierBadge from './TierBadge';

export interface StoryRowProps {
  story: ExplorerStory;
  labels: Record<string, string>;
  reports?: { siblings: ExplorerStory[]; hidden: number };
  marks?: Mark;                       // explorer only
  onToggle?: (id: string, key: 'saved' | 'studied') => void;
}

const MAX_SOFTWARE = 4;

/** One story as an index row. Static on hubs, interactive inside the explorer. */
export default function StoryRow({ story, labels, marks, onToggle, reports }: StoryRowProps) {
  const [expanded, setExpanded] = useState(false);
  const count = reports?.siblings.length ?? 0;
  const panel = `reports-${story.id}`;
  const g = analysis(story);
  const lead = g?.causes[0]?.id;
  const date = story.date ? formatDate(story.date) : 'Undated';
  const industry = story.industries[0];
  const software = story.software.slice(0, g ? 3 : MAX_SOFTWARE);
  const extra = story.software.length - software.length;
  return (
    <li className="row">
      <div className="row-main">
        <h3 className="row-title">
          <a href={`/stories/${story.id}`} data-row-link>{story.title}</a>
        </h3>
        <p className="row-summary">{story.summary}</p>
        {g && (
          <p className="xp-row-causal">
            <strong className={`xp-${g.severity}`}>{g.severity[0]!.toUpperCase() + g.severity.slice(1)}</strong>
            {g.fixes.some(f => f.implemented)
              ? <span className="sep xp-shipped">Fix shipped</span>
              : <span className="sep">Fix suggested</span>}
            {lead && <span className="sep xp-row-cause">{labels[`cause:${lead}`] ?? lead}</span>}
            <span className="sep xp-evals">{g.evals} eval {g.evals === 1 ? 'test' : 'tests'}</span>
          </p>
        )}
        <p className="row-meta">
          <span>{story.org}</span>
          <span className="only-narrow sep nums nowrap">{date}</span>
          <span className="only-narrow sep nowrap"><TierBadge tier={story.tier} /></span>
          {industry && <span className="sep">{labels[industry] ?? industry}</span>}
          {count > 0 && (
            <button type="button" data-xp-cluster className="xp-reports" aria-controls={panel} aria-expanded={expanded}
              aria-label={`${expanded ? 'Hide' : 'Show'} ${count} more ${count === 1 ? 'report' : 'reports'} of this deployment`}
              onClick={() => setExpanded(v => !v)}>
              {expanded ? 'Hide ' : '+'}{count} {count === 1 ? 'report' : 'reports'}
            </button>
          )}
        </p>
        {software.length > 0 && (
          <ul className="row-tags tag-list" aria-label="Software">
            {software.map((slug) => (
              <li key={slug} className="tag">{labels[slug] ?? slug}</li>
            ))}
            {extra > 0 && <li className="tag">+{extra}</li>}
          </ul>
        )}
      </div>
      <div className="row-col muted nums">{date}</div>
      <div className="row-col"><TierBadge tier={story.tier} /></div>
      {onToggle && (
        <div className="row-marks">
          <button
            type="button"
            className="mark-btn is-saved"
            aria-pressed={!!marks?.saved}
            aria-label={`Save: ${story.title}`}
            title={marks?.saved ? 'Saved' : 'Save'}
            onClick={() => onToggle(story.id, 'saved')}
          >
            <Bookmark aria-hidden="true" fill={marks?.saved ? 'currentColor' : 'none'} />
          </button>
          <button
            type="button"
            className="mark-btn is-studied"
            aria-pressed={!!marks?.studied}
            aria-label={`Mark as studied: ${story.title}`}
            title={marks?.studied ? 'Studied' : 'Mark as studied'}
            onClick={() => onToggle(story.id, 'studied')}
          >
            <CircleCheck aria-hidden="true" />
          </button>
        </div>
      )}
      {reports && count > 0 && (
        <div id={panel} hidden={!expanded} data-xp-siblings>
          {expanded && reports.siblings.map(s => (
            <a href={`/stories/${s.id}`} key={s.id}>
              <span>{s.title}</span>
              <span>{s.org} · {s.date ? formatDate(s.date) : 'Undated'} <TierBadge tier={s.tier} /></span>
            </a>
          ))}
          {reports.hidden > 0 && (
            <p>{reports.hidden} more {reports.hidden === 1 ? 'report does' : 'reports do'} not match your filters.</p>
          )}
        </div>
      )}
    </li>
  );
}
